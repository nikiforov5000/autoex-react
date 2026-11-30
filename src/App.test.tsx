import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the main sections of the landing page", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1, name: "Autoex" })).toBeInTheDocument();
  expect(within(screen.getByRole("banner")).getByRole("link", { name: "info@autoex.kz" })).toHaveAttribute(
    "href",
    "mailto:info@autoex.kz"
  );
  // Six service tabs, the first one selected by default.
  const serviceList = document.querySelector(".item-list");
  expect(serviceList).not.toBeNull();
  const serviceButtons = within(serviceList as HTMLElement).getAllByRole("button");
  expect(serviceButtons).toHaveLength(6);
  const selected = within(serviceList as HTMLElement).getAllByRole("button", { pressed: true });
  expect(selected).toHaveLength(1);
  expect(selected[0]).toHaveTextContent("Производство 2D и 3D графики");
  expect(screen.getByRole("button", { name: "Отправить" })).toBeInTheDocument();

  const cta = screen.getByRole("link", { name: "Обсудить проект" });
  expect(cta).toHaveAttribute("href", "#contact");
  expect(document.getElementById("contact")).toContainElement(
    screen.getByPlaceholderText("Ваше имя")
  );
});
