export type NowItem = {
  category: string;
  text: string;
};

export const now = {
  updated: "June 2026",
  intro:
    "A snapshot of what I'm focused on right now. Inspired by Derek Sivers' /now movement — refreshed every few weeks.",
  items: [
    {
      category: "Building",
      text: "A Flutter package that pushes camera + custom overlays straight to any RTMP endpoint, in real time.",
    },
  ] satisfies NowItem[],
} as const;
