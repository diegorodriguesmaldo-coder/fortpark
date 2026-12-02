import { test, expect } from '@playwright/test';

test('Deve processar saída e pagamento via Pix', async ({ page }) => {
 await page.goto('/app');
 
 // Simular clique em veículo ocupado
 await page.click('.parking-spot.occupied');
 
 await page.click('text=Registrar Saída');
 
 // Verificar dialog de Pix
 await expect(page.locator('text=Pagamento via Pix')).toBeVisible();
 
 // Confirmar pagamento
 await page.click('button:has-text("Confirmar Pagamento")');
 
 // Verificar sucesso
 await expect(page.locator('text=Pagamento confirmado')).toBeVisible();
});
