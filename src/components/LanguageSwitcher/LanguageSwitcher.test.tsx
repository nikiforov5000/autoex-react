import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "../../App";
import { LANGUAGE_STORAGE_KEY } from "../../config/i18n.config";

test("switches the whole page between RU, EN and KZ and remembers the choice", async () => {
  const user = userEvent.setup();
  render(<App />);

  const group = screen.getByRole("group", { name: "Язык" });
  expect(within(group).getAllByRole("button").map((b) => b.textContent)).toEqual([
    "KZ",
    "EN",
    "RU",
  ]);
  expect(screen.getByRole("button", { name: "RU", pressed: true })).toBeInTheDocument();
  expect(screen.getByText("Продакшн-студия АВТОЭКС")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("ru");

  await user.click(screen.getByRole("button", { name: "EN" }));
  expect(await screen.findByText("AUTOEX Production Studio")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "EN", pressed: true })).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("en");
  expect(document.title).toBe("Autoex | Video and audio production");
  expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("en");
  expect(group).toHaveAccessibleName("Language");

  await user.click(screen.getByRole("button", { name: "KZ" }));
  expect(await screen.findByText("АВТОЭКС продакшн-студиясы")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("kk");
  expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("kk");
});
