"use client";

// Choreography adapted from aniketpawar.com (MIT, Aniket Pawar),
// components/about/intro-profile.tsx: greetings, "I'm [photo] name", then the
// photo and first name travel into the profile header while a curtain lifts.

import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import Image from "next/image";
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

const GREETING_MS = 180;
const IDENTITY_HOLD_MS = 600;
const AVATAR_LAYOUT_ID = "intro-avatar";
const NAME_LAYOUT_ID = "intro-first-name";

const profileLayout = { type: "tween", duration: 0.65, ease: [0.77, 0, 0.175, 1] } as const;
const curtain = { type: "tween", delay: 0.78, duration: 0.28, ease: [0.23, 1, 0.32, 1] } as const;
const detail = { type: "tween", delay: 0.58, duration: 0.18, ease: [0.23, 1, 0.32, 1] } as const;
const roleDetail = { ...detail, delay: detail.delay + 0.06 } as const;

type Phase = "greetings" | "identity" | "profile";

// The <head> script decides before paint and marks <html data-intro="play">.
// Read that once per page load; after the intro it is cleared, so returning to
// the home page by client-side navigation never replays it.
let introDecision: boolean | null = null;
const readIntroDecision = () => (introDecision ??= document.documentElement.dataset.intro === "play");
const subscribeToNothing = () => () => {};
const serverDecision = () => false;

function Avatar({ size, layoutId }: { size: number; layoutId?: string }) {
  return (
    <motion.div
      layoutId={layoutId}
      transition={{ layout: profileLayout }}
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      <Image
        src="/art/umang.webp"
        alt={size === 60 ? "Portrait of Umang Goel" : ""}
        width={size}
        height={size}
        unoptimized
        preload={size === 60}
        className="size-full rounded-full object-cover"
      />
    </motion.div>
  );
}

function ProfileHeader({ animate }: { animate: boolean }) {
  const enter = (y: number) => (animate ? { opacity: 0, transform: `translate3d(0, ${y}px, 0)` } : false);
  const settled = { opacity: 1, transform: "translate3d(0, 0, 0)" };

  return (
    <div className="relative z-[2] flex items-center gap-5">
      <Avatar size={60} layoutId={animate ? AVATAR_LAYOUT_ID : undefined} />
      <div>
        <h1 className="text-2xl leading-snug font-semibold tracking-tight text-primary">
          <motion.span
            layoutId={animate ? NAME_LAYOUT_ID : undefined}
            transition={{ layout: profileLayout }}
            className="inline-block"
          >
            Umang
          </motion.span>{" "}
          <motion.span initial={enter(2)} animate={settled} transition={detail} className="inline-block">
            Goel
          </motion.span>
        </h1>
        <motion.p
          data-role="role"
          initial={enter(4)}
          animate={settled}
          transition={roleDetail}
          className="text-base leading-snug text-muted-foreground"
        >
          Software &amp; AI systems
        </motion.p>
      </div>
    </div>
  );
}

export function IntroProfile() {
  // Hydrate with the server's answer (no intro), then switch to the browser's.
  const playing = useSyncExternalStore(subscribeToNothing, readIntroDecision, serverDecision);
  const [phase, setPhase] = useState<Phase>("greetings");
  const [greeting, setGreeting] = useState(0);
  const [done, setDone] = useState(false);

  // Once the animated backdrop is on screen, hand over from the pre-paint cover
  // and remember the intro for the rest of this session.
  useLayoutEffect(() => {
    if (!playing) return;
    delete document.documentElement.dataset.intro;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // Without storage the intro may replay on reload; nothing else breaks.
    }
  }, [playing]);

  // Keep the page still until the curtain has lifted.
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
    const timers = GREETINGS.slice(1).map((_, index) =>
      window.setTimeout(() => setGreeting(index + 1), (index + 1) * GREETING_MS),
    );
    const identityAt = GREETINGS.length * GREETING_MS;
    timers.push(
      window.setTimeout(() => setPhase("identity"), identityAt),
      window.setTimeout(() => setPhase("profile"), identityAt + IDENTITY_HOLD_MS),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [playing]);

  const [language, word] = GREETINGS[greeting];
  const visiblePhase: Phase = playing ? phase : "profile";

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="intro">
        <div data-intro-cover="" aria-hidden="true" />

        {playing && (
          <AnimatePresence
            initial={false}
            onExitComplete={() => {
              introDecision = false;
              setDone(true);
            }}
          >
            {visiblePhase !== "profile" && (
              <motion.div
                key="intro-backdrop"
                data-intro-backdrop=""
                aria-hidden="true"
                exit={{ transform: "translate3d(0, -100%, 0)" }}
                transition={curtain}
                className="pointer-events-auto fixed -inset-1 z-[1] touch-none bg-background will-change-transform"
              />
            )}
          </AnimatePresence>
        )}

        {visiblePhase === "greetings" && (
          <p
            data-intro-greeting=""
            aria-hidden="true"
            lang={language}
            className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center gap-1.5 text-2xl leading-snug font-semibold tracking-tight text-foreground"
          >
            <span className="size-1.5 rounded-full bg-current" />
            <span>{word}</span>
          </p>
        )}

        {visiblePhase === "identity" && (
          <div
            data-intro-identity=""
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[2] flex items-center justify-center gap-2 text-2xl leading-snug tracking-tight text-foreground"
          >
            <span className="font-medium">I’m</span>
            <Avatar size={38} layoutId={AVATAR_LAYOUT_ID} />
            <motion.span layoutId={NAME_LAYOUT_ID} transition={{ layout: profileLayout }} className="inline-block font-semibold">
              Umang
            </motion.span>
          </div>
        )}

        {visiblePhase === "profile" ? <ProfileHeader animate={playing} /> : <div aria-hidden="true" className="h-15" />}
      </LayoutGroup>
    </MotionConfig>
  );
}
