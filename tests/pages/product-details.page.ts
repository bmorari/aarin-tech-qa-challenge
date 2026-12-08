import { expect, Page, Locator } from "@playwright/test";

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  private optionByValue(value: string): Locator {
    return this.page.locator(`li[role="radio"][data-value="${value}"]`);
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
    const radioOption = this.optionByValue(radioName);

    await expect(radioOption).toBeVisible({ timeout: 15_000 });
    await radioOption.scrollIntoViewIfNeeded();
    await radioOption.click({ force: true });
  }

  async clickBuyButton(): Promise<void> {
    await expect(this.addToCartButton).not.toHaveClass(/disabled/, {
      timeout: 15_000,
    });
    await this.addToCartButton.click();
  }

  async clickSeeCartButton(): Promise<void> {
    await this.seeCartButton.click();
  }
}
