# Playwright Framework using Typescript

### This repository provides a comprehensive and flexible framework for automating a "Blog Post Creation & Verification" workflow using Playwright and Typescript. Built using the Page Object Model (POM) pattern and Playwright's integrated test runner, this solution features cross-browser support, environment-based configuration, and assertions at every major step.

## 📌 Project Description
The test simulates an end-to-end user journey on the Interact web application:
*   Log in using valid user credentials
*   Navigate through the profile menu to access the blog creation form
*   Create a blog post with a dynamic title, content, and image upload
*   Configure publishing and featured post settings (`Publish = Yes`)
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
Create a `.env` file in the root directory to store sensitive data and environment variables (refer to `.env.example`):
```env
BASE_URL=https://jamesroberts-trial.interactgo.com/
QA_USERNAME=<your-username>
QA_PASSWORD=<your-password>
```

## ⚙️ Running
Run tests on the default browser (Chromium):
```bash
npm run test
```
Run tests across all configured browsers:
```bash
npm run test-all-browsers
```

## 📝 Assumptions & Limitations
*   **Test Data Isolation:** Each test execution appends a unique identifier to the blog post title to prevent naming collisions and ensure accurate verification in the **All Posts** feed.
*   **Sample Media:** A static sample image stored locally within the repository (e.g., `test-data/img/image1.jpg`) is used for file upload validation.

## 🚀 Extending the Framework
To scale this framework, the following enhancements can be implemented:
*   **Data-Driven Testing & Factories:** Integrate external JSON/CSV datasets to dynamically generate varied test payloads (e.g., edge-case text lengths, different image formats).
*   **Cleanup:** Unless an API endpoint or UI delete flow is explicitly triggered in an `afterEach` hook, created blog posts persist in the trial environment.

## 📝 Feedback
*   **Locators:** Locators field have different css formatting(ex. post title, content) causing to have multiple steps to add/fill a text. 
*   **Feature:** Instruction mentions a feature option, but don't see it in the save dialog

## 🙋‍♂️ Author
[Jose Arjon Sensal](https://www.linkedin.com/in/arjon-sensal-3b9507168)