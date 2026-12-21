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
        {note.paragraphs.map((paragraph) => <p key={paragraph}><ScriptText text={paragraph} /></p>)}
        {active.id === "vmis-roles" && (
          <section className="presenter-section">
            <h2>Transition to the demo</h2>
            {script.demoTransition.map((paragraph) => <p key={paragraph}><ScriptText text={paragraph} /></p>)}
          </section>
        )}
        {active.id === "demo" && (
          <details className="presenter-context">
            <summary>Demo recording script · 2 min 30 sec</summary>
            {script.demoSetup.map((paragraph) => <p key={paragraph}><ScriptText text={paragraph} /></p>)}
            <ol className="presenter-demo">
              {script.demoSteps.map((step) => (
                <li key={step.time}>
                  <h3><ScriptText text={step.time} /></h3>
                  <p><ScriptText text={step.show} /></p>
                  <p><ScriptText text={step.say} /></p>
                </li>
              ))}
            </ol>
          </details>
        )}
        {active.id === "looking-back" && (
          <details className="presenter-context">
            <summary>Optional mention of Vimo after the demo</summary>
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
