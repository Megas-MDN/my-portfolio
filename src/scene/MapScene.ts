import * as THREE from "three";
import { gsap } from "gsap";
import { experience } from "../data/experience";
import { HOME, places, type PlaceId } from "../data/places";
import { project } from "./projection";
import { ARC_COUNT, getScene, type SceneName, type SceneState } from "./keyframes";
import { arcFragment, arcVertex, beamFragment, beamVertex, dotsFragment, dotsVertex } from "./shaders";

const COLORS = {
  ink: new THREE.Color("#e9e4da"),
  gold: new THREE.Color("#f8d90f"),
  pen: new THREE.Color("#ff6b7a"),
};

export interface MapLabel {
  place: PlaceId;
  text: string;
  /** "home" stays visible; arcs follow their arc's progress */
  kind: "home" | "arc";
  arc?: number;
}

interface Options {
  reducedMotion: boolean;
  mobile: boolean;
}

/** Parse the binary produced by scripts/generate-map-points.mjs */
export function parsePoints(buffer: ArrayBuffer) {
  const [interior, coast] = new Uint32Array(buffer, 0, 2);
  const coords = new Int16Array(buffer, 8, (interior + coast) * 2);
  return { interior, coast, coords };
}

export class MapScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  private state: SceneState;
  private dots: THREE.ShaderMaterial;
  private arcMaterials: THREE.ShaderMaterial[] = [];
  private markers: { mesh: THREE.Mesh; arc: number }[] = [];
  private rings: THREE.Mesh[] = [];
  private beam: THREE.ShaderMaterial;
  private glow: THREE.Sprite;
  private labelsEl: HTMLDivElement;
  private labels: { el: HTMLElement; pos: THREE.Vector3; label: MapLabel }[] = [];
  private frame = 0;
  private scroll = 0;
  private start = performance.now();
  private dirty = true;
  private tween?: gsap.core.Tween;
  private resizeObserver: ResizeObserver;
  private width = 1;
  private height = 1;

  constructor(
    private container: HTMLElement,
    points: ReturnType<typeof parsePoints>,
    private opts: Options,
  ) {
    this.state = { ...getScene("home") };

    this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(this.renderer.domElement);

    this.labelsEl = document.createElement("div");
    this.labelsEl.className = "map-labels";
    this.labelsEl.setAttribute("aria-hidden", "true");
    container.appendChild(this.labelsEl);

    this.camera.up.set(0, 0, 1);

    this.dots = this.buildDots(points);
    this.buildArcs();
    const { beam, glow } = this.buildBeacon();
    this.beam = beam;
    this.glow = glow;

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();

    document.addEventListener("visibilitychange", this.onVisibility);
    this.loop();
  }

  private pixelRatio() {
    return this.renderer.getPixelRatio();
  }

  private buildDots({ interior, coast, coords }: ReturnType<typeof parsePoints>) {
    // On small screens keep every coastline dot but only half of the interior
    const keepInterior = this.opts.mobile ? 2 : 1;
    const total = interior + coast;
    const positions: number[] = [];
    const kinds: number[] = [];
    const seeds: number[] = [];
    for (let i = 0; i < total; i++) {
      const isCoast = i >= interior;
      if (!isCoast && i % keepInterior !== 0) continue;
      const [x, y] = project([coords[i * 2] / 100, coords[i * 2 + 1] / 100]);
      positions.push(x, y, 0);
      kinds.push(isCoast ? 1 : 0);
      seeds.push(Math.random());
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("aKind", new THREE.Float32BufferAttribute(kinds, 1));
    geometry.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: dotsVertex,
      fragmentShader: dotsFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 24 },
        uPixelRatio: { value: this.pixelRatio() },
        uAlpha: { value: 1 },
        uFocus: { value: new THREE.Vector3(0, 0, 0) },
        uColor: { value: COLORS.ink },
        uGlowColor: { value: COLORS.gold },
      },
    });
    this.scene.add(new THREE.Points(geometry, material));
    return material;
  }

  private buildArcs() {
    const [hx, hy] = project(places[HOME].coords);
    const from = new THREE.Vector3(hx, hy, 0);
    const seen = new Map<PlaceId, number>();

    experience.forEach((job, i) => {
      const [cx, cy] = project(places[job.place].coords);
      const to = new THREE.Vector3(cx, cy, 0);
      const span = from.distanceTo(to);
      // Several jobs can land on the same city: give each a different height
      const repeat = seen.get(job.place) ?? 0;
      seen.set(job.place, repeat + 1);
      const mid = from.clone().lerp(to, 0.5);
      mid.z = 0.25 + span * (0.32 + repeat * 0.22);

      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      const count = Math.max(60, Math.round(span * 70));
      const pts = curve.getSpacedPoints(count);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      geometry.setAttribute("aT", new THREE.Float32BufferAttribute(pts.map((_, k) => k / count), 1));

      const material = new THREE.ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: 34 },
          uPixelRatio: { value: this.pixelRatio() },
          uProgress: { value: 0 },
          uAlpha: { value: 0 },
          uColor: { value: COLORS.gold },
        },
      });
      this.arcMaterials.push(material);
      this.scene.add(new THREE.Points(geometry, material));

      // Destination marker (a small ring on the ground)
      const marker = new THREE.Mesh(
        new THREE.RingGeometry(0.05, 0.075, 40),
        new THREE.MeshBasicMaterial({ color: COLORS.pen, transparent: true, opacity: 0, depthWrite: false }),
      );
      marker.position.set(cx, cy, 0.002);
      this.markers.push({ mesh: marker, arc: i });
      this.scene.add(marker);
    });
  }

  private buildBeacon() {
    const [hx, hy] = project(places[HOME].coords);

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.97, 1, 64),
        new THREE.MeshBasicMaterial({
          color: COLORS.gold,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      ring.position.set(hx, hy, 0.001);
      this.rings.push(ring);
      this.scene.add(ring);
    }

    const beam = new THREE.ShaderMaterial({
      vertexShader: beamVertex,
      fragmentShader: beamFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uColor: { value: COLORS.gold }, uAlpha: { value: 0.9 } },
    });
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.02, 2.4, 12, 1, true), beam);
    cylinder.rotation.x = Math.PI / 2;
    cylinder.position.set(hx, hy, 1.2);
    // CylinderGeometry's uv.y runs bottom → top along its axis; after rotation the bottom is the ground
    this.scene.add(cylinder);

    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,245,200,0.9)");
    g.addColorStop(0.15, "rgba(248,217,15,0.6)");
    g.addColorStop(0.45, "rgba(248,217,15,0.1)");
    g.addColorStop(1, "rgba(248,217,15,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(canvas),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.position.set(hx, hy, 0.02);
    glow.scale.set(0.5, 0.5, 1);
    this.scene.add(glow);

    return { beam, glow };
  }

  setLabels(labels: MapLabel[]) {
    this.labelsEl.replaceChildren();
    this.labels = labels.map((label) => {
      const el = document.createElement("span");
      el.className = `map-label map-label--${label.kind}`;
      el.textContent = label.text;
      this.labelsEl.appendChild(el);
      const [x, y] = project(places[label.place].coords);
      return { el, pos: new THREE.Vector3(x, y, 0), label };
    });
    this.dirty = true;
  }

  go(name: SceneName) {
    const target = getScene(name);
    this.tween?.kill();
    if (this.opts.reducedMotion) {
      Object.assign(this.state, target);
      this.dirty = true;
      return;
    }
    this.tween = gsap.to(this.state, {
      ...target,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        this.dirty = true;
      },
    });
  }

  /** 0 → 1 over the whole page: adds a slow drift so the map always reacts to scrolling */
  setScrollProgress(progress: number) {
    this.scroll = progress;
    this.dirty = true;
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    if (!w || !h) return;
    this.width = w;
    this.height = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  private onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(this.frame);
    else this.loop();
  };

  private loop = () => {
    this.frame = requestAnimationFrame(this.loop);
    const animate = !this.opts.reducedMotion;
    if (!animate && !this.dirty) return;
    this.dirty = false;
    this.render(animate ? (performance.now() - this.start) / 1000 : 0);
  };

  private render(time: number) {
    const s = this.state;
    const drift = this.opts.reducedMotion ? 0 : (this.scroll - 0.5) * 24;

    // Camera: orbit around the target
    const tilt = THREE.MathUtils.degToRad(Math.max(s.tilt, 4));
    const az = THREE.MathUtils.degToRad(s.az + drift);
    // Portrait screens are narrow: pull the camera back so the whole arc fits
    const aspect = this.camera.aspect;
    const dist = s.dist * (aspect < 1 ? 1 + (1 - aspect) * 1.8 : 1);
    this.camera.position.set(
      s.tx + Math.sin(tilt) * Math.sin(az) * dist,
      s.ty - Math.sin(tilt) * Math.cos(az) * dist,
      Math.cos(tilt) * dist,
    );
    this.camera.lookAt(s.tx, s.ty, 0);
    // On narrow screens the text sits on top of the map: don't push it sideways,
    // lift it into the upper part of the screen instead
    const narrow = this.width < 900;
    const shiftX = narrow ? 0 : -s.shift * this.width;
    const shiftY = narrow ? 0.2 * this.height : 0;
    this.camera.setViewOffset(this.width, this.height, shiftX, shiftY, this.width, this.height);

    const u = this.dots.uniforms;
    u.uTime.value = time;
    u.uAlpha.value = s.mapAlpha;
    (u.uFocus.value as THREE.Vector3).set(s.fx, s.fy, s.fr);

    for (let i = 0; i < ARC_COUNT; i++) {
      const m = this.arcMaterials[i].uniforms;
      m.uTime.value = time + i * 0.7;
      m.uProgress.value = s[`p${i}`];
      m.uAlpha.value = s[`a${i}`];
    }
    for (const { mesh, arc } of this.markers) {
      const progress = s[`p${arc}`];
      (mesh.material as THREE.MeshBasicMaterial).opacity = progress > 0.98 ? Math.max(0.35, s[`a${arc}`]) : 0;
    }

    // Beacon: pulsing rings, beam and glow
    this.rings.forEach((ring, i) => {
      const phase = this.opts.reducedMotion ? (i + 1) / 4 : (time * 0.35 + i / 3) % 1;
      const scale = 0.06 + phase * 0.42;
      ring.scale.set(scale, scale, 1);
      (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.4 * s.beam;
    });
    this.beam.uniforms.uAlpha.value = 0.4 * s.beam;
    const pulse = this.opts.reducedMotion ? 1 : 1 + Math.sin(time * 2.2) * 0.08;
    this.glow.scale.set(0.42 * pulse, 0.42 * pulse, 1);
    this.glow.material.opacity = 0.6 * s.beam;

    this.renderer.render(this.scene, this.camera);
    this.updateLabels(s);
  }

  private updateLabels(s: SceneState) {
    const v = new THREE.Vector3();
    for (const { el, pos, label } of this.labels) {
      const alpha =
        label.kind === "home"
          ? s.beam * Math.min(1, s.mapAlpha * 1.4)
          : s[`p${label.arc ?? 0}`] > 0.98
            ? s[`a${label.arc ?? 0}`]
            : 0;
      v.copy(pos).project(this.camera);
      const x = (v.x * 0.5 + 0.5) * this.width;
      const y = (-v.y * 0.5 + 0.5) * this.height;
      const offscreen = v.z > 1 || x < -100 || x > this.width + 100 || y < -50 || y > this.height + 50;
      el.style.opacity = offscreen ? "0" : String(alpha);
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.tween?.kill();
    this.resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Sprite) {
        obj.geometry.dispose();
        const material = obj.material as THREE.Material & { map?: THREE.Texture };
        material.map?.dispose();
        material.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.labelsEl.remove();
  }
}
