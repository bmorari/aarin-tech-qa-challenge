import { expect, Page, Locator } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  private get increaseQuantityButton(): Locator {
    return this.page.getByRole("button", { name: "+", exact: true });
  }

  private get quantityInput(): Locator {
    return this.page.locator('input[type="number"][title="Qty"]');
  }

  private get itemSubtotal(): Locator {
    return this.page.locator("td.product-subtotal");
  }

  private get updateTotalButton(): Locator {
    return this.page.getByRole("button", { name: "Update Cart", exact: true });
  }

  private get completeOrderButton(): Locator {
    return this.page.getByRole("link", { name: " Concluir compra" });
  }

  async increaseItemQuantity(): Promise<void> {
    await expect(this.quantityInput).toHaveValue("1");

    await this.page.waitForLoadState("networkidle");
    await this.increaseQuantityButton.click();
    await expect(this.quantityInput).toHaveValue("2");
  }

  async updateCart(): Promise<void> {
    await expect(this.updateTotalButton).not.toHaveClass(/disabled/);
    await this.updateTotalButton.click();
  }

  async checkItemSubtotal(expectedSubtotal: string): Promise<void> {
    await expect(this.itemSubtotal).toContainText(expectedSubtotal, {
      timeout: 5_000,
    });
  }

  async clickCompleteOrderButton(): Promise<void> {
    await this.completeOrderButton.click();
  }
}
