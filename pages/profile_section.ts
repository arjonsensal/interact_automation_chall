import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

export type ProfileMenuItem =
  | 'myProfile'
  | 'editProfile'
  | 'addBlogPost'
  | 'myTopics'
  | 'manageSecurity'
  | 'orgChart'
  | 'ideas'
  | 'employeeIdeas';

/**
 * Represents the Profile Section.
 * @extends ProfileSection
 */
export class ProfileSection {
  private readonly page: Page;
  private readonly profileMenuList: Locator;
  private readonly profileOptionLink: Locator;
  private readonly itemSelectors: Record<ProfileMenuItem, string> = {
    myProfile: 'a[href^="/person/"]:not([href*="organogram"])',
    editProfile: 'a[href*="AddEdit.aspx"]',
    addBlogPost: 'a[href^="/blog/post/create"]',
    myTopics: 'a[href="#topicsSelect"]',
    manageSecurity: 'a[href="/ChangePassword"]',
    orgChart: 'a[href^="/person/organogram"]',
    ideas: 'a[href="/ideas"]',
    employeeIdeas: 'a[href="/home/105"]',
  };

  constructor(page: Page) {
    this.page = page;
    this.profileMenuList = page.locator('ul[aria-labelledby="profile-filter-heading"]');
    this.profileOptionLink = page.getByRole('link', { name: 'Profile Options' });
  }
  
  /**
   * Navigates to a specific item in the profile menu.
   * @param item project section name
   */
  async navigateTo(item: ProfileMenuItem): Promise<void> {
    // Open the profile dropdown if it isn't already expanded
    if (!await this.page.locator('aside#profile-panel.ui-filter-is-active').isVisible()) {
      await this.profileOptionLink.click();
    }

    const link = this.profileMenuList.locator(this.itemSelectors[item]);
    await link.click();
  }
}