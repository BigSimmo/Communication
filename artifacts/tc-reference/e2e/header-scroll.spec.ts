import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const CARD = "/card/TC028";
// Rounding and the header's hairline, not visible movement.
const TOLERANCE = 4;

/**
 * Scroll up then down with the card's bar stuck, reading every frame how far
 * that bar is from the bottom of the header. Returns the widest gap or
 * overlap each way, in pixels.
 */
async function worstGap(page: Page) {
  return page.evaluate(async () => {
    const header = document.querySelector<HTMLElement>(
      '[data-testid="app-header"]',
    )!;
    const bar = document.querySelector<HTMLElement>(
      '[data-testid="card-tabs-bar"]',
    )!;
    const frame = () =>
      new Promise((resolve) => requestAnimationFrame(resolve));
    const move = async (from: number, to: number) => {
      let worst = 0;
      const step = Math.sign(to - from) * 12;
      let y = from;
      let arrived = 0;
      // Keep reading until the 260ms slide has finished after the last step.
      while (!arrived || performance.now() - arrived < 450) {
        if (y !== to) {
          y = Math.abs(to - y) <= 12 ? to : y + step;
          window.scrollTo({ top: y, behavior: "instant" });
          if (y === to) arrived = performance.now();
        }
        await frame();
        const gap =
          bar.getBoundingClientRect().top -
          header.getBoundingClientRect().bottom;
        worst = Math.max(worst, Math.abs(gap));
      }
      return { worst: Math.round(worst), hidden: header.dataset.hidden };
    };
    const room = document.documentElement.scrollHeight - window.innerHeight;
    const deep = Math.min(900, room);
    await move(0, deep);
    const up = await move(deep, deep - 200);
    const down = await move(deep - 200, deep);
    return { up, down };
  });
}

async function openCard(page: Page) {
  await page.goto(CARD);
  await expect(page.getByTestId("card-tabs-bar")).toBeVisible();
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
}

for (const width of [393, 320]) {
  test(`the card's bar moves with the sliding header at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 660 });
    await openCard(page);
    const moving = await worstGap(page);

    // The same measurement with the bar's slide switched off must see the
    // jump, or a pass above would prove nothing. The header slides slowly and
    // evenly here: its real slide covers most of the way in the first frames,
    // so a slow machine could read only the tail and miss the jump.
    await page.evaluate(() => {
      const animate = Element.prototype.animate;
      const slow = { duration: 600, easing: "linear" };
      Element.prototype.animate = function (keyframes, options) {
        const still = this.matches(".sticky-under-header");
        return still
          ? animate.call(this, [], options)
          : animate.call(this, keyframes, slow);
      };
    });
    const jumping = await worstGap(page);
    console.log(
      `header gap at ${width}px`,
      JSON.stringify({ moving, jumping }),
    );

    expect(moving.up.hidden).toBe("false");
    expect(moving.down.hidden).toBe("true");
    expect(moving.up.worst).toBeLessThanOrEqual(TOLERANCE);
    expect(moving.down.worst).toBeLessThanOrEqual(TOLERANCE);
    expect(jumping.up.worst).toBeGreaterThan(30);
    expect(jumping.down.worst).toBeGreaterThan(30);
  });
}

test("with reduced motion the header and the card's bar snap together", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCard(page);
  const { up, down } = await worstGap(page);
  expect(up.worst).toBeLessThanOrEqual(TOLERANCE);
  expect(down.worst).toBeLessThanOrEqual(TOLERANCE);
});

test("keyboard focus brings the hidden header back above the card's bar", async ({
  page,
}) => {
  await openCard(page);
  await worstGap(page);
  const header = page.getByTestId("app-header");
  await expect(header).toHaveAttribute("data-hidden", "true");
  await page.getByTestId("button-back").focus();
  await expect(header).toHaveAttribute("data-hidden", "false");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const box = (id: string) =>
          document
            .querySelector(`[data-testid="${id}"]`)!
            .getBoundingClientRect();
        return Math.abs(
          Math.round(box("card-tabs-bar").top - box("app-header").bottom),
        );
      }),
    )
    .toBeLessThanOrEqual(1);
});

test("the Library's controls hide without moving the list", async ({
  page,
}) => {
  await page.goto("/");
  const panel = page.getByTestId("library-header-details");
  await expect(panel).toBeVisible();
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
  const height = () =>
    panel.evaluate((el) => Math.round(el.getBoundingClientRect().height));
  const open = await height();

  await page.evaluate(() => window.scrollTo({ top: 300 }));
  await expect(panel).toBeHidden();
  // Past the end of every transition on the panel
  await page.waitForTimeout(400);
  expect(await height()).toBe(open);

  await page.evaluate(() => window.scrollTo({ top: 200 }));
  await expect(panel).toBeVisible();
});
