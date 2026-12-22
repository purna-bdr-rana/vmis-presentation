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
  return (
    <main className="presenter-view">
      <header>
        <strong>Rehearsal script</strong>
        <Button variant="outline" asChild>
          <Link href="/"><ArrowLeft aria-hidden="true" /> Presentation</Link>
        </Button>
      </header>
      <article className="rehearsal-script">
        <Markdown remarkPlugins={[remarkGfm]}>{readPresentationScript()}</Markdown>
      </article>
    </main>
  );
}
