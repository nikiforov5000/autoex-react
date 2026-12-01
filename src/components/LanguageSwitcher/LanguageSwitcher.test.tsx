import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import App from "../../App";
import { LANGUAGE_STORAGE_KEY } from "../../config/i18n.config";

test("switches the whole page between RU, EN and KZ, changes the URL and remembers the choice", async () => {
  const user = userEvent.setup();
  render(<App />);

  const group = screen.getByRole("group", { name: "Язык" });
  expect(within(group).getAllByRole("link").map((b) => b.textContent)).toEqual([
    "KZ",
    "EN",
    "RU",
  ]);
  expect(screen.getByRole("link", { name: "RU", current: "page" })).toBeInTheDocument();
  expect(screen.getByText("Продакшн-студия АВТОЭКС, Алматы")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("ru");

  await user.click(screen.getByRole("link", { name: "EN" }));
  expect(await screen.findByText("AUTOEX Production Studio, Almaty")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "EN", current: "page" })).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();
  expect(window.location.pathname).toBe("/en/");
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toMatch(/^Autoex — video production studio in Almaty/);
  expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");
  expect(group).toHaveAccessibleName("Language");

  await user.click(screen.getByRole("link", { name: "KZ" }));
  expect(await screen.findByText("АВТОЭКС продакшн-студиясы, Алматы")).toBeInTheDocument();
  expect(window.location.pathname).toBe("/kk/");
  expect(document.documentElement.lang).toBe("kk");
  expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("kk");
});

test("a remembered choice moves a visitor from the root page to their language", async () => {
  // The move happens once per page load; a fresh module import is a fresh load.
  vi.resetModules();
  const { default: FreshApp } = await import("../../App");
  localStorage.setItem(LANGUAGE_STORAGE_KEY, "kk");
  render(<FreshApp />);

  expect(await screen.findByText("АВТОЭКС продакшн-студиясы, Алматы")).toBeInTheDocument();
  expect(window.location.pathname).toBe("/kk/");
});
