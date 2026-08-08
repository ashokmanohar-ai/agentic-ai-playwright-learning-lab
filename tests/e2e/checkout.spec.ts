import { test, expect } from '../../src/fixtures/test-fixtures.js';

test('registered learner completes checkout @e2e @advanced @agent-demo', async ({ page, loginPage, shopPage }) => {
  await test.step('Authenticate', async () => {
    await loginPage.goto();
    await loginPage.signIn('learner@example.com', 'Playwright123!');
    await expect(page).toHaveURL(/\/shop$/);
  });

  await test.step('Add product and open cart', async () => {
    await shopPage.addBackpack();
    await shopPage.openCart();
    await expect(page.getByText('Automation Backpack')).toBeVisible();
  });

  await test.step('Complete checkout and verify business outcome', async () => {
    await shopPage.checkout();
    await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
    await expect(page.getByTestId('order-id')).not.toBeEmpty();
  });
});
