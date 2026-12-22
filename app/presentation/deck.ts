/** Set this to false to leave the optional Vimo slide out of the talk. */
const includeVimo: boolean = true;

const allSlides = [
  { id: "launch", title: "VMIS", section: "Hello", reveals: 0 },
  { id: "hands-up", title: "Have you ever volunteered?", section: "Hello", reveals: 1 },
  { id: "sonam", title: "Meet Sonam", section: "Without VMIS", reveals: 2 },
  { id: "without-vmis", title: "Imagine there’s no VMIS", section: "Without VMIS", reveals: 4 },
  { id: "y-via", title: "Y-VIA across Bhutan", section: "Without VMIS", reveals: 2 },
  { id: "meet-vmis", title: "Meet VMIS", section: "Meet VMIS", reveals: 2 },
  { id: "slogan", title: "Be the change. Lead with purpose. Serve with heart.", section: "Meet VMIS", reveals: 0 },
  { id: "volunteers", title: "Be the change", section: "Volunteers", reveals: 2 },
  { id: "portfolio", title: "Every hour adds up", section: "Volunteers", reveals: 2 },
  { id: "coordinators", title: "Lead with purpose", section: "Coordinators", reveals: 3 },
  { id: "ydf", title: "Serve with heart", section: "YDF", reveals: 3 },
  { id: "vimo", title: "Just ask Vimo", section: "Vimo", reveals: 1 },
  { id: "thanks", title: "Thank you", section: "Thank you", reveals: 4 },
  { id: "next-year", title: "One year from now", section: "Ending", reveals: 1 },
  { id: "together", title: "Say it together", section: "Ending", reveals: 3 },
  { id: "video", title: "VMIS in action", section: "Video", reveals: 0 },
  { id: "thank-you", title: "Find your first event", section: "Goodbye", reveals: 0 },
] as const;

export type SlideId = (typeof allSlides)[number]["id"];

export const slides = allSlides.filter((slide) => includeVimo || slide.id !== "vimo");

export function deckPosition(hash: string) {
  const [id, fragment] = hash.replace(/^#/, "").split("/");
  const index = slides.findIndex((slide) => slide.id === id);
  if (index < 0) return { index: 0, reveal: 0 };
  const count = fragment && /^\d+$/.test(fragment) ? Number(fragment) : 0;

  return { index, reveal: Math.min(count, slides[index].reveals) };
}

export function slideFragment(index: number, reveal = 0) {
  return reveal === 0 ? slides[index].id : `${slides[index].id}/${reveal}`;
}

export function slideNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}
