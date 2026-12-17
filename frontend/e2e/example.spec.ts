import { expect, test } from '@playwright/test';

test('affiche la page de connexion et refuse des identifiants invalides', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/DevMarket/);
  await page.getByRole('link', { name: 'Connexion', exact: true }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Connexion' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Email' }).fill('invalide@example.com');
  await page.getByLabel('Mot de passe').fill('MotDePasse1!');
  await page.getByRole('button', { name: 'Se connecter' }).click();

  await expect(page.getByText(/email ou mot de passe incorrect/i)).toBeVisible();
});

