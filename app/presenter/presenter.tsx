"use client";

import { useEffect } from "react";
import { slideFragment, slides, slideNumber } from "../presentation/deck";
import { presenterMessages, useDeckPosition } from "../presentation/presentation";
import type { LaunchScript } from "./script";

function ScriptText({ text }: { text: string }) {
  if (text.startsWith("*") && !text.startsWith("**") && text.endsWith("*")) {
    return <em>{text.slice(1, -1)}</em>;
  }

  return text.split(/(\*\*[^*]+\*\*)/).map((part, index) => (
    part.startsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part
  ));
}

export function Presenter({ script }: { script: LaunchScript }) {
  const { index: activeIndex, reveal } = useDeckPosition();
  const active = slides[activeIndex];
  const upcoming = slides[activeIndex + 1];
  const note = script.notes[active.id];
  const advanceAt = "advanceAt" in note ? note.advanceAt : 1;

  useEffect(() => {
    function onSlideChanged(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== window.opener) return;
      const message = event.data;
      if (message?.type !== presenterMessages.slideChanged) return;
      const index = slides.findIndex((slide) => slide.id === message.id);
      if (index < 0 || !Number.isInteger(message.reveal) || message.reveal < 0 || message.reveal > slides[index].reveals) return;
      window.location.replace(`#${slideFragment(index, message.reveal)}`);
    }

    window.addEventListener("message", onSlideChanged);
    window.opener?.postMessage(presenterMessages.ready, window.location.origin);
    return () => window.removeEventListener("message", onSlideChanged);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeIndex]);

  return (
    <main className="presenter-view">
      <header><strong>Speaker notes</strong><span>{slideNumber(activeIndex)} / {slideNumber(slides.length - 1)} · Step {reveal + 1} of {active.reveals + 1}</span></header>
      <article aria-label={active.title}>
        <h1>{active.title}</h1>
        {note.paragraphs.map((paragraph, index) => (
          <div key={paragraph}>
            {active.reveals > 0 && index >= advanceAt && index < advanceAt + active.reveals && (
              <strong className="text-primary">{index - advanceAt < reveal ? "Revealed" : "Press → before continuing"}</strong>
            )}
            <p><ScriptText text={paragraph} /></p>
          </div>
        ))}
        {active.id === "privacy" && (
          <details className="presenter-context">
            <summary>Optional mention of Vimo</summary>
            {script.optionalVimo.map((paragraph) => <p key={paragraph}><ScriptText text={paragraph} /></p>)}
          </details>
        )}
        {active.id === "launch" && (
          <details className="presenter-context">
            <summary>Launch context and timing</summary>
            {script.context.map((paragraph) => <p key={paragraph}><ScriptText text={paragraph} /></p>)}
          </details>
        )}
        {"sources" in note && (
          <section className="presenter-sources">
            <h2>Sources</h2>
            {note.sources.map((source) => <p key={source}><ScriptText text={source} /></p>)}
          </section>
        )}
      </article>
      {upcoming && <footer>Up next <strong>{upcoming.title}</strong></footer>}
    </main>
  );
}
