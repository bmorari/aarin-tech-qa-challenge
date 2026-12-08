import { expect, Page, Locator } from "@playwright/test";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  private inputByName(inputName: string): Locator {
    return this.page.getByRole("textbox", {
      name: inputName,
      exact: true,
    });
  }

  private get acceptTermsCheckbox(): Locator {
    return this.page.getByRole("checkbox", {
      name: "Li e concordo com o(s) termos",
    });
  }

  private get placeOrderButton(): Locator {
    return this.page.getByRole("button", {
      name: "Finalizar compra",
      exact: true,
    });
  }

  async fillInput(input: string, value: string): Promise<void> {
    const inputLocator = this.inputByName(input);
    await expect(inputLocator).toBeVisible();
    await inputLocator.fill(value);
    await expect(inputLocator).toHaveValue(value);
  }

  async acceptTerms(): Promise<void> {
    await this.acceptTermsCheckbox.dispatchEvent("click");
    await expect(this.acceptTermsCheckbox).toBeChecked();
  }

  async placeOrder(): Promise<void> {
    await expect(this.page.locator(".blockUI.blockOverlay").first()).toBeHidden(
      { timeout: 15_000 },
    );

    await expect(this.page.locator(".blockUI.blockOverlay").last()).toBeHidden({
      timeout: 15_000,
    });

    await expect(this.placeOrderButton).toBeEnabled();

    await this.placeOrderButton.click();

    await expect(this.page.getByText(/pedido recebido/i)).toBeVisible({
      timeout: 15_000,
    });
  }
}
