import { test, expect } from '@playwright/test';

test('App laedt', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/MyApp|Angular|App/i);
  await expect(page.locator('app-root')).toHaveCount(1);
});

test('Student List Link falls vorhanden', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: /student\s*list/i });
  if (await link.count()) {
    await link.first().click();
    await expect(page).toHaveURL(/student-list/i);
  }
});

test('Student Form ausfuellen falls vorhanden', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', {
    name: /student\s*form|add\s*student|new\s*student/i,
  });
  if (await link.count()) {
    await link.first().click();
    const name = page.locator(
      'input[name="name"], input[formcontrolname="name"], input[placeholder*="name" i]'
    );
    const email = page.locator(
      'input[name="email"], input[formcontrolname="email"], input[placeholder*="email" i]'
    );
    if (await name.count()) await name.first().fill('Ada Lovelace');
    if (await email.count()) await email.first().fill('ada@example.com');
    const submit = page.getByRole('button', {
      name: /save|submit|create|add/i,
    });
    if (await submit.count()) {
      await Promise.all([
        page.waitForLoadState('networkidle'),
        submit.first().click(),
      ]);
    }
  }
});
