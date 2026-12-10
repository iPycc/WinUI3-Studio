export type ControlGuide = readonly [when: string, setup: string, detail: string];
export type GuideGroup = Record<string, ControlGuide>;
