import { expect, Page, Locator } from "@playwright/test";

export class ListingPage {
  constructor(private readonly page: Page) {}

  private productByName(productName: string): Locator {
    return this.page.getByRole("heading", {
      name: productName,
      exact: true,
    });
  }

  async selectProduct(productName: string): Promise<void> {
    const product = this.productByName(productName);
    await expect(product).toBeVisible();
    await product.click();
  }
}
