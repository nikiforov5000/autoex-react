import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import Brands from "./Brands";

const renderBrands = (items?: Parameters<typeof Brands>[0]["items"]) =>
  render(
    <I18nextProvider i18n={i18n}>
      <Brands items={items} />
    </I18nextProvider>
  );

test("renders a wordmark for brands without a logo and an image for those with one", () => {
  renderBrands([
    { id: "a", name: "Alpha" },
    { id: "b", name: "Beta", logo: "/images/brands/beta.svg" },
  ]);

  expect(screen.getByRole("region", { name: "Бренды, с которыми мы работали" })).toBeInTheDocument();
  // One visible copy plus one aria-hidden clone used for the mobile marquee.
  expect(screen.getAllByText("Alpha")).toHaveLength(2);
  const logo = screen.getByRole("img", { name: "Beta" });
  expect(logo).toHaveAttribute("src", "/images/brands/beta.svg");
});

test("renders nothing when the list is empty", () => {
  const { container } = renderBrands([]);
  expect(container).toBeEmptyDOMElement();
});
