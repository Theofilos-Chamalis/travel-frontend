import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const holdSeat = async (page: Page, trip: RegExp) => {
  await page.goto('/');
  await page.getByRole('link', { name: trip }).last().click();
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: /^Hold 1 seat/ }).click();
  await expect(page).toHaveURL('/cart');
};

test('holds two seats and confirms them', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Machu Picchu/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Peru');

  await page.getByRole('button', { name: 'One seat more' }).click();
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: 'Hold 2 seats for €4,898' }).click();

  await expect(page).toHaveURL('/cart');
  await expect(page.getByText(/Held for 1[45]:\d\d/)).toBeVisible();
  await page.getByRole('button', { name: 'Confirm booking' }).click();

  await expect(
    page.getByRole('heading', { name: "You're going" }),
  ).toBeVisible();
  await expect(page.getByText('Machu Picchu, 2 seats')).toBeVisible();
});

test('keeps the cart after a reload, until a trip is removed', async ({
  page,
}) => {
  await holdSeat(page, /Dubai/);
  await page.reload();
  await page.getByRole('button', { name: /^Remove Emirates/ }).click();

  await expect(
    page.getByRole('heading', { name: 'Your cart is empty' }),
  ).toBeVisible();
});

test('says so when a hold has ended', async ({ page }) => {
  await page.clock.install();
  await holdSeat(page, /Meteora/);
  await page.clock.fastForward('16:00');

  await expect(page.getByText(/The hold has ended/)).toBeVisible();
});

test('shows why a booking was refused', async ({ page }) => {
  await page.route('/api/bookings', (route) =>
    route.fulfill({ status: 409, json: { message: 'Only 1 seats left' } }),
  );
  await page.goto('/trips/iceland-northern-lights');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: /^Hold 1 seat/ }).click();

  await expect(page.getByRole('alert')).toHaveText('Only 1 seats left');
});

test('puts the best trips for a mood first', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Nightlife' }).click();

  await expect(page.getByRole('listitem').first()).toContainText('Emirates');
});

test('answers with 404 for a trip that does not exist', async ({ page }) => {
  expect((await page.goto('/trips/atlantis'))?.status()).toBe(404);
  await page.getByRole('button', { name: 'See all trips' }).click();
  await expect(page).toHaveURL('/');
});

test('sends old trip links to the home page', async ({ page }) => {
  await page.goto('/travels/jordan-360');
  await expect(page).toHaveURL('/');
});

test('refuses a booking without a valid email', async ({ request }) => {
  const response = await request.post('/api/bookings', {
    data: { destinationId: crypto.randomUUID(), email: 'ada', seats: 1 },
  });

  expect(response.status()).toBe(400);
});

for (const path of ['/', '/trips/japan-kyoto-and-tokyo', '/cart', '/credits']) {
  test(`${path} is accessible`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
