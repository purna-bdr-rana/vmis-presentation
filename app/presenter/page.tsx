import type { Metadata } from "next";
import { Presenter } from "./presenter";
import { getScript } from "./script";

export const metadata: Metadata = {
  title: "VMIS Speaker Notes",
  robots: { index: false, follow: false },
};

export default function PresenterPage() {
  return <Presenter script={getScript()} />;
}
