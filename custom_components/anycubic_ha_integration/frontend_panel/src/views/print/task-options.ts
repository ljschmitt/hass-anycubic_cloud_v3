export const taskOptionNames = [
  "auto_leveling",
  "ai_detect",
  "flow_calibration",
  "vibration_compensation",
  "camera_timelapse",
] as const;

export type TaskOptions = Partial<
  Record<(typeof taskOptionNames)[number], boolean>
>;
