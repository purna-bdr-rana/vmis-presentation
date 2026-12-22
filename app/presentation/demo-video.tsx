"use client";

import { createContext, useContext, useState } from "react";

export const demoVideoFile = "/video/vmis-demo.mp4";

/** The fully downloaded copy of the video, once it's ready. */
export const DownloadedVideoContext = createContext<string | null>(null);

export function DemoVideo() {
  const downloaded = useContext(DownloadedVideoContext);
  // Keep the first source, so a download finishing mid-play can't restart the video.
  const [src] = useState(downloaded ?? demoVideoFile);

  return (
    <video className="demo-video" src={src} width={1920} height={1080} autoPlay playsInline preload="auto"
      aria-label="VMIS demonstration video with captions" />
  );
}
