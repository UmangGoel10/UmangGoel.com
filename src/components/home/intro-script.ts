export const INTRO_SESSION_KEY = "home-intro-started";

/**
 * Runs in <head> before the first paint. It marks <html data-intro="play"> only
 * when the intro will play: home page, no #hash deep link, not yet seen this
 * session, and no reduced-motion preference. Everyone else gets the page at once.
 */
export const introDecisionScript = `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||location.hash||sessionStorage.getItem("${INTRO_SESSION_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.dataset.intro="play"}catch(e){}})()`;
