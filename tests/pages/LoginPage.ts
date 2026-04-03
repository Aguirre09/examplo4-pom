import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Usamos getByTestId para que el test sea indestructible
    this.usernameInput = page.getByRole('textbox', {name:'Username'});
    this.passwordInput = page.getByRole('textbox', {name:'Password'});
    this.loginButton = page.getByRole('button', {name:'Login'});
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async navigate() {
    // Como ya definimos baseURL en la config, solo vamos a la raíz
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async login(user: string, pass: string) {
    
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}