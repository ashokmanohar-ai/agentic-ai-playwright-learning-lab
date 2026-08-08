import { test, expect } from '../../src/fixtures/test-fixtures.js';

test.describe('Login UI @ui @beginner', () => {
  test('valid credentials open the product catalogue', async ({ page, loginPage }) => {
    await test.step('Open the sign-in page', async () => loginPage.goto());
    await test.step('Sign in with the local training account', async () => loginPage.signIn('learner@example.com', 'Playwright123!'));
    await test.step('Verify the catalogue', async () => {
      await expect(page).toHaveURL(/\/shop$/);
      await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
    });
  });

  test('invalid credentials show a clear error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.signIn('learner@example.com', 'wrong-password');
    await loginPage.expectInvalidCredentials();
  });
});
