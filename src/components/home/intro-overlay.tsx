"use client";

// First-visit greeting, after mohanx.in: orange words roll upward on a grey
// sheet, then the sheet lifts away, its corners leading so the bottom edge
// bends, and settles flat as it leaves.

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { INTRO_SESSION_KEY } from "./intro-script";

const GREETINGS = [
  ["en", "Hello"],
  ["hi", "नमस्ते"],
  ["fr", "Bonjour"],
  ["es", "Hola"],
  ["it", "Ciao"],
  ["pt", "Olá"],
  ["ja", "こんにちは"],
  ["de", "Hallo"],
] as const;

const FIRST_HOLD_MS = 300;
const WORD_MS = 170;
const LAST_HOLD_MS = 250;
const LIFT_SECONDS = 0.8;
// How far the sheet's corners lead its centre at mid-lift, in % of its height.
const BEND = 24;

const wordMotion = {
  initial: { y: 24, opacity: 0, filter: "blur(4px)" },
  animate: { y: 0, opacity: 1, filter: "blur(0px)" },
  exit: { y: -24, opacity: 0, filter: "blur(4px)" },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
} as const;

// The <head> script decides before paint and marks <html data-intro="play">.
// Read that once per page load; it is cleared when the intro ends, so coming
// back to the home page by client-side navigation never replays it.
let introDecision: boolean | null = null;
const readIntroDecision = () => (introDecision ??= document.documentElement.dataset.intro === "play");
const subscribeToNothing = () => () => {};
const serverDecision = () => false;

export function IntroOverlay() {
  // Hydrate with the server's answer (no intro), then switch to the browser's.
  const playing = useSyncExternalStore(subscribeToNothing, readIntroDecision, serverDecision);
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const lift = useMotionValue(0);
  const sheetY = useTransform(lift, (progress) => `${-130 * progress}vh`);
  const sheetPath = useTransform(lift, (progress) => {
    const bend = Math.sin(Math.PI * progress) * BEND;
    return `M0 0 L100 0 L100 ${100 - bend} Q50 ${100 + bend} 0 ${100 - bend} Z`;
  });

  // Once the overlay is on screen, hand over from the pre-paint cover and
  // remember the intro for the rest of this session.
  useLayoutEffect(() => {
    if (!playing) return;
    delete document.documentElement.dataset.intro;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Without storage the intro may replay on reload; nothing else breaks.
    }
  }, [playing]);

  // Keep the page still until the sheet has gone.
  useLayoutEffect(() => {
    if (!playing || done) return;
    const root = document.documentElement;
    const previous = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      [root.style.overflow, document.body.style.overflow] = previous;
    };
  }, [playing, done]);

  useEffect(() => {
    if (!playing) return;
    const timers = GREETINGS.slice(1).map((_, i) =>
      window.setTimeout(() => setIndex(i + 1), FIRST_HOLD_MS + i * WORD_MS),
    );
    const liftAt = FIRST_HOLD_MS + (GREETINGS.length - 2) * WORD_MS + LAST_HOLD_MS;
    let controls: ReturnType<typeof animate> | undefined;
    timers.push(
      window.setTimeout(() => {
        controls = animate(lift, 1, {
          duration: LIFT_SECONDS,
          ease: [0.76, 0, 0.24, 1],
          onComplete: () => {
            introDecision = false;
            setDone(true);
          },
        });
      }, liftAt),
    );
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      controls?.stop();
    };
  }, [playing, lift]);

  const [language, word] = GREETINGS[index];

  return (
    <>
      <div data-intro-cover="" aria-hidden="true" />
      {playing && !done && (
        <motion.div
          data-intro-sheet=""
          aria-hidden="true"
          style={{ y: sheetY }}
          className="pointer-events-auto fixed inset-x-0 top-0 z-60 h-dvh touch-none select-none"
        >
          <svg
            viewBox="0 0 100 130"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-[130dvh] w-full fill-[var(--intro-sheet)]"
          >
            <motion.path d={sheetPath} />
          </svg>
          <div data-intro-greeting="" className="relative grid h-full w-full grid-cols-[1fr_auto_1fr] items-center">
            <div className="flex justify-end pr-4">
              <span className="size-3 rounded-full bg-[var(--intro-accent)]" />
            </div>
            <div className="relative h-16 min-w-[150px] overflow-hidden sm:min-w-[210px]">
              <AnimatePresence initial={false}>
                <motion.p
                  key={word}
                  data-intro-word=""
                  lang={language}
                  {...wordMotion}
                  className="absolute inset-y-0 left-0 flex items-center text-4xl font-medium tracking-tight whitespace-nowrap text-[var(--intro-accent)] sm:text-5xl"
                >
                  {word}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
