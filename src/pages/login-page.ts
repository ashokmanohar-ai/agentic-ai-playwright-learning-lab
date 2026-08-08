import { expect, type Page } from '@playwright/test';
import definitions from '../../config/locators.json' with { type: 'json' };
import { BasePage } from '../core/base-page.js';
import type { LocatorDefinition } from '../core/locator-manager.js';

export class LoginPage extends BasePage {
  constructor(page: Page) { super(page, definitions as Record<string, LocatorDefinition>); }

  async goto(): Promise<void> { await this.open('/login'); }

  async signIn(email: string, password: string): Promise<void> {
    await this.locators.get('login.email').fill(email);
    await this.locators.get('login.password').fill(password);
    await this.locators.get('login.submit').click();
  }

  async expectInvalidCredentials(): Promise<void> {
    await expect(this.page.getByRole('alert')).toHaveText('Invalid credentials');
  }
}
