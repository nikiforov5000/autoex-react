import { expect, test } from "vitest";
import { render } from "./entry-server";

test("renders the page to static markup in the requested language", async () => {
  const kk = await render("kk");
  expect(kk.title).toMatch(/Алматыдағы видеопродакшн/);
  expect(kk.html).toContain("Шоурилді көру");
  expect(kk.html).toContain('<h1 class="text-white">Autoex</h1>');
  expect(kk.html).toContain("Алматы, Қазақстан");

  const ru = await render("ru");
  expect(ru.html).toContain("Смотреть шоурил");
  expect(ru.html).toContain("Производство 2D и 3D графики");
});
