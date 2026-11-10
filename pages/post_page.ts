import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

/**
 * Represents the Single Post Page.
 * @extends PostPage
 */
export class PostPage {
  private readonly page: Page;
  private readonly allPostsButton: Locator;
  private readonly postTitleField: Locator;
  private readonly postDescriptionField: Locator;
  private readonly postContentField: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allPostsButton = page.getByRole('button', { name: 'All Posts' });
    this.postTitleField = page.locator('header div.content-container h1');
    this.postDescriptionField = page.locator('header div.content-container p');
    this.postContentField = page.locator('div.g2 section p');
  }
  
  /**
   * Go to All Posts page
   */
  async clickAllPosts(): Promise<void> {
    await this.allPostsButton.click();
  }

  /**
   * Verifies the content of the post.
   * @param Obj Object containing the expected title, description, and content.
   */
  async verifyPost({ title, description, content }: { title: string; description: string; content: string }): Promise<void> {
    await expect(this.postTitleField).toHaveText(title);
    await expect(this.postDescriptionField).toHaveText(description);
    await expect(this.postContentField).toHaveText(content);
  }
}