import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockPatchPlay = vi.fn();
const mockUsePatch = vi.fn(() => ({
  ready: true,
  play: mockPatchPlay,
}));

vi.mock("@web-kits/audio/react", () => ({
  SoundProvider: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
  usePatch: (patch: unknown) => {
    void patch;
    return mockUsePatch();
  },
}));

import { SoundEffects, useSoundCue } from "./sound";

describe("SoundEffects and useSoundCue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("does not mount global SoundEffectListener by default", () => {
    const html = renderToStaticMarkup(
      <SoundEffects>
        <span>App</span>
      </SoundEffects>,
    );

    expect(html).toContain("App");
    expect(mockUsePatch).not.toHaveBeenCalled();
  });

  it("plays explicit cues directly via the Kobra patch", () => {
    const holder: {
      trigger?: (sound: "open" | "close" | "tap") => void;
    } = {};

    function Probe() {
      holder.trigger = useSoundCue();
      return null;
    }

    renderToStaticMarkup(<Probe />);
    expect(holder.trigger).toBeDefined();

    holder.trigger?.("open");
    holder.trigger?.("close");
    holder.trigger?.("tap");

    expect(mockPatchPlay).toHaveBeenCalledTimes(3);
    expect(mockPatchPlay).toHaveBeenNthCalledWith(
      1,
      "open",
      expect.objectContaining({
        detune: expect.any(Number),
        velocity: expect.any(Number),
      }),
    );
    expect(mockPatchPlay).toHaveBeenNthCalledWith(
      2,
      "close",
      expect.objectContaining({
        detune: expect.any(Number),
        velocity: expect.any(Number),
      }),
    );
    expect(mockPatchPlay).toHaveBeenNthCalledWith(
      3,
      "tap",
      expect.objectContaining({
        detune: expect.any(Number),
        velocity: expect.any(Number),
      }),
    );
  });
});
