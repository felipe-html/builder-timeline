import { UpgradeTimeLeft } from "./types";

export function calculateUpgradeTimeLeft(
  timestamp: number,
  timer: number,
): UpgradeTimeLeft {
  const startMs = timestamp * 1000;
  const finishMs = startMs + timer * 1000;
  const nowMs = Date.now();

  const remainingMs = finishMs - nowMs;

  if (remainingMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      remainingMs,
      finishMs,
    };
  }

  const totalMinutes = Math.floor(remainingMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return { days, hours, minutes, remainingMs, finishMs };
}
