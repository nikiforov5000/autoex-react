// Adds custom matchers such as toBeInTheDocument() and toHaveValue().
import "@testing-library/jest-dom/vitest";
import { beforeEach } from "vitest";
import { i18n } from "./config/i18n.config";

// jsdom reports navigator.language as "en-US"; tests are written against the
// Russian texts, so pin the language and forget any stored choice between tests.
beforeEach(async () => {
  localStorage.clear();
  await i18n.changeLanguage("ru");
});
