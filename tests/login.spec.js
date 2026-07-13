// @ts-check
import { test, expect } from '@playwright/test';

test('login com sucesso', async ({ page }) => {
    await page.goto('https://automationpratice.com.br/')
    await page.getByRole('link', { name: ' Login' }).click()
    await page.locator('#user').fill('teste@teste.com.br')
    await page.locator('#password').fill('123456')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByRole('heading', { name: 'Login realizado' })).toBeVisible()
});
test('login com email inválido', async ({ page }) => {
    await page.goto('https://automationpratice.com.br/')
    await page.getByRole('link', { name: ' Login' }).click()
    await page.locator('#user').fill('teste.teste.com.br')
    await page.locator('#password').fill('123456')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByText('E-mail inválido.')).toBeVisible()
});
test('login com senha inválida', async ({ page }) => {
    await page.goto('https://automationpratice.com.br/')
    await page.getByRole('link', { name: ' Login' }).click()
    await page.locator('#user').fill('teste@teste.com.br')
    await page.locator('#password').fill('1234')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByText('Senha inválida.')).toBeVisible()
});
test('login com email vazio', async ({ page }) => {
    await page.goto('https://automationpratice.com.br/')
    await page.getByRole('link', { name: ' Login' }).click()
    //await page.locator('#user').fill('teste.teste.com.br')
    await page.locator('#password').fill('123456')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByText('E-mail inválido.')).toBeVisible()
});
test('login com senha vazia', async ({ page }) => {
    await page.goto('https://automationpratice.com.br/')
    await page.getByRole('link', { name: ' Login' }).click()
    await page.locator('#user').fill('teste@teste.com.br')
    //await page.locator('#password').fill('1234')
    await page.getByRole('button', { name: 'login' }).click()
    await expect(page.getByText('Senha inválida.')).toBeVisible()
});