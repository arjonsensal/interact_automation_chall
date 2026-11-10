import { test as base } from '@playwright/test';
import {
  AddBlogPostPage,
  HomePage,
  LoginPage,
  PostPage,
  ProfilePage,
  ProfileSection,
} from '../pages';

type PageFixtures = {
  addBlogPostPage: AddBlogPostPage;
  homePage: HomePage;
  loginPage: LoginPage;
  postPage: PostPage;
  profilePage: ProfilePage;
  profileSection: ProfileSection;
};

export const test = base.extend<PageFixtures>({
  addBlogPostPage: async ({ page }, use) => {
    await use(new AddBlogPostPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  postPage: async ({ page }, use) => {
    await use(new PostPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  profileSection: async ({ page }, use) => {
    await use(new ProfileSection(page));
  },
});

export { expect } from '@playwright/test';