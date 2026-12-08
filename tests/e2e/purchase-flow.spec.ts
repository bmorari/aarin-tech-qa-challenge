import { test } from "@playwright/test";
import { ListingPage } from "../pages/listing.page";
import { ProductDetailsPage } from "../pages/product-details.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { ReceiptPage } from "../pages/receipt.page";

test.describe("Jornada de compra", () => {
  test("deve permitir selecionar um produto, alterar a quantidade e acessar o checkout", async ({
    page,
  }) => {
    await test.step("Acessar a página inicial", async () => {
      await page.goto("/");
    });

    await test.step("Selecionar um produto da vitrine", async () => {
      const listingPage = new ListingPage(page);
      await listingPage.selectProduct("Augusta Pullover Jacket");
    });

    await test.step("Adicionar o produto ao carrinho", async () => {
      const productDetailsPage = new ProductDetailsPage(page);
      await productDetailsPage.selectRadioOption("XS");
      await productDetailsPage.selectRadioOption("Blue");
      await productDetailsPage.clickBuyButton();
      await productDetailsPage.clickSeeCartButton();
    });

    await test.step("Acessar a tela de carrinho e manipular as quantidades", async () => {
      const cartPage = new CartPage(page);
      await cartPage.increaseItemQuantity();
      await cartPage.updateCart();
      await cartPage.checkItemSubtotal("114,00");
      await cartPage.clickCompleteOrderButton();
    });

    await test.step("Ir para o checkout e finalizar a compra", async () => {
      const checkoutPage = new CheckoutPage(page);
      await checkoutPage.fillInput("Nome", "John");
      await checkoutPage.fillInput("Sobrenome", "Doe");
      await checkoutPage.fillInput("Nome da empresa (opcional)", "Aarin Tech");
      await checkoutPage.fillInput("Endereço", "123 Main St");
      await checkoutPage.fillInput("Cidade", "Anytown");
      await checkoutPage.fillInput("CEP", "04657-000");
      await checkoutPage.fillInput("Telefone", "+55 11 5455-1234");
      await checkoutPage.fillInput(
        "Endereço de e-mail",
        "john.doe@example.com",
      );
      await checkoutPage.acceptTerms();
      await checkoutPage.placeOrder();
    });

    await test.step("Validar a finalização da compra", async () => {
      const receiptPage = new ReceiptPage(page);
      await receiptPage.validateOrderReceived();
      await receiptPage.validateTotalValue("R$114,00");
    });
  });
});
