/**
 * The "proof in numbers" figures shown under the banner.
 * Labels live in the locales under `stats.<id>`.
 */
const FOUNDED = 2010;

/** Countries the work has aired in: KZ, KG, UZ, GE, AM, MN, AZ. */
const COUNTRIES = 7;

/** Years that masters, air versions and project files are kept for clients. */
const ARCHIVE_YEARS = 10;

export const stats = [
  { id: "years", value: `${new Date().getFullYear() - FOUNDED}+` },
  { id: "projects", value: "100+" },
  { id: "countries", value: String(COUNTRIES) },
  { id: "deadlines", value: "0" },
  { id: "archive", value: String(ARCHIVE_YEARS) },
] as const;

export type StatId = (typeof stats)[number]["id"];
