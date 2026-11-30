import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import Carousel from "./Carousel";

const renderCarousel = (images: string[]) =>
  render(
    <I18nextProvider i18n={i18n}>
      <Carousel images={images} title="Тест" />
    </I18nextProvider>
  );

test("hides every control when there is only one image", () => {
  renderCarousel(["/a.webp"]);

  expect(screen.getByRole("img")).toBeInTheDocument();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
});

test("shows arrows and one indicator per image when there are several", async () => {
  const user = userEvent.setup();
  renderCarousel(["/a.webp", "/b.webp", "/c.webp"]);

  expect(screen.getAllByRole("tab")).toHaveLength(3);
  const next = screen.getByRole("button", { name: "Следующее изображение" });
  const prev = screen.getByRole("button", { name: "Предыдущее изображение" });
  expect(screen.getAllByRole("tab")[0]).toHaveAttribute("aria-selected", "true");

  await user.click(next);
  expect(screen.getAllByRole("tab")[1]).toHaveAttribute("aria-selected", "true");

  await user.click(prev);
  await user.click(prev);
  // wraps around from the first image to the last
  expect(screen.getAllByRole("tab")[2]).toHaveAttribute("aria-selected", "true");
});
