import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { SlideId } from "../presentation/deck";

export function readPresentationScript() {
  return readFileSync(join(process.cwd(), "docs", "VMIS_LAUNCH_PRESENTATION.md"), "utf8");
}

export function getScript() {
  const markdown = readPresentationScript().replaceAll("\r\n", "\n");
  const sections = new Map<string, string>();

  for (const section of markdown.split(/^## /m).slice(1)) {
    const newline = section.indexOf("\n");
    sections.set(section.slice(0, newline).trim(), section.slice(newline + 1).trim());
  }

  function paragraphs(heading: string) {
    const section = sections.get(heading);
    if (!section) throw new Error(`Missing launch script section "${heading}".`);
    return section.split(/\n\s*\n/).filter((line) => line !== "---");
  }

  const opening = paragraphs("Opening");
  const volunteers = paragraphs("Finding an activity and building a service record");
  const coordinators = paragraphs("Running activities and supporting coordinators");
  const ydf = paragraphs("Seeing the bigger picture at YDF");
  const project = paragraphs("How the project began");
  const closing = paragraphs("Closing and handover");
  const references = paragraphs("Presentation references")[0].split("\n").map((line) => line.replace(/^- /, ""));

  const notes = {
    launch: { paragraphs: opening.slice(0, 2), sources: [references[2]] },
    "first-activity": { paragraphs: [...opening[2].split(/(?<=\.)\s+/), opening[3]] },
    "y-via": {
      paragraphs: opening.slice(4).flatMap((line) => line.split(/(?<=2003\.) | (?=across all 20 dzongkhags)/)),
      sources: [references[0], "Map boundaries from Bhutan’s National Spatial Data Infrastructure, as used by the VMIS public site."],
    },
    "vmis-roles": { paragraphs: paragraphs("Who uses VMIS?"), advanceAt: 2 },
    volunteers: { paragraphs: volunteers[0].split(/ (?=In VMIS,|You can also see)/) },
    "event-record": { paragraphs: [...volunteers[1].split(/ (?=As those hours)/), ...volunteers.slice(2)] },
    coordinators: { paragraphs: [coordinators[0], ...coordinators[1].split(/ (?=On the day,)/), coordinators[2]], advanceAt: 2 },
    dzongkhag: { paragraphs: coordinators[3].split(/(?<=\.) /) },
    "programme-planning": { paragraphs: [...ydf[0].split(/ (?=If the same person)/), ydf[1]] },
    privacy: { paragraphs: ydf[2].split(/ (?=and coordinators|When a parent)/) },
    capstone: { paragraphs: project.slice(0, 2), sources: [references[1]] },
    thanks: { paragraphs: project.slice(2).flatMap((line) => line.split(/ (?=And to my teammates)/)) },
    "looking-back": { paragraphs: closing.slice(0, 2) },
    "thank-you": { paragraphs: closing.slice(2) },
  } satisfies Record<SlideId, { paragraphs: string[]; sources?: string[]; advanceAt?: number }>;

  return {
    notes,
    optionalVimo: paragraphs("Optional mention of Vimo"),
    context: paragraphs("Presentation context").slice(1),
  };
}

export type LaunchScript = ReturnType<typeof getScript>;
