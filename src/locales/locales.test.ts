import { describe, expect, test } from "vitest";
import ru from "./ru/translation.json";
import en from "./en/translation.json";
import kk from "./kk/translation.json";

type Tree = { [key: string]: string | Tree };

const flatten = (tree: Tree, prefix = ""): Record<string, string> =>
  Object.entries(tree).reduce<Record<string, string>>((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      acc[path] = value;
    } else {
      Object.assign(acc, flatten(value, path));
    }
    return acc;
  }, {});

const placeholders = (text: string) =>
  [...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]).sort();

const reference = flatten(ru);
const others = { en: flatten(en), kk: flatten(kk) };

describe.each(Object.entries(others))("%s locale", (_name, locale) => {
  test("has exactly the same keys as the Russian reference", () => {
    expect(Object.keys(locale).sort()).toEqual(Object.keys(reference).sort());
  });

  test("has no empty strings", () => {
    const empty = Object.entries(locale).filter(([, v]) => v.trim() === "");
    expect(empty).toEqual([]);
  });

  test("uses the same interpolation placeholders as Russian", () => {
    for (const [key, text] of Object.entries(reference)) {
      expect(placeholders(locale[key]), key).toEqual(placeholders(text));
    }
  });
});
