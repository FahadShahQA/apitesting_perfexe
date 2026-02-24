import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly countryDropdown: Locator;
  readonly countryOption: Locator;
  readonly mobileInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countryDropdown = page.locator('#mat-select-value-1');
    this.countryOption = page.locator('#mat-option-155'); // Adjust if dynamic
    this.mobileInput = page.getByRole('textbox', { name: 'Mobile Number' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async goto() {
    await this.page.goto('https://hic.stemexe.com/auth/login');
  }

  async selectCountry() {
    await this.countryDropdown.click();
    await expect(this.page.getByRole('listbox', { name: 'Country' })).toBeVisible();
    await this.countryOption.getByText('Pakistan').click();
  }

  async enterMobileNumber(mobile: string) {
    await this.mobileInput.click();
    await this.mobileInput.fill(mobile);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async signIn() {
    await this.signInButton.click();
  }
}