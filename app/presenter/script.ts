import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { SlideId } from "../presentation/deck";

const file = "VMIS_SCRIPT_FULL.md";

export function readPresentationScript() {
  return readFileSync(join(process.cwd(), "docs", file), "utf8").replaceAll("\r\n", "\n");
}

/**
 * The words that go with each slide, in the order they're spoken.
 * The first phrase starts the slide and each later one is a click on that slide.
 */
const cues: [SlideId, string, ...string[]][] = [
  ["launch", "Kuzuzangpo la"],
  ["hands-up", "Put your hand up if", "Now, keep your hand up"],
  ["sonam", "Let me tell you about Sonam", "So Sonam goes again", "A year later, Sonam is"],
  ["without-vmis", "Now imagine there's no VMIS", "\"Umm... many?\"", "Sonam's coordinator has", "Or the other one, called", "And at YDF, the team"],
  ["y-via", "And that's just one Sonam", "Today, it has more than", "across all 20 dzongkhags"],
  ["meet-vmis", "So Sonam can't show the work", "That's where VMIS comes in", "**One place where"],
  ["slogan", "**Be the change. Lead with purpose."],
  ["volunteers", "Let's start with \"Be the change\"", "On the day, Sonam scans", "Once the coordinator confirms"],
  ["portfolio", "And those hours add up", "The hours, activities, skills", "Sonam doesn't have to say"],
  ["coordinators", "Next, \"Lead with purpose\"", "On the day, you show", "And when it's time to write", "If you're a dzongkhag"],
  ["ydf", "And then, \"Serve with heart\"", "If one dzongkhag goes quiet", "YDF can notice", "And because many of our"],
  ["vimo", "*[Optional: skip", "and Vimo will check"],
  ["thanks", "VMIS was our final-year", "Thank you to **GCIT**", "To our supervisor", "To the **coordinators", "And to my teammates"],
  ["next-year", "This morning, I asked", "One year from now"],
  ["together", "Y-VIA members, you know", "**Be the change!**", "**Lead with purpose!**", "**Serve with heart!**"],
  ["video", "*[Play the video"],
  ["thank-you", "That's VMIS!"],
];

const sources: Partial<Record<SlideId, string[]>> = {
  "y-via": [
    "The Y-VIA programme flyer, page 1, gives the founding year, original membership and programme reach.",
    "Map boundaries from Bhutan’s National Spatial Data Infrastructure, as used by the VMIS public site.",
  ],
};

/** Each slide's words as one list of paragraphs per click. */
export function getScript() {
  const script = readPresentationScript();
  let position = 0;
  const steps = cues.flatMap(([id, ...phrases]) => phrases.map((phrase) => {
    const start = script.indexOf(phrase, position);
    if (start < 0) throw new Error(`Couldn’t find “${phrase}” in docs/${file}. Update the cues in app/presenter/script.ts to match the script.`);
    position = start + phrase.length;
    return { id, start };
  }));

  const notes = {} as Record<SlideId, string[][]>;
  steps.forEach(({ id, start }, index) => {
    const paragraphs = script.slice(start, steps[index + 1]?.start)
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph && paragraph !== "---" && !paragraph.startsWith("## "));
    (notes[id] ??= []).push(paragraphs);
  });

  return { notes, sources };
}

export type LaunchScript = ReturnType<typeof getScript>;
