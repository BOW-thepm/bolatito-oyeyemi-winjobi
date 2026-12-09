import { LOGO_HEIGHT, LOGO_WIDTH } from "./BrandLockup";

/** sessionStorage key: the intro plays once per browser session. */
export const INTRO_KEY = "bow-intro-seen";
const DURATION_MS = 2500;
const REDUCED_MS = 900;

/**
 * Runs in <head> before first paint. Marks the document `js` (enables scroll reveals) and,
 * on the first visit of a session, `intro` (shows the splash). The splash ends on its own
 * timer, or at once on any key, click, touch or wheel, so it can never block the site, and
 * if this script fails the class is never added and the site shows normally.
 */
export const introScript = `(function(){var d=document.documentElement;d.classList.add("js");try{if(sessionStorage.getItem("${INTRO_KEY}"))return;sessionStorage.setItem("${INTRO_KEY}","1");}catch(e){return;}var r=matchMedia("(prefers-reduced-motion: reduce)").matches;d.classList.add("intro");d.style.setProperty("--intro-delay",(r?0:1.9)+"s");var done=false;function end(){if(done)return;done=true;d.classList.remove("intro");["keydown","pointerdown","wheel","touchstart"].forEach(function(t){removeEventListener(t,end,true);});}setTimeout(end,r?${REDUCED_MS}:${DURATION_MS});["keydown","pointerdown","wheel","touchstart"].forEach(function(t){addEventListener(t,end,{capture:true,passive:true});});})();`;

/**
 * Branded opening: the bow draws in, the wordmark follows, the arrow is released as a beam
 * of light across the screen, and the dark splits along that beam like a door opening onto
 * the site. The logo file is shown unaltered; the two copies below are the same image,
 * revealed in two parts. Decorative only (aria-hidden); the page beneath is fully rendered.
 */
export function IntroOverlay() {
  const logo = {
    src: "/brand/bow-logo.svg",
    width: LOGO_WIDTH,
    height: LOGO_HEIGHT,
    draggable: false,
  };
  return (
    <div className="intro-overlay" aria-hidden>
      <div className="intro-door intro-door--top" />
      <div className="intro-door intro-door--bottom" />
      <div className="intro-beam" />
      <div className="intro-logo">
        <img {...logo} alt="" className="intro-bow" />
        <img {...logo} alt="" className="intro-word" />
      </div>
    </div>
  );
}
