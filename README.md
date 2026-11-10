# Playwright Framework using Typescript

### This repository provides a comprehensive and flexible framework for automating a "Blog Post Creation & Verification" workflow using Playwright and Typescript. Built using the Page Object Model (POM) pattern and Playwright's integrated test runner, this solution features cross-browser support, environment-based configuration, and assertions at every major step.

## 📌 Project Description
The test simulates an end-to-end user journey on the Interact web application:
*   Log in using valid user credentials
*   Navigate through the profile menu to access the blog creation form
*   Create a blog post with a dynamic title, content, and image upload
*   Configure publishing and featured post settings (`Publish = Yes`, `Make Feature Post = Yes`)
*   Navigate to **All Posts** and validate that the newly created post, its content, and uploaded image are displayed accurately

## 🛠️ Framework and Dependencies
*   `playwright` / `@playwright/test`
*   `dotenv`

## 📦 Clone and Install Packages
```bash
git clone https://github.com/arjonsensal/interact_automation_chall.git
```
```bash
cd interact_automation_chall
```
```bash
npm install
```
Install Playwright browsers:
```bash
npx playwright install
```

## 🔐 Environment Configuration
Create a `.env` file in the root directory to store sensitive data and environment variables (refer to `.env.example` if provided):
```env
BASE_URL=https://jamesroberts-trial.interactgo.com/
APP_USERNAME=qa-test-4
APP_PASSWORD=qt4
```

## ⚙️ Running
Run tests on the default browser (Chromium):
```bash
npm run test
```
Run tests on specific browsers:
```bash
npm run test-chromium
```
```bash
npm run test-firefox
```
```bash
npm run test-webkit
```
Run tests across all configured browsers:
```bash
npm run test-all-browsers
```

## 📝 Assumptions & Limitations
*   **Test Data Isolation:** Each test execution appends a unique timestamp or identifier to the blog post title to prevent naming collisions and ensure accurate verification in the **All Posts** feed.
*   **Shared Environment:** Because the test runs against a shared trial instance (`jamesroberts-trial.interactgo.com`), feed ordering and post visibility may be affected if multiple users create or feature posts concurrently.
*   **Sample Media:** A static sample image stored locally within the repository (e.g., `test-data/sample-image.jpg`) is used for file upload validation.
*   **Cleanup:** Unless an API endpoint or UI delete flow is explicitly triggered in an `afterEach` hook, created blog posts persist in the trial environment.

## 🚀 Extending the Framework
To scale this framework, the following enhancements can be implemented:
*   **Authentication State Reuse (`storageState`):** Save authenticated session cookies/tokens in a global setup script so subsequent tests bypass the UI login step, significantly reducing execution time.
*   **API Integration for Setup & Teardown:** Leverage Playwright's `APIRequestContext` to seed prerequisite test data or delete created blog posts after test completion to keep the environment clean.
*   **Data-Driven Testing & Factories:** Integrate external JSON/CSV datasets to dynamically generate varied test payloads (e.g., edge-case text lengths, different image formats).

## 🙋‍♂️ Author

[Jose Arjon Sensal](https://www.linkedin.com/in/arjon-sensal-3b9507168)