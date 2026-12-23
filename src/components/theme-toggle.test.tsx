import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type * as UiButton from "@/components/ui/button";

const mockPlaySound = vi.fn();
vi.mock("@/components/ui/sound", () => ({
  useSoundCue: () => mockPlaySound,
}));

let capturedHotkeysCallback: (() => void) | null = null;
vi.mock("react-hotkeys-hook", () => ({
  useHotkeys: (_keys: string, callback: () => void) => {
    capturedHotkeysCallback = callback;
  },
}));

const mockSetTheme = vi.fn();
vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "light",
    systemTheme: "light",
    setTheme: mockSetTheme,
  }),
}));

const mockSetMetaColor = vi.fn();
vi.mock("@/hooks/use-meta-color", () => ({
  useMetaColor: () => ({ setMetaColor: mockSetMetaColor }),
}));

let capturedButtonProps: {
  onClick?: (event: unknown) => void;
  "data-sound"?: string;
} = {};
vi.mock("./ui/button", async () => {
  const actual = await vi.importActual<typeof UiButton>(
    "@/components/ui/button",
  );
  return {
    ...actual,
    Button: (props: React.ComponentProps<typeof actual.Button>) => {
      capturedButtonProps = props as {
        onClick?: (event: unknown) => void;
        "data-sound"?: string;
      };
      return <actual.Button {...props} />;
    },
  };
});

import { ThemeToggle } from "./theme-toggle";

describe("ThemeToggle sound behavior", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    capturedHotkeysCallback = null;
    capturedButtonProps = {};
  });

  it("plays tap sound when toggling theme via button click", () => {
    renderToStaticMarkup(<ThemeToggle />);
    expect(capturedButtonProps["data-sound"]).toBe("none");
    expect(capturedButtonProps.onClick).toBeDefined();

    capturedButtonProps.onClick?.({ nativeEvent: {} });
    expect(mockPlaySound).toHaveBeenCalledTimes(1);
    expect(mockPlaySound).toHaveBeenLastCalledWith("tap");
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  it("plays tap sound when toggling theme via keyboard shortcut", () => {
    renderToStaticMarkup(<ThemeToggle />);
    expect(capturedHotkeysCallback).toBeDefined();

    capturedHotkeysCallback?.();
    expect(mockPlaySound).toHaveBeenCalledTimes(1);
    expect(mockPlaySound).toHaveBeenLastCalledWith("tap");
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });
});
