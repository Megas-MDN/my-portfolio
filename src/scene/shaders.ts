export const dotsVertex = /* glsl */ `
  attribute float aKind;
  attribute float aSeed;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uAlpha;
  uniform vec3 uFocus;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = 0.7 + 0.3 * sin(uTime * 1.4 + aSeed * 6.2831);
    float d = distance(position.xy, uFocus.xy);
    float glow = uFocus.z > 0.0 ? 1.0 - smoothstep(0.0, uFocus.z, d) : 0.0;

    vAlpha = uAlpha * mix(0.15, 0.42, aKind) * twinkle;
    vGlow = glow;
    gl_PointSize = uSize * uPixelRatio * mix(1.0, 1.25, aKind) * (1.0 + glow * 0.9) / -mv.z;
  }
`;

export const dotsFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uGlowColor;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.15, r);
    vec3 color = mix(uColor, uGlowColor, vGlow);
    gl_FragColor = vec4(color, soft * (vAlpha + vGlow * 0.32));
  }
`;

export const arcVertex = /* glsl */ `
  attribute float aT;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uProgress;
  uniform float uTime;
  varying float vVisible;
  varying float vPulse;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vVisible = step(aT, uProgress);
    float head = fract(uTime * 0.22);
    vPulse = exp(-pow((aT - head) * 14.0, 2.0));
    gl_PointSize = uSize * uPixelRatio * (1.0 + vPulse * 1.4) / -mv.z;
  }
`;

export const arcFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vVisible;
  varying float vPulse;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5 || vVisible < 0.5) discard;
    float soft = smoothstep(0.5, 0.1, r);
    gl_FragColor = vec4(uColor + vPulse * 0.25, soft * uAlpha * (0.5 + vPulse * 0.6));
  }
`;

export const beamVertex = /* glsl */ `
  varying float vH;
  void main() {
    vH = uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const beamFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vH;
  void main() {
    gl_FragColor = vec4(uColor, pow(1.0 - vH, 2.2) * uAlpha);
  }
`;
