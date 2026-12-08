import { expect, Page, Locator } from '@playwright/test';

export class ReceiptPage {
    constructor(private readonly page: Page) { }

    private get orderReceivedTitle(): Locator {
        return this.page.getByRole('heading', { name: 'Pedido recebido' });
    }

    private get thankYouMessage(): Locator {
        return this.page.getByText('Obrigado. Seu pedido foi recebido.');
    }

    private get totalValue(): Locator {
        return this.page.locator('td.woocommerce-table__product-total');
    }

    async validateOrderReceived() {
        await expect(this.orderReceivedTitle).toBeVisible({ timeout: 15_000 } );
        await expect(this.thankYouMessage).toBeVisible({ timeout: 15_000 });
    }

    async validateTotalValue(expectedValue: string) {
        await expect(this.totalValue).toContainText(expectedValue);
    }
}