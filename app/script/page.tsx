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
  const script = readPresentationScript()
    .split(/(?=^## )/m)
    .filter((section) => !/^## (?:Presentation context|Presentation references)\r?\n/.test(section))
    .join("")
    .replace(/^\*(?!\*)[^\r\n]+\*[\t ]*\r?\n/gm, "");

  return (
    <main className="presenter-view">
      <header>
        <strong>Rehearsal script</strong>
        <Button variant="outline" asChild>
          <Link href="/"><ArrowLeft aria-hidden="true" /> Presentation</Link>
        </Button>
      </header>
      <article className="rehearsal-script">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            table: ({ children }) => (
              <div className="overflow-x-auto" role="region" aria-label="Demo timing table" tabIndex={0}>
                <table>{children}</table>
              </div>
            ),
          }}
        >
          {script}
        </Markdown>
      </article>
    </main>
  );
}
