import { test, expect } from '@playwright/test';

test('Deve registrar entrada de veículo', async ({ page }) => {
 // Assumindo que já está logado ou mockando auth
 await page.goto('/app');
 
 await page.click('text=Entrada');
 
 // Preencher dados do veículo
 await page.fill('input[name="plate"]', 'ABC1234');
 await page.fill('input[name="model"]', 'Fiat Uno');
 
 await page.click('button:has-text("Confirmar Entrada")');
 
 // Verificar sucesso
 await expect(page.locator('text=Veículo registrado')).toBeVisible();
});
