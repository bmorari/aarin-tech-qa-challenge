import { test } from "@playwright/test";
import { ListingPage } from "../pages/listing.page";
import { ProductDetailsPage } from "../pages/product-details.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { ReceiptPage } from "../pages/receipt.page";
import { purchaseData } from "../data/purchase.data";

test.describe("Jornada de compra", () => {
  test("deve permitir selecionar um produto, alterar a quantidade e acessar o checkout", async ({
    page,
  }) => {
    await test.step("Acessar a página inicial", async () => {
      await page.goto("/");
    });

    await test.step("Selecionar um produto da vitrine", async () => {
      const listingPage = new ListingPage(page);
      await listingPage.selectProduct(purchaseData.productName);
    });

    await test.step("Adicionar o produto ao carrinho", async () => {
      const productDetailsPage = new ProductDetailsPage(page);
      await productDetailsPage.selectRadioOption(purchaseData.size);
      await productDetailsPage.selectRadioOption(purchaseData.color);
      await productDetailsPage.clickBuyButton();
      await productDetailsPage.clickSeeCartButton();
    });

    await test.step("Acessar a tela de carrinho e manipular as quantidades", async () => {
      const cartPage = new CartPage(page);
      await cartPage.increaseItemQuantity();
      await cartPage.updateCart();
      await cartPage.checkItemSubtotal(purchaseData.expectedSubtotal);
      await cartPage.clickCompleteOrderButton();
    });

    await test.step("Ir para o checkout e finalizar a compra", async () => {
      const checkoutPage = new CheckoutPage(page);
      await checkoutPage.fillInput("Nome", purchaseData.customer.firstName);
      await checkoutPage.fillInput("Sobrenome", purchaseData.customer.lastName);
      await checkoutPage.fillInput(
        "Nome da empresa (opcional)",
        purchaseData.customer.company,
      );
      await checkoutPage.fillInput("Endereço", purchaseData.customer.address);
      await checkoutPage.fillInput("Cidade", purchaseData.customer.city);
      await checkoutPage.fillInput("CEP", purchaseData.customer.postalCode);
      await checkoutPage.fillInput("Telefone", purchaseData.customer.phone);
      await checkoutPage.fillInput(
        "Endereço de e-mail",
        purchaseData.customer.email,
      );
      await checkoutPage.acceptTerms();
      await checkoutPage.placeOrder();
    });

    await test.step("Validar a finalização da compra", async () => {
      const receiptPage = new ReceiptPage(page);
      await receiptPage.validateOrderReceived();
      await receiptPage.validateTotalValue(purchaseData.expectedTotal);
    });
  });
});
