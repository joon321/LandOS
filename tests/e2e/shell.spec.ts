import { expect, test } from '@playwright/test';

test('shows the LandOS dashboard shell', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: 'Today' })).toBeVisible();
  await expect(page.getByRole('navigation')).toContainText('Review queue');
});
