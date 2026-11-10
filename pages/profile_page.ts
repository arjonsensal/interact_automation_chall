import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

/**
 * Represents the Profile Page.
 * @extends ProfilePage
 */
export class ProfilePage {
  private readonly page: Page;
  private readonly blogList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.blogList = page.locator('#person-blog-results');
  }

  /**
  * Verifies that a blog post exists in the profile page.
   * @param title
   * @returns Promise<void>
   */
  async verifyBlogPostExist(title: string): Promise<void> {
    const blogPost = this.blogList.locator('> li').filter({
      has: this.page.locator('header').getByText(title, { exact: true }),
    }).first();

    await expect(blogPost).toBeVisible();
    await expect(blogPost.locator('header')).toHaveText(title);
    await expect(blogPost.locator(`img[alt="${title}"]`).first()).toBeVisible();
  }

}