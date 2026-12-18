"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import ShinyText from "@/components/ShinyText";

const emptySubscribe = () => () => {};

export function SiteFooterName({ children }: { children: string }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme } = useTheme();

  // Matches --muted-foreground in globals.css (zinc-500 light, zinc-400 dark)
  // because ShinyText parses colors on a 2D canvas where CSS variables fail.
  const color = mounted
    ? resolvedTheme === "dark"
      ? "#9f9fa9"
      : "#71717b"
    : "var(--muted-foreground)";

  return (
    <ShinyText
      text={children}
      color={color}
      shineColor="#ffffff"
      shineWidth={45}
      softness={1}
      angle={90}
      bands={1}
      glow={0}
      speed={2.4}
      delay={0.6}
      direction="right"
      easing="smooth"
      trigger="loop"
      yoyo
      followPointer
      pauseOnHover={false}
      disabled={false}
      className="text-3xl/none font-medium"
    />
  );
}
