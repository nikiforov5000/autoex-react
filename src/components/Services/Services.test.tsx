import { fireEvent, render, screen, within } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { expect, test } from "vitest";
import { i18n } from "../../config/i18n.config";
import Services from "./Services";

const renderServices = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <Services />
    </I18nextProvider>
  );

const selectedTab = () =>
  within(document.querySelector(".item-list") as HTMLElement).getByRole("button", {
    pressed: true,
  });

const swipe = (el: Element, fromX: number, toX: number, y = 100) => {
  fireEvent.touchStart(el, { touches: [{ clientX: fromX, clientY: y }] });
  fireEvent.touchEnd(el, { changedTouches: [{ clientX: toX, clientY: y }] });
};

test("swiping the description left and right changes the service", () => {
  renderServices();
  const area = document.querySelector(".service-details-swipe") as HTMLElement;
  const first = selectedTab().textContent;

  swipe(area, 300, 100);
  const second = selectedTab().textContent;
  expect(second).not.toBe(first);
  expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent(second ?? "");

  swipe(area, 100, 300);
  expect(selectedTab().textContent).toBe(first);

  // The first service has no previous one; short or mostly vertical moves are ignored.
  swipe(area, 100, 300);
  swipe(area, 200, 180);
  fireEvent.touchStart(area, { touches: [{ clientX: 200, clientY: 50 }] });
  fireEvent.touchEnd(area, { changedTouches: [{ clientX: 120, clientY: 250 }] });
  expect(selectedTab().textContent).toBe(first);
});

test("the more arrow is absent when the tab row does not overflow", () => {
  renderServices();
  expect(
    screen.queryByRole("button", { name: "Показать ещё услуги" })
  ).not.toBeInTheDocument();
});
