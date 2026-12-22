export const slides = [
  { id: "launch", title: "VMIS", section: "Opening", reveals: 0 },
  { id: "first-activity", title: "It starts with one activity", section: "Opening", reveals: 3 },
  { id: "y-via", title: "Y-VIA across Bhutan", section: "Y-VIA", reveals: 2 },
  { id: "vmis-roles", title: "Who uses VMIS?", section: "Roles", reveals: 3 },
  { id: "volunteers", title: "Finding an activity", section: "Volunteers", reveals: 0 },
  { id: "event-record", title: "A record of your service", section: "Volunteers", reveals: 1 },
  { id: "coordinators", title: "Organising an activity", section: "Cluster", reveals: 1 },
  { id: "dzongkhag", title: "Supporting local coordinators", section: "Dzongkhag", reveals: 0 },
  { id: "programme-planning", title: "Who are we reaching?", section: "YDF", reveals: 1 },
  { id: "privacy", title: "Who can see each record?", section: "Privacy", reveals: 0 },
  { id: "capstone", title: "How the project began", section: "GCIT", reveals: 1 },
  { id: "thanks", title: "With thanks", section: "Partners", reveals: 0 },
  { id: "looking-back", title: "A year later", section: "Closing", reveals: 1 },
  { id: "thank-you", title: "Thank you", section: "Handover", reveals: 0 },
] as const;

export type SlideId = (typeof slides)[number]["id"];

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
