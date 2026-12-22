import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { readPresentationScript } from "../presenter/script";

export const metadata: Metadata = {
  title: "VMIS Rehearsal Script",
  robots: { index: false, follow: false },
};

export default function ScriptPage() {
  const sections = readPresentationScript()
    .split(/(?=^## )/m)
    .filter((section) => !/^## (?:Presentation context|Presentation references)\r?\n/.test(section));
  const optional = sections.find((section) => section.startsWith("## Optional mention of Vimo"));
  const script = sections
    .filter((section) => section !== optional)
    .flatMap((section) => optional && section.startsWith("## How the project began") ? [optional, section] : [section])
    .join("\n\n");

  return (
    <main className="presenter-view">
      <header>
        <strong>Rehearsal script</strong>
        <Button variant="outline" asChild>
          <Link href="/"><ArrowLeft aria-hidden="true" /> Presentation</Link>
        </Button>
      </header>
      <article className="rehearsal-script">
        <Markdown remarkPlugins={[remarkGfm]}>{script}</Markdown>
      </article>
    </main>
  );
}
