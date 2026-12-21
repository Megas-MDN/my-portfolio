import { useEffect } from "react";

/**
 * The site used to be multi-page with HashRouter (e.g. /#/projects).
 * Turn those old links into section anchors (/#projects) so they keep working.
 */
function useLegacyHashRedirect(validIds: readonly string[]) {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash.startsWith("#/")) return;

    const id = hash.slice(2).split(/[/?]/)[0];
    const target = validIds.includes(id) ? id : "";
    window.history.replaceState(null, "", target ? `#${target}` : window.location.pathname);
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [validIds]);
}

export default useLegacyHashRedirect;
