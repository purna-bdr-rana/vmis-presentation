import type { Metadata } from "next";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "VMIS Launch Presentation",
  description: "The launch of the Volunteer Management Information System for Young Volunteers in Action.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
