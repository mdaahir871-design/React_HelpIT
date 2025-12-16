import {
  firstLineSupport,
  secondLineSupport,
  thirdLineSupport
} from "./SupportLevels.js";

export function getSupportByLevel(level) {
  if (level === "First line") return firstLineSupport;
  if (level === "Second line") return secondLineSupport;
  if (level === "Third line") return thirdLineSupport;
  return [];
}
