"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useSyncExternalStore } from "react";

const StoryScene = dynamic(() => import("./story-scene"), { ssr: false });
const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function StoryBackdrop() {
  const allowMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

  return (
    <div className="story-backdrop" aria-hidden="true">
      {allowMotion && (
        <SceneBoundary>
          <StoryScene storyId="style-story" />
        </SceneBoundary>
      )}
    </div>
  );
}
