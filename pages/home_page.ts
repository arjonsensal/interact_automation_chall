import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

/**
 * Represents the home page.
 * @extends HomePage
 */
export class HomePage {
  page: Page;
  profileSettingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileSettingButton = page.locator('#profile-alerts');
  }
  
  /**
   * navigates to the profile settings page by clicking on the profile settings button
   * @returns Promise<void>
   */
  async goToProfileSettings(): Promise<void> {
    await this.profileSettingButton.click();
  }
}