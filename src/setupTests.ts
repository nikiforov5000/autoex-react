// Adds custom matchers such as toBeInTheDocument() and toHaveValue().
import "@testing-library/jest-dom/vitest";
import { beforeEach } from "vitest";
import { i18n } from "./config/i18n.config";

// Tests are written against the Russian texts: start every test on the
// Russian page ("/") with no remembered language choice.
beforeEach(async () => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  await i18n.changeLanguage("ru");
});
