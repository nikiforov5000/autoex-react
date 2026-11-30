import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import Stats from "./Stats";

test("shows the figures with their labels", () => {
  render(
    <I18nextProvider i18n={i18n}>
      <Stats />
    </I18nextProvider>
  );

  const region = screen.getByRole("region", { name: "Autoex в цифрах" });
  const items = Array.from(region.querySelectorAll(".stat"), (el) => el.textContent);
  expect(items).toHaveLength(5);
  expect(items[0]).toMatch(/^\d{2}\+лет на рынке$/);
  expect(items.slice(1)).toEqual([
    "100+проектов в год",
    "7стран",
    "0сорванных сроков",
    "10лет храним материалы",
  ]);
});
