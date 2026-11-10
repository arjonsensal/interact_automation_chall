import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

/**
 * Represents the Add Blog Post page.
 * @extends AddBlogPostPage
 */
export class AddBlogPostPage {
  private readonly page: Page;
  private readonly imageFileInput: Locator;
  private readonly postTitleTxtField: Locator;
  private readonly postSummaryTxtField: Locator;
  private readonly postContentTxtField: Locator;
  private readonly continueBtn: Locator;
  private readonly continueHeading: Locator;
  private readonly publishSwitch: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.imageFileInput = page.locator('#blog-post-uploader-button input[type="file"]');
    this.postTitleTxtField = page.getByRole('textbox', { name: 'Post title' });
    this.postSummaryTxtField = page.getByRole('textbox', { name: 'Post Summary' });
    this.postContentTxtField = page.locator('#blogPostBodyContent');
    this.continueBtn = page.getByRole('link', { name: 'Continue' });
    this.continueHeading = page.locator('div.is-center-text h4');
    this.publishSwitch = page.locator('ul.form-slider-options label.switch');
    this.saveButton = this.page.locator('a.button.is-inverted').filter({ hasText: 'Save' });
  }
  
  /**
   * Uploads one or more image files (png, jpg, jpeg, gif) to the blog post uploader.
   * @param filePaths Single file path or an array of file paths
   * @returns Promise<void>
   */
  async uploadBlogImages(filePaths: string | string[]): Promise<void> {
    await this.imageFileInput.setInputFiles(filePaths);
  }

  /**
   * adds a title to the post title field
   * @param title The title to be entered in the post title field
   * @returns Promise<void>
   */
  async addPostTitle(title: string): Promise<void> {
    await this.postTitleTxtField.click();
    const postTitleWrapper: boolean = await this.postTitleTxtField.locator('..').evaluate((el) =>
      el.classList.contains('is-active')
    );
    if (!postTitleWrapper) {
      throw new Error('Post title field is not editable.');
    }
    await this.postTitleTxtField.pressSequentially(title);
  }
  
  /**
   * adds a summary to the post summary field
   * @param summary 
   * @returns Promise<void>
   */
  async addPostSummary(summary: string): Promise<void> {
    await this.postSummaryTxtField.click();
    const postSummaryWrapper: boolean = await this.postSummaryTxtField.locator('..').evaluate((el) =>
      el.classList.contains('is-active')
    );
    if (!postSummaryWrapper) {
      throw new Error('Post summary field is not editable.');
    }
    await this.postSummaryTxtField.pressSequentially(summary);
  }

  /**
   * adds content to the post content field
   * @param content 
   * @returns Promise<void>
   */
  async addPostContent(content: string): Promise<void> {
    await this.postContentTxtField.click();
    // await this.page.waitForTimeout(500); // Wait for the content field to be ready
    // const postContentWrapper: boolean = await this.postContentTxtField.evaluate((el) => {
    //   console.log(el);
    //   console.log('Post content field class list:', el.classList);
    //   return el.classList.contains('cke_focus');
    // }
    // );
    // if (!postContentWrapper) {
    //   throw new Error('Post content field is not editable.');
    // }
    await expect(this.postContentTxtField).toHaveClass(/\bcke_focus\b/);
    await this.page.keyboard.type(content, { delay: 20 });
  }

  /**
   * Clicks the continue button
   */
  async clickContinueButton(): Promise<void> {
    await this.continueBtn.click();
  }

  async savePost(publish: boolean): Promise<void> {
    if (publish) {
      const isChecked = await this.publishSwitch.locator('input').isChecked();
      if (!isChecked) {
        await this.publishSwitch.click();
      }
    }
    await this.saveButton.click();
  }

}