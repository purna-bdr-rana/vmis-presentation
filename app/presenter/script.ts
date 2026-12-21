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
  const programme = paragraphs("The work VMIS supports");
  const operations = paragraphs("What coordinators and YDF gain");
  const closing = paragraphs("Closing and handover");
  const [demoSetup, demoTable, demoBackup] = paragraphs("Short demo");
  const references = paragraphs("Presentation references")[0].split("\n").map((line) => line.replace(/^- /, ""));
  const notes = {
    launch: { paragraphs: opening.slice(0, 2), sources: [references[2]] },
    "first-activity": { paragraphs: opening.slice(2) },
    "y-via": {
      paragraphs: programme.slice(0, 1),
      sources: [references[0], "Map boundaries from Bhutan’s National Spatial Data Infrastructure, as used by the VMIS public site."],
    },
    "event-record": { paragraphs: programme.slice(1), sources: [references[1]] },
    volunteers: { paragraphs: paragraphs("What volunteers gain"), sources: [references[1]] },
    coordinators: { paragraphs: operations.slice(0, 2), sources: [references[1]] },
    "programme-planning": { paragraphs: operations.slice(2), sources: [references[1]] },
    "vmis-roles": { paragraphs: paragraphs("Who does what in VMIS") },
    demo: { paragraphs: ["Play the video, then continue to the closing slide. The current clip is a placeholder for the recorded VMIS walkthrough."] },
    "looking-back": { paragraphs: closing.slice(0, 2) },
    "thank-you": { paragraphs: closing.slice(2) },
  } satisfies Record<SlideId, { paragraphs: string[]; sources?: string[] }>;

  const demoSteps = demoTable.split("\n").slice(2).map((row) => {
    const [time, show, say] = row.split("|").slice(1, -1).map((value) => value.trim());
    return { time, show, say };
  });

  return {
    notes,
    demoTransition: paragraphs("Transition to the demo"),
    demoSetup: [demoSetup, demoBackup],
    demoSteps,
    optionalVimo: paragraphs("Optional mention of Vimo"),
    context: paragraphs("Presentation context").slice(1),
  };
}

export type LaunchScript = ReturnType<typeof getScript>;
