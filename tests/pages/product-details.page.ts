import { expect, Page, Locator } from "@playwright/test";

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  private radioByName(radioName: string): Locator {
    return this.page.getByRole("radio", {
      name: radioName,
      exact: true,
    });
  }

  private get addToCartButton(): Locator {
    return this.page.getByRole("button", {
      name: "Comprar",
    });
  }

  private get seeCartButton(): Locator {
    return this.page.getByRole("link", {
      name: "Ver carrinho",
    });
  }

  async selectRadioOption(radioName: string): Promise<void> {
    const radioOption = this.radioByName(radioName);

    await expect(radioOption).toBeVisible({ timeout: 15_000 });
    await radioOption.scrollIntoViewIfNeeded();
    await radioOption.click({ force: true });

    await expect(this.addToCartButton).toBeEnabled({
      timeout: 15_000,
    });
  }

  async clickBuyButton(): Promise<void> {
    await expect(this.addToCartButton).not.toHaveClass(/disabled/);
    await this.addToCartButton.click();
    await expect(this.seeCartButton).toBeVisible({ timeout: 15_000 });
  }

  async clickSeeCartButton(): Promise<void> {
    await this.seeCartButton.click();
  }
}
