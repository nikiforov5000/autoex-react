import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import CopyButton from "./CopyButton";

const renderButton = (value: string) =>
  render(
    <I18nextProvider i18n={i18n}>
      <CopyButton value={value} />
    </I18nextProvider>
  );

test("copies the value and confirms it", async () => {
  // userEvent.setup() installs a working clipboard stub on navigator.
  const user = userEvent.setup();
  renderButton("info@autoex.kz");

  const button = screen.getByRole("button", { name: "Скопировать: info@autoex.kz" });
  expect(screen.getByRole("status")).toBeEmptyDOMElement();

  await user.click(button);

  expect(await navigator.clipboard.readText()).toBe("info@autoex.kz");
  expect(screen.getByRole("status")).toHaveTextContent("Скопировано");
  expect(button).toHaveClass("copied");
});

test("stays quiet when the clipboard refuses", async () => {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: () => Promise.reject(new Error("denied")) },
  });
  renderButton("+7 747 878 7352");

  fireEvent.click(screen.getByRole("button"));
  await act(async () => {});

  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  expect(screen.getByRole("button")).not.toHaveClass("copied");
});
