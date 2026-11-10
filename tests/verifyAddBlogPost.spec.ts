import { readFileSync } from 'fs';
import { resolve } from 'path';
import { test } from '../fixtures/pages.fixture';

type SamplePost = {
  title: string;
  description: string;
  content: string;
  image: string;
};

const samplePosts = JSON.parse(
  readFileSync(resolve(__dirname, '../test-data/data/samplePosts.json'), 'utf8'),
) as SamplePost[];

samplePosts.forEach((post) => {
  test(`creates and verifies blog post: ${post.title}`, {tag: '@test-1'},async ({
    homePage,
    profileSection,
    addBlogPostPage,
    profilePage,
    postPage,
    page,
  }) => {
    const postWithRandomTitle = {
      ...post,
      title: `${post.title} ${Math.floor(100000 + Math.random() * 900000)}`,
    };

    await page.goto('/');
    await homePage.goToProfileSettings();
    await profileSection.navigateTo('addBlogPost');

    await addBlogPostPage.uploadBlogImages(resolve(__dirname, '../test-data/img', post.image));
    await addBlogPostPage.addPostTitle(postWithRandomTitle.title);
    await addBlogPostPage.addPostSummary(post.description);
    await addBlogPostPage.addPostContent(post.content);
    await addBlogPostPage.clickContinueButton();
    await addBlogPostPage.savePost(true);
    await postPage.verifyPost(postWithRandomTitle);
    await postPage.clickAllPosts();
    await profilePage.verifyBlogPostExist(postWithRandomTitle.title);
  });
});