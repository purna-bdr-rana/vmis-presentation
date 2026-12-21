export const slides = [
  { id: "launch", title: "VMIS", section: "Opening", reveals: 1 },
  { id: "first-activity", title: "It starts with one activity", section: "Opening", reveals: 2 },
  { id: "y-via", title: "Y-VIA across Bhutan", section: "The programme", reveals: 3 },
  { id: "event-record", title: "How an event becomes a service record", section: "How VMIS works", reveals: 4 },
  { id: "volunteers", title: "A record of your service", section: "Volunteers", reveals: 2 },
  { id: "coordinators", title: "Running an event in VMIS", section: "Coordinators", reveals: 2 },
  { id: "programme-planning", title: "Planning across schools and dzongkhags", section: "YDF", reveals: 3 },
  { id: "vmis-roles", title: "Who does what in VMIS?", section: "VMIS roles", reveals: 3 },
  { id: "demo", title: "Demo video", section: "Demo", reveals: 0 },
  { id: "looking-back", title: "Looking back on a year of service", section: "Closing", reveals: 2 },
  { id: "thank-you", title: "Thank you", section: "Handover", reveals: 2 },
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
