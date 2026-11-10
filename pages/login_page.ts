import { expect } from "@playwright/test";
import { Page, Locator } from 'playwright';

/**
 * Represents the login page.
 * @extends LoginPage
 */
export class LoginPage {
  page: Page;
  userNameTextField: Locator;
  passwordTextField: Locator;
  loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameTextField = page.getByLabel('Username');
    this.passwordTextField = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
  }
  
  /**
   * login method that takes in a username and password and logs in the user
   * @param username 
   * @param password 
   * @returns Promise<void>
   */
  async login(username: string, password: string): Promise<void> {
    await this.userNameTextField.fill(username);
    await this.passwordTextField.fill(password);
    await this.loginButton.click();
  }

  /**
   * verifyLoginSuccess method that verifies if the user is logged in successfully by checking the URL
   * @returns Promise<void>
   */
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/home/);
  }
}