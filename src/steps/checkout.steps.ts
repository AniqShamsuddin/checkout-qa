import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { InventoryPage } from '../pages/inventory-page';
import { CheckoutPage } from '../pages/checkout-page';

When('I add {string} to the cart', async function (this: CustomWorld, product: string) {
  await new InventoryPage(this.page).addToCart(product);
});

When('I add these products to the cart:', async function (this: CustomWorld, table: DataTable) {
  const inventory = new InventoryPage(this.page);
  for (const [product] of table.raw()) {
    await inventory.addToCart(product);
  }
});

Then('the cart badge shows {int}', async function (this: CustomWorld, count: number) {
  await expect(new InventoryPage(this.page).cartBadge).toHaveText(String(count));
});

When(
  'I check out as {string} {string} with postal code {string}',
  async function (this: CustomWorld, first: string, last: string, postal: string) {
    await new InventoryPage(this.page).openCart();
    await new CheckoutPage(this.page).enterDetails(first, last, postal);
  },
);

Then(
  'the order summary shows item total {string}, tax {string} and total {string}',
  async function (this: CustomWorld, itemTotal: string, tax: string, total: string) {
    const checkout = new CheckoutPage(this.page);
    await expect(checkout.itemTotal).toHaveText(`Item total: ${itemTotal}`);
    await expect(checkout.tax).toHaveText(`Tax: ${tax}`);
    await expect(checkout.total).toHaveText(`Total: ${total}`);
  },
);

When('I finish the order', async function (this: CustomWorld) {
  await new CheckoutPage(this.page).finish();
});

Then('I see the confirmation {string}', async function (this: CustomWorld, message: string) {
  await expect(new CheckoutPage(this.page).confirmation).toHaveText(message);
});

Then('I see the checkout error {string}', async function (this: CustomWorld, message: string) {
  await expect(new CheckoutPage(this.page).error).toHaveText(message);
});