import { expect, Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
    constructor(private readonly page: Page) { }

  private radioByName(radioName: string): Locator {
    return this.page.getByRole('radio', {
      name: radioName,
      exact: true,
    });
  }

  private get addToCartButton(): Locator {
    return this.page.getByRole('button', {
      name: 'Comprar',
    });
  }

  private get seeCartButton(): Locator {
    return this.page.getByRole('link', {
      name: 'Ver carrinho',
    });
  }

  async selectRadioOption(radioName: string) {
    const radioOption = this.radioByName(radioName);
    await radioOption.check();
    await expect(radioOption).toBeChecked();
  }

  async clickBuyButton() {
    await expect(this.addToCartButton).not.toHaveClass(/disabled/);
    await this.addToCartButton.click();
    await expect(this.seeCartButton).toBeVisible({ timeout: 15000 });
  }

  async clickSeeCartButton() {
    await this.seeCartButton.click();
  }
}