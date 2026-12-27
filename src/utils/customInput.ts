import { MAX_DATA_VALUE, MIN_DATA_VALUE } from "../constants/dataLimits";
import i18n from "../i18n";
import { HASH_MAX_KEY_LENGTH, HASH_MIN_VALUE, type HashPair } from "../types/hashing";
import {
  ACTIVITY_MAX_COUNT,
  ACTIVITY_MAX_HOUR,
  ACTIVITY_MIN_COUNT,
  ACTIVITY_MIN_HOUR,
  KNAPSACK_MAX_CAPACITY,
  KNAPSACK_MAX_ITEMS,
  KNAPSACK_MAX_VALUE,
  KNAPSACK_MIN_ITEMS,
  LCS_MAX_LETTERS,
  LCS_MIN_LETTERS,
  type HourRange,
  type KnapsackItem,
} from "../types/techniques";

export interface CustomDatasetPayload {
  array: number[];
  target?: number;
}

interface ParseArrayOptions {
  minElements: number;
  maxElements: number;
  preserveOrder?: boolean;
  /** Lowest and largest values allowed, when the lesson has its own. */
  valueMin?: number;
  valueMax?: number;
}

const INTEGER_PATTERN = /^-?\d+$/;

function isWithinLimits(value: number, min = MIN_DATA_VALUE, max = MAX_DATA_VALUE): boolean {
  return value >= min && value <= max;
}

function valueRangeError(min = MIN_DATA_VALUE, max = MAX_DATA_VALUE): string {
  return i18n.t("validation.valueRange", { ns: "common", min, max });
}

export function parseCustomArrayInput(
  input: string,
  { minElements, maxElements, preserveOrder = false, valueMin, valueMax }: ParseArrayOptions,
): { array: number[] } | { error: string } {
  const tokens = input.split(/[,;\s]+/).filter(Boolean);

  if (!tokens.every((token) => INTEGER_PATTERN.test(token))) {
    return { error: i18n.t("validation.invalidNumeric", { ns: "common" }) };
  }

  if (tokens.length < minElements || tokens.length > maxElements) {
    return {
      error: i18n.t("validation.arrayCountRange", {
        ns: "common",
        min: minElements,
        max: maxElements,
        total: tokens.length,
      }),
    };
  }

  const values = tokens.map(Number);
  if (!values.every((value) => isWithinLimits(value, valueMin, valueMax))) {
    return { error: valueRangeError(valueMin, valueMax) };
  }

  return { array: preserveOrder ? values : values.sort((a, b) => a - b) };
}

/** A field with one whole number, such as an amount. */
export function parseSingleNumber(
  input: string,
  min: number,
  max: number,
): { value: number } | { error: string } {
  const value = Number(input);
  if (!INTEGER_PATTERN.test(input.trim()) || !isWithinLimits(value, min, max)) {
    return { error: i18n.t("validation.singleNumber", { ns: "common", min, max }) };
  }
  return { value };
}

export function parseOptionalTarget(
  input: string,
): { target?: number } | { error: string } {
  const trimmed = input.trim();

  if (!trimmed) {
    return {};
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { error: i18n.t("validation.invalidTarget", { ns: "common" }) };
  }

  const target = Number(trimmed);
  return isWithinLimits(target) ? { target } : { error: valueRangeError() };
}

/** What a key can be made of: letters with the same code in every language of the code panel. */
export function cleanHashKey(text: string): string {
  return text.toLowerCase().replace(/[^a-z]/g, "").slice(0, HASH_MAX_KEY_LENGTH);
}

const HASH_PAIR_PATTERN = /^([a-z]+)(?:\s*[:=]\s*(\d+))?$/i;

/**
 * Pairs typed as "leo: 23, sara: 45". A key with no value takes its place in the list, and
 * a repeated one keeps the last value, as the table itself does.
 */
