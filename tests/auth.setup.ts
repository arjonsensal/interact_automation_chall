import { mkdir } from 'fs/promises';
import { dirname, resolve } from 'path';
import { test } from '../fixtures/pages.fixture';

const username = process.env.QA_USERNAME;
const password = process.env.QA_PASSWORD;
const safeUsername = username?.replace(/[^a-zA-Z0-9._-]/g, '_') ?? 'user';
const authFile = resolve(__dirname, `../playwright/.auth/${safeUsername}.json`);

test('authenticate', async ({ page, loginPage }) => {
  if (!username || !password) {
    throw new Error('Set QA_USERNAME and QA_PASSWORD in .env to run the tests.');
  }

  await page.goto('/');
  await loginPage.login(username, password);
  await loginPage.verifyLoginSuccess();

  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
