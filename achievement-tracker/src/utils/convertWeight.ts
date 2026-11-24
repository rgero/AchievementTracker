const weightValues: Record<string, string> = {
  "1": "Low",
  "2": "Medium",
  "3": "High",
};

export const convertWeight = (weight: number): string => {
  return weightValues[String(weight)] ?? "Unknown";
};