export function parseHashPairs(
  input: string,
  { minElements, maxElements }: Pick<ParseArrayOptions, "minElements" | "maxElements">,
): { pairs: HashPair[] } | { error: string } {
  const tokens = input
    .split(/[,;\n]+/)
    .map((token) => token.trim())
    .filter(Boolean);
  const pairs = new Map<string, number>();

  for (const [index, token] of tokens.entries()) {
    const match = HASH_PAIR_PATTERN.exec(token);
    if (!match) {
      return { error: i18n.t("validation.invalidPair", { ns: "common" }) };
    }
    const key = match[1]!.toLowerCase();
    if (key.length > HASH_MAX_KEY_LENGTH) {
      return { error: i18n.t("validation.longKey", { ns: "common", key, max: HASH_MAX_KEY_LENGTH }) };
    }
    const value = match[2] === undefined ? index + 1 : Number(match[2]);
    if (!isWithinLimits(value, HASH_MIN_VALUE)) {
      return { error: valueRangeError(HASH_MIN_VALUE) };
    }
    pairs.set(key, value);
  }

  if (pairs.size < minElements || pairs.size > maxElements) {
    return {
      error: i18n.t("validation.pairCountRange", {
        ns: "common",
        min: minElements,
        max: maxElements,
        total: pairs.size,
      }),
    };
  }
  return { pairs: [...pairs].map(([key, value]) => ({ key, value })) };
}

const splitList = (input: string) =>
  input
    .split(/[,;\n]+/)
    .map((token) => token.trim())
    .filter(Boolean);

function countError(total: number, min: number, max: number): string | null {
  return total >= min && total <= max
    ? null
    : i18n.t("validation.itemCountRange", { ns: "common", min, max, total });
}

const HOUR_RANGE_PATTERN = /^(\d+)\s*[-–]\s*(\d+)$/;

/** Activities typed as "9-11, 10-12". */
export function parseHourRanges(input: string): { ranges: HourRange[] } | { error: string } {
  const matches = splitList(input).map((token) => HOUR_RANGE_PATTERN.exec(token));
  const ranges: HourRange[] = [];

  for (const match of matches) {
    if (!match) {
      return { error: i18n.t("validation.invalidActivity", { ns: "common" }) };
    }
    const [start, end] = [Number(match[1]), Number(match[2])];
    if (start < ACTIVITY_MIN_HOUR || end > ACTIVITY_MAX_HOUR || start >= end) {
      return {
        error: i18n.t("validation.invalidHours", {
          ns: "common",
          min: ACTIVITY_MIN_HOUR,
          max: ACTIVITY_MAX_HOUR,
        }),
      };
    }
    ranges.push({ start, end });
  }

  const error = countError(ranges.length, ACTIVITY_MIN_COUNT, ACTIVITY_MAX_COUNT);
  return error ? { error } : { ranges };
}

const KNAPSACK_ITEM_PATTERN = /^(\d+)\s*[:=]\s*(\d+)$/;

/** Items typed as "2: 5, 3: 6", the weight and then the value. */
export function parseKnapsackItems(
  input: string,
): { items: Omit<KnapsackItem, "id">[] } | { error: string } {
  const matches = splitList(input).map((token) => KNAPSACK_ITEM_PATTERN.exec(token));
  const items: Omit<KnapsackItem, "id">[] = [];

  for (const match of matches) {
    if (!match) {
      return { error: i18n.t("validation.invalidItem", { ns: "common" }) };
    }
    const [weight, value] = [Number(match[1]), Number(match[2])];
    if (weight < 1 || weight > KNAPSACK_MAX_CAPACITY || value < 1 || value > KNAPSACK_MAX_VALUE) {
      return {
        error: i18n.t("validation.itemLimits", {
          ns: "common",
          weight: KNAPSACK_MAX_CAPACITY,
          value: KNAPSACK_MAX_VALUE,
        }),
      };
    }
    items.push({ weight, value });
  }

  const error = countError(items.length, KNAPSACK_MIN_ITEMS, KNAPSACK_MAX_ITEMS);
  return error ? { error } : { items };
}

/** A word to compare with another, always in upper case. */
export function parseLetters(input: string): { text: string } | { error: string } {
  const text = input.trim().normalize("NFC").toUpperCase();
  if (!/^\p{Lu}*$/u.test(text)) {
    return { error: i18n.t("validation.invalidLetters", { ns: "common" }) };
  }
  if (text.length < LCS_MIN_LETTERS || text.length > LCS_MAX_LETTERS) {
    return {
      error: i18n.t("validation.letterCountRange", {
        ns: "common",
        min: LCS_MIN_LETTERS,
        max: LCS_MAX_LETTERS,
        total: text.length,
      }),
    };
  }
  return { text };
}
