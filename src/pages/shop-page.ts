import { expect, type Page } from '@playwright/test';
import definitions from '../../config/locators.json' with { type: 'json' };
import { BasePage } from '../core/base-page.js';
import type { LocatorDefinition } from '../core/locator-manager.js';

export class ShopPage extends BasePage {
  constructor(page: Page) { super(page, definitions as Record<string, LocatorDefinition>); }

  async addBackpack(): Promise<void> {
    await this.locators.get('shop.addBackpack').click();
    await expect(this.page.getByRole('status')).toHaveText('Added to cart');
  }

  async openCart(): Promise<void> { await this.locators.get('shop.cart').click(); }
  async checkout(): Promise<void> { await this.locators.get('cart.checkout').click(); }
}
