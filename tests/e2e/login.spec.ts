import { test, expect } from '@playwright/test';

test('Deve fazer login e acessar o dashboard', async ({ page }) => {
 await page.goto('/');
 
 // Preencher formulário de login
 await page.fill('input[name="email"]', 'admin@teste.com');
 await page.fill('input[name="password"]', 'senha123');
 await page.click('button[type="submit"]');
 
 // Aguardar redirecionamento para o dashboard
 await expect(page).toHaveURL(/.*\/app/);
 
 // Verificar elementos principais do dashboard
 await expect(page.locator('text=Dashboard')).toBeVisible();
});
