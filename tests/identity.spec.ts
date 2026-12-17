import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const contactLinks = {
  "Email nahubrugnoni@gmail.com": "mailto:nahubrugnoni@gmail.com",
  "LinkedIn linkedin.com/in/nahuelbrugnoni": "https://www.linkedin.com/in/nahuelbrugnoni/",
  "GitHub github.com/brugnoni": "https://github.com/brugnoni",
};

async function expectIdentity(page: Page) {
  await expect(page).toHaveTitle("Nahuel Brugnoni, QA Engineer");
  await expect(page.getByRole("heading", { level: 1, name: "Nahuel Brugnoni" })).toBeVisible();
  await expect(page.getByText("QA Engineer")).toBeVisible();
  for (const [name, address] of Object.entries(contactLinks)) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveAttribute("href", address);
  }
}

for (const { locale, language, contact } of [
  { locale: "es-AR", language: "es", contact: "Contacto" },
  { locale: "en-GB", language: "en", contact: "Contact" },
  { locale: "fr-FR", language: "en", contact: "Contact" },
]) {
  test.describe(`with a browser in ${locale}`, () => {
    test.use({ locale });

    test(`the page opens in ${language} and shows who the person is`, async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await expect(page.getByRole("heading", { name: contact, exact: true })).toBeVisible();
      await expectIdentity(page);
    });

    test("the accessibility scan finds nothing", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  });
}

test("the first language the page speaks wins over an earlier one it does not", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "languages", { get: () => ["fr-FR", "es-ES", "en-US"] });
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test.describe("changing the language", () => {
  test.use({ locale: "es-ES" });

  test("works with the keyboard and is remembered", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "English" });
    await expect(button).toHaveAttribute("lang", "en");
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Contact", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Español" })).toBeFocused();

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { name: "Contact", exact: true })).toBeVisible();
  });

  test("works when the browser does not let the page store anything", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("blocked", "SecurityError");
        },
      });
    });
    await page.goto("/");
    await page.getByRole("button", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Contact", exact: true })).toBeVisible();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the page still shows who the person is", async ({ page }) => {
    await page.goto("/");
    await expectIdentity(page);
    await expect(page.getByRole("button")).toHaveCount(0);
  });
});

test("the page asks not to be listed and talks to no other server", async ({ page, baseURL }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  expect(requests.filter((url) => !url.startsWith(`${baseURL}/`))).toEqual([]);
});

test("nothing moves when the page comes alive", async ({ browser, page, viewport }) => {
  const still = await browser.newPage({ javaScriptEnabled: false, viewport, locale: "en-US" });
  await still.goto("/");
  await page.goto("/");
  await expect(page.getByRole("button")).toBeVisible();
  const place = (where: Page) => where.getByRole("link", { name: /Email/ }).boundingBox();
  expect(await place(page)).toEqual(await place(still));
  await still.close();
});

test("nothing is cut at the sides", async ({ page }) => {
  await page.goto("/");
  await expectIdentity(page);
  const hidden = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(hidden).toBe(0);
});
