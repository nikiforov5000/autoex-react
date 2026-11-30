import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import { afterEach, expect, test, vi } from "vitest";
import { i18n } from "../../config/i18n.config";
import ContactForm from "./ContactForm";

const renderForm = () =>
  render(
    <I18nextProvider i18n={i18n}>
      <ContactForm />
    </I18nextProvider>
  );

const fillForm = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByPlaceholderText("Ваше имя"), "Иван");
  await user.type(screen.getByPlaceholderText("Ваша почта"), "ivan@example.com");
  await user.type(screen.getByPlaceholderText("Ваш телефон"), "+7 747 000 0000");
  await user.type(screen.getByPlaceholderText("Ваше сообщение нам"), "Здравствуйте!");
  return user;
};

const mockFetch = (status: number, text: string) => {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    text: () => Promise.resolve(text),
  } as Response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

afterEach(() => {
  vi.unstubAllGlobals();
});

test("offers a direct email and phone link under the form", () => {
  renderForm();
  expect(screen.getByRole("link", { name: "info@autoex.kz" })).toHaveAttribute(
    "href",
    "mailto:info@autoex.kz"
  );
  expect(screen.getByRole("link", { name: "+7 747 878 7352" })).toHaveAttribute(
    "href",
    "tel:+77478787352"
  );
});

test("sends all four fields including phone and clears the form on success", async () => {
  const fetchMock = mockFetch(200, "success");
  renderForm();
  const user = await fillForm();

  await user.click(screen.getByRole("button", { name: "Отправить" }));

  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  const [url, options] = fetchMock.mock.calls[0];
  expect(url).toBe("/api/sendmail.php");
  const body = options?.body;
  expect(body).toBeInstanceOf(URLSearchParams);
  expect(Object.fromEntries((body as URLSearchParams).entries())).toEqual({
    name: "Иван",
    email: "ivan@example.com",
    phone: "+7 747 000 0000",
    message: "Здравствуйте!",
    website: "",
  });

  expect(await screen.findByText("Сообщение отправлено!")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Ваше имя")).toHaveValue("");
  expect(screen.getByPlaceholderText("Ваш телефон")).toHaveValue("");
});

test("keeps the typed values and shows an error when the server fails", async () => {
  mockFetch(500, "error");
  renderForm();
  const user = await fillForm();

  await user.click(screen.getByRole("button", { name: "Отправить" }));

  expect(await screen.findByText("Ошибка при отправлении.")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Ваше имя")).toHaveValue("Иван");
  expect(screen.getByPlaceholderText("Ваше сообщение нам")).toHaveValue("Здравствуйте!");
});

test("shows the validation message on a 422 response", async () => {
  mockFetch(422, "invalid");
  renderForm();
  const user = await fillForm();

  await user.click(screen.getByRole("button", { name: "Отправить" }));

  expect(
    await screen.findByText("Проверьте правильность заполнения полей.")
  ).toBeInTheDocument();
});

test("marks every field required so the browser blocks empty submits", async () => {
  mockFetch(200, "success");
  const { container } = renderForm();
  const form = container.querySelector("form");
  expect(form).not.toBeNull();

  // jsdom does not run constraint validation on submit, but it does implement
  // checkValidity(), which is what the browser consults before firing submit.
  expect(form!.checkValidity()).toBe(false);
  for (const field of ["name", "email", "phone", "message"]) {
    expect(container.querySelector(`[name="${field}"]`)).toBeRequired();
  }

  await fillForm();
  expect(form!.checkValidity()).toBe(true);
});
