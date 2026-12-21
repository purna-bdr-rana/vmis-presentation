"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, BookOpen, LayoutGrid, Maximize, Minimize, NotebookText } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { deckPosition, slideFragment, slides, slideNumber, type SlideId } from "./deck";
import { RevealContext } from "./reveal";

export const presenterMessages = {
  ready: "vmis-presentation:notes-ready",
  slideChanged: "vmis-presentation:slide-changed",
};

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function currentFragment() {
  return window.location.hash;
}

export function useDeckPosition() {
  return deckPosition(useSyncExternalStore(subscribeToHash, currentFragment, () => ""));
}

function subscribeToFullscreen(listener: () => void) {
  document.addEventListener("fullscreenchange", listener);
  return () => document.removeEventListener("fullscreenchange", listener);
}

function goToSlide(index: number, reveal = 0) {
  if (!slides[index]) return;
  const fragment = slideFragment(index, reveal);
  if (currentFragment() !== `#${fragment}`) window.location.hash = fragment;
}

function advance() {
  const { index, reveal } = deckPosition(currentFragment());
  if (reveal < slides[index].reveals) goToSlide(index, reveal + 1);
  else goToSlide(index + 1);
}

function rewind() {
  const { index, reveal } = deckPosition(currentFragment());
  if (reveal > 0) goToSlide(index, reveal - 1);
  else if (index > 0) goToSlide(index - 1, slides[index - 1].reveals);
}

