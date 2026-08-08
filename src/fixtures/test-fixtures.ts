import { test as base } from '@playwright/test';
import { TodoClient } from '../api/todo-client.js';
import { LoginPage } from '../pages/login-page.js';
import { ShopPage } from '../pages/shop-page.js';

interface Fixtures {
  loginPage: LoginPage;
  shopPage: ShopPage;
  todoClient: TodoClient;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  shopPage: async ({ page }, use) => { await use(new ShopPage(page)); },
  todoClient: async ({ request }, use) => { await use(new TodoClient(request)); },
});

export { expect } from '@playwright/test';
