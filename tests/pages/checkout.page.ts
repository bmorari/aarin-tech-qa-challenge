import { expect, Page, Locator } from '@playwright/test';

export class CheckoutPage {
    constructor(private readonly page: Page) { }

    private inputByName(inputName: string): Locator {
        return this.page.getByRole('textbox', {
            name: inputName,
            exact: true
        });
    }

    private get acceptTermsCheckbox(): Locator {
        return this.page.getByRole('checkbox', { name: 'Li e concordo com o(s) termos' });
    }

    private get placeOrderButton(): Locator {
        return this.page.getByRole('button', { name: 'Finalizar compra', exact: true });
    }

    async fillInput(input: string, value: string) {
        const inputLocator = this.inputByName(input);
        await expect(inputLocator).toBeVisible();
        await inputLocator.fill(value);
        await expect(inputLocator).toHaveValue(value);
    }

    async acceptTerms() {
        await this.acceptTermsCheckbox.dispatchEvent('click');
        await expect(this.acceptTermsCheckbox).toBeChecked();
    }

    async placeOrder() {
        await expect(this.page.locator('.blockUI')).toHaveCount(0);
        await this.placeOrderButton.click();
        await expect(this.page).toHaveURL(/order-received/, { timeout: 15_000 });
    }
}