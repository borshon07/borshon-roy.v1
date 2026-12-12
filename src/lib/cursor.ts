export const SCENE_CURSOR_EVENT = "cursor-scene";

let lastSceneLabel: string | null = null;

/** Lets the 3D scene tell the cursor what it is hovering (e.g. "OPEN"). null clears it. */
export function setSceneCursor(label: string | null) {
  if (typeof window === "undefined") return;
  lastSceneLabel = label;
  window.dispatchEvent(new CustomEvent<string | null>(SCENE_CURSOR_EVENT, { detail: label }));
}

export function getSceneCursor(): string | null {
  return lastSceneLabel;
}