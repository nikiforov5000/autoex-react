import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import Banner from "./Banner";

test("the play button expands the banner and the second click collapses it", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <I18nextProvider i18n={i18n}>
      <Banner />
    </I18nextProvider>
  );
  const section = container.querySelector(".section-banner") as HTMLElement;

  const play = screen.getByRole("button", { name: "Смотреть шоурил" });
  expect(play).toHaveAttribute("aria-expanded", "false");
  expect(section).not.toHaveClass("expanded");

  await user.click(play);
  expect(section).toHaveClass("expanded");
  expect(screen.getByRole("button", { name: "Свернуть" })).toHaveAttribute(
    "aria-expanded",
    "true"
  );

  await user.click(screen.getByRole("button", { name: "Свернуть" }));
  expect(section).not.toHaveClass("expanded");
  expect(screen.getByRole("button", { name: "Смотреть шоурил" })).toBeInTheDocument();
});
