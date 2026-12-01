import { expect, test } from "vitest";
import { languageFromPath, languagePath } from "./i18n.config";

test("each language has its own URL and the root is Russian", () => {
  expect(languagePath("ru")).toBe("/");
  expect(languagePath("en")).toBe("/en/");
  expect(languagePath("kk")).toBe("/kk/");

  expect(languageFromPath("/")).toBe("ru");
  expect(languageFromPath("/index.html")).toBe("ru");
  expect(languageFromPath("/en/")).toBe("en");
  expect(languageFromPath("/en")).toBe("en");
  expect(languageFromPath("/kk/index.html")).toBe("kk");
  expect(languageFromPath("/api/sendmail.php")).toBeUndefined();
});
