import { QUEUE_MAX_CAPACITY } from "../types/queueStructure";

export interface QueueDataset {
  values: number[];
  enqueueValue: number;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function createRandomQueueDataset(size: number): QueueDataset {
  const clampedSize = Math.min(Math.max(size, 0), QUEUE_MAX_CAPACITY);
  const values = Array.from({ length: clampedSize }, () => randomInt(1, 99));
  return {
    values,
    enqueueValue: randomInt(1, 99),
  };
}
