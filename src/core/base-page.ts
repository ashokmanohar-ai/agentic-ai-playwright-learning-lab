import { expect, type Page } from '@playwright/test';
import type { LocatorDefinition } from './locator-manager.js';
import { LocatorManager } from './locator-manager.js';

export abstract class BasePage {
  protected readonly locators: LocatorManager;

  constructor(protected readonly page: Page, definitions: Record<string, LocatorDefinition>) {
    this.locators = new LocatorManager(page, definitions);
  }

  async open(path: string): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectHeading(name: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name })).toBeVisible();
  }
}
