"use client";

import dynamic from "next/dynamic";

const LoadingScreen = dynamic(
  () => import("./LoadingScreen").then((m) => ({ default: m.LoadingScreen })),
  { ssr: false }
);

const CommandMenu = dynamic(
  () => import("./CommandMenu").then((m) => ({ default: m.CommandMenu })),
  { ssr: false }
);

export function ClientOnlyOverlays() {
  return (
    <>
      <LoadingScreen />
      <CommandMenu />
    </>
  );
}