export function Presentation({ content }: { content: Record<SlideId, ReactNode> }) {
  const { index: activeIndex, reveal } = useDeckPosition();
  const active = slides[activeIndex];
  const hasMoreReveals = reveal < active.reveals;
  const fullscreen = useSyncExternalStore(subscribeToFullscreen, () => Boolean(document.fullscreenElement), () => false);
  const notesWindow = useRef<Window | null>(null);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [message, setMessage] = useState("");

  const toggleFullscreen = useCallback(async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => setMessage("Couldn’t exit full screen. Try pressing Esc."));
    } else {
      if (!document.fullscreenEnabled) {
        setMessage("Full screen is unavailable in this browser. The slides can still be presented here.");
        return;
      }
      await document.documentElement.requestFullscreen().catch(() => setMessage("Couldn’t enter full screen. Try your browser’s full-screen control."));
    }
  }, []);

  const openNotes = useCallback(() => {
    const { index, reveal } = deckPosition(currentFragment());
    const popup = window.open(`/presenter#${slideFragment(index, reveal)}`, "vmis-presenter", "popup,width=760,height=850");
    if (!popup) {
      setMessage("Allow pop-ups for this site to open the speaker notes.");
      return;
    }
    notesWindow.current = popup;
    popup.focus();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeIndex]);

  useEffect(() => {
    const sendSlide = () => {
      const { index, reveal } = deckPosition(currentFragment());
      notesWindow.current?.postMessage({ type: presenterMessages.slideChanged, id: slides[index].id, reveal }, window.location.origin);
    };
    const onReady = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === notesWindow.current && event.data === presenterMessages.ready) sendSlide();
    };
    window.addEventListener("message", onReady);
    window.addEventListener("hashchange", sendSlide);
    return () => {
      window.removeEventListener("message", onReady);
      window.removeEventListener("hashchange", sendSlide);
    };
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || overviewOpen) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return;

      switch (event.key.toLowerCase()) {
        case "arrowleft":
        case "pageup":
          if (!event.repeat) rewind();
          break;
        case " ":
          if (target instanceof HTMLElement && target.closest("button, a")) return;
          if (!event.repeat) advance();
          break;
        case "arrowright":
        case "pagedown":
          if (!event.repeat) advance();
          break;
        case "home":
          goToSlide(0);
          break;
        case "end":
          goToSlide(slides.length - 1);
          break;
        case "f":
          if (!event.repeat) void toggleFullscreen();
          break;
        case "n":
          if (!event.repeat) openNotes();
          break;
        default:
          return;
      }
      event.preventDefault();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overviewOpen, openNotes, toggleFullscreen]);

  return (
    <div className="deck">
      <header className="deck-header">
        <div className="deck-brand">
          <Image src="/logos/y-via-logo.webp" width={36} height={36} alt="Y-VIA" preload />
          <span className="deck-brand-title">VMIS</span>
        </div>
        <div className="deck-tools">
          <Button asChild variant="ghost">
            <a href="/script" target="_blank" rel="noopener noreferrer" aria-label="Open full script in a new tab" title="Full script">
              <BookOpen aria-hidden="true" /><span>Full script</span>
            </a>
          </Button>
          <Button variant="ghost" onClick={openNotes} aria-label="Open speaker notes" title="Speaker notes (N)" aria-keyshortcuts="N">
            <NotebookText aria-hidden="true" /><span>Speaker notes</span>
          </Button>
          <Button variant="outline" onClick={toggleFullscreen} aria-label="Enter full screen" title="Full screen (F)" aria-keyshortcuts="F">
            <Maximize aria-hidden="true" /><span>Full screen</span>
          </Button>
        </div>
      </header>

      <main className="deck-stage">
        <article key={active.id} className="slide" aria-label={active.title} data-slide={active.id} data-step={reveal}>
          <RevealContext.Provider value={reveal}>{content[active.id]}</RevealContext.Provider>
        </article>
      </main>

      <footer className="deck-footer">
        <div className="deck-progress" aria-hidden="true"><div style={{ transform: `scaleX(${(activeIndex + 1) / slides.length})` }} /></div>
        <div className="deck-status">
          <Dialog open={overviewOpen} onOpenChange={setOverviewOpen}>
            <DialogTrigger asChild>
              <Button size="icon" variant="ghost" aria-label="Browse slides" title="Browse slides"><LayoutGrid aria-hidden="true" /></Button>
            </DialogTrigger>
            <DialogContent className="deck-overview">
              <DialogTitle>Slides</DialogTitle>
              <DialogDescription className="sr-only">Jump to any slide in the launch presentation.</DialogDescription>
              <ol className="overview-list">
                {slides.map((slide, index) => (
                  <li key={slide.id}>
                    <Button variant={index === activeIndex ? "secondary" : "ghost"} aria-current={index === activeIndex ? "step" : undefined} onClick={() => {
                      goToSlide(index);
                      setOverviewOpen(false);
                    }}>
                      <span>{slideNumber(index)}</span>{slide.title}
                    </Button>
                  </li>
                ))}
              </ol>
            </DialogContent>
          </Dialog>
          <p className="deck-position" aria-live="polite" aria-atomic="true">
            <span><strong>{slideNumber(activeIndex)}</strong><span className="deck-count-divider"> / </span>{slideNumber(slides.length - 1)}</span>
            <span className="deck-section">{active.section}</span>
            <span className="sr-only">{active.title}, step {reveal + 1} of {active.reveals + 1}</span>
          </p>
        </div>
        <nav className="deck-navigation" aria-label="Slide navigation">
          {fullscreen && (
            <Button size="icon" variant="ghost" onClick={toggleFullscreen} aria-label="Exit full screen" title="Exit full screen (F)"><Minimize aria-hidden="true" /></Button>
          )}
          <div className="deck-reveals" aria-hidden="true">
            {Array.from({ length: active.reveals + 1 }, (_, index) => (
              <span key={index} data-complete={index <= reveal} />
            ))}
          </div>
          <Button size="icon" variant="outline" onClick={rewind} disabled={activeIndex === 0 && reveal === 0} aria-label="Previous step" title="Previous step (←)"><ArrowLeft aria-hidden="true" /></Button>
          <Button onClick={advance} disabled={activeIndex === slides.length - 1 && !hasMoreReveals} aria-label={hasMoreReveals ? "Reveal next element" : "Next slide"} title="Next (→)"><span>Next</span><ArrowRight aria-hidden="true" /></Button>
        </nav>
      </footer>

      {message && (
        <div className="deck-message" role="status">
          <p>{message}</p>
          <Button variant="outline" size="sm" onClick={() => setMessage("")}>Dismiss</Button>
        </div>
      )}
    </div>
  );
}
