import { expect, Page, Locator } from '@playwright/test';

export class CartPage {
    constructor(private readonly page: Page) { }

    private get increaseQuantityButton(): Locator {
        return this.page.getByRole('button', { name: '+', exact: true });
    }

    private get itemSubtotal(): Locator {
        return this.page.locator('td.product-subtotal');
    }

    private get updateTotalButton(): Locator {
        return this.page.getByRole('button', { name: 'Update Cart', exact: true });
    }

    private get completeOrderButton(): Locator {
        return this.page.getByRole('link', { name: ' Concluir compra' });
    }

    async increaseItemQuantity() {
        await this.page.waitForLoadState('networkidle');
        await this.increaseQuantityButton.click();
    }

    async updateCart() {
        await expect(this.updateTotalButton).not.toHaveClass(/disabled/);
        await this.updateTotalButton.click();
    }

    async checkItemSubtotal(expectedSubtotal: string) {
        await expect(this.itemSubtotal).toContainText(expectedSubtotal, { timeout: 5000 });
    }

    async clickCompleteOrderButton() {
        await this.completeOrderButton.click();
    }
}