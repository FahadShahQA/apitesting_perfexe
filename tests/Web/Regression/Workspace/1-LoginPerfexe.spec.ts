import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../../POM/Web/Login';
import { testData } from '../../../../Utility/DataLoader';


test('test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await expect(page.getByRole('combobox', { name: 'Country Pakistan' })).toBeVisible();

  await loginPage.selectCountry();
   await loginPage.enterMobileNumber(testData.validUsers[1].mobilenumber.toString());
 // await loginPage.enterMobileNumber(users.validUsers[0].mobilenumber.toString());
  //await loginPage.enterPassword(users.validUsers[0].password);
  await loginPage.enterPassword(testData.validUsers[1].password);
  await loginPage.signIn();
  // await page.goto('https://hic.stemexe.com/pages/news');
  await expect(page.getByRole('link', { name: 'Feed' })).toBeVisible();
 await page.getByRole('link', { name: 'Feed' }).click();
  await expect(page.getByRole('link', { name: 'Projects' })).toBeVisible();
  await page.getByRole('link', { name: 'Projects' }).click();
  await expect(page.getByRole('img', { name: 'unHealthy-project-icon' })).toBeVisible();
  await page.getByRole('link', { name: 'Projects' }).click();
});