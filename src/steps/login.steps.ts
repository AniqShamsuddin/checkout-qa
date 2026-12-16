import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import {CustomWorld} from '../support/world';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';

Given('I am on the login page', async function(this: CustomWorld){
    await new LoginPage(this.page).open();
});

Given ('I am signed in as {string}', async function (this: CustomWorld, username: string){
    const login = new LoginPage(this.page);
    await login.open();
    await login.signIn(username, process.env.SAUCE_PASSWORD ?? 'secret_sauce');
    await expect(new InventoryPage(this.page).title).toHaveText('Products');
});

When ('I sign in as {string} with password {string}', async function (this:CustomWorld, username: string, password: string){
    await new LoginPage(this.page).signIn(username, password);
});

Then ('I see the products page', async function (this: CustomWorld){
    await expect(new InventoryPage(this.page).title).toHaveText('Products');
});

Then ('I see the login error {string}', async function (this: CustomWorld, message: string){
    await expect(new LoginPage(this.page).error).toHaveText(message);
});