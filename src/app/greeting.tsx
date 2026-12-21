"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./icons";

const seenKey = "umang-portfolio-greeting-v3";
const greetings = [
  ["en", "Hello."],
  ["hi", "नमस्ते।"],
  ["fr", "Bonjour."],
  ["es", "Hola."],
  ["it", "Ciao."],
  ["ja", "こんにちは。"],
  ["pt", "Olá."],
  ["de", "Hallo."],
];
const revealAt = 2160;
const curtainDuration = 760;

export function Greeting() {
  const dialog = useRef<HTMLDialogElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const overlay = dialog.current;
    const replayButton = replay.current;
    const skipButton = skip.current;
    if (!overlay || !replayButton || !skipButton) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    let leave = 0;
    let close = 0;

    function clearTimers() {
      window.clearTimeout(leave);
      window.clearTimeout(close);
    }

    function finish() {
      clearTimers();
      overlay?.close();
      try {
        sessionStorage.setItem(seenKey, "true");
      } catch {
        // The greeting also works when storage is unavailable.
      }
    }

    function play() {
      if (!overlay || overlay.open) return;
      overlay.removeAttribute("data-leaving");
      overlay.showModal();
      if (motion.matches) {
        close = window.setTimeout(finish, 900);
        return;
      }

      leave = window.setTimeout(() => overlay.setAttribute("data-leaving", ""), revealAt);
      close = window.setTimeout(finish, revealAt + curtainDuration);
    }

    const options = { signal: listeners.signal };
    replayButton.addEventListener("click", play, options);
    skipButton.addEventListener("click", finish, options);
    overlay.addEventListener("cancel", (event) => {
      event.preventDefault();
      finish();
    }, options);

    let seen = false;
    try {
      seen = sessionStorage.getItem(seenKey) === "true";
    } catch {
      // Continue with a first-visit greeting.
    }
    if (!seen && !motion.matches && !window.location.hash) play();

    return () => {
      clearTimers();
      listeners.abort();
      if (overlay.open) overlay.close();
    };
  }, []);

  return (
    <>
      <button ref={replay} type="button" className="greeting-replay">
        <Icon name="replay" size={15} /> Replay hello
      </button>
      <dialog className="greeting" ref={dialog} aria-label="Welcome to Umang Goel’s portfolio">
        <div className="greeting-lockup" aria-hidden="true">
          <i />
          <div className="greeting-words">
            {greetings.map(([language, word], index) => (
              <span
                lang={language}
                key={language}
                style={{ animationDelay: index === 0 ? "0ms" : `${380 + (index - 1) * 225}ms` }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
        <button type="button" ref={skip} autoFocus className="greeting-skip">
          Skip intro <Icon name="upRight" size={16} />
        </button>
      </dialog>
    </>
  );
}
