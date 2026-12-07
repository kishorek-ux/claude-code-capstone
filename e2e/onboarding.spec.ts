import { expect, test } from '@playwright/test';

test('keyboard users can sign in and choose a required sample location', async ({
  page,
}) => {
  await page.goto('/');

  const signInButton = page.getByRole('button', { name: 'Sign in' });
  for (let tab = 0; tab < 5; tab += 1) {
    await page.keyboard.press('Tab');
  }
  await expect(signInButton).toBeFocused();
  await page.keyboard.press('Enter');

  const signInHeading = page.getByRole('heading', { name: 'Sign in to MealMap' });
  await expect(signInHeading).toBeFocused();
  const usernameInput = page.getByLabel('Username');
  await page.keyboard.press('Tab');
  await expect(usernameInput).toBeFocused();
  await page.keyboard.type('  Keyboard Demo  ');
  const passwordInput = page.getByLabel('Password');
  await page.keyboard.press('Tab');
  await expect(passwordInput).toBeFocused();
  await page.keyboard.type('demo123');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Back' })).toBeFocused();
  await page.keyboard.press('Tab');
  const submitButton = page.getByRole('button', { name: 'Sign in' });
  await expect(submitButton).toBeFocused();
  await page.keyboard.press('Enter');

  const locationHeading = page.getByRole('heading', {
    name: 'Where would you like to browse?',
  });
  await expect(locationHeading).toBeFocused();
  const locations = page.getByRole('radio');
  await expect(locations).toHaveCount(10);
  expect(
    await locations.evaluateAll((items) =>
      items.map((item) => (item as HTMLInputElement).value),
    ),
  ).toEqual([
    'Chennai',
    'Bengaluru',
    'Hyderabad',
    'Kochi',
    'Thiruvananthapuram',
    'Coimbatore',
    'Madurai',
    'Mysuru',
    'Visakhapatnam',
    'Vijayawada',
  ]);
  const continueWithLocation = page.getByRole('button', {
    name: 'Continue with this location',
  });
  await expect(continueWithLocation).toBeDisabled();

  const chennai = page.getByRole('radio', { name: 'Chennai (TN)' });
  await page.keyboard.press('Tab');
  await expect(chennai).toBeFocused();
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Back' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(continueWithLocation).toBeFocused();
  await expect(continueWithLocation).toBeEnabled();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('heading', { name: 'Restaurants and menus' })).toBeVisible();
  await expect(page.getByText('Keyboard Demo')).toBeVisible();
  await expect(page.getByText('Your location: Chennai')).toBeVisible();
  expect(
    await page.evaluate(() => {
      const envelope = sessionStorage.getItem('mealmap:session:profile');
      return envelope ? JSON.parse(envelope).data : null;
    }),
  ).toEqual({ displayName: 'Keyboard Demo', selectedCity: 'Chennai' });

  const storedProfile = await page.evaluate(() =>
    sessionStorage.getItem('mealmap:session:profile'),
  );
  expect(storedProfile).not.toContain('demo123');
  await expect(page.locator('input[type="password"]')).toHaveCount(0);

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Restaurants and menus' })).toBeVisible();
  await expect(page.getByText('Keyboard Demo')).toBeVisible();
});

test('a fresh browser session starts at the welcome step with a sign-in button', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Welcome to MealMap' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue as demo' })).toHaveCount(0);
  await expect(page.getByText(/lost when it ends/i)).toBeVisible();
});
