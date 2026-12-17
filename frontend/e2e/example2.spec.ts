import { expect, test } from '@playwright/test';

test('charge les projets et affiche un état vide pour une recherche inexistante', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/DevMarket/);
  await expect(page.getByRole('heading', { name: 'Projets à vendre' })).toBeVisible();

  const search = page.getByPlaceholder('Rechercher un projet…');
  await search.fill('aucun-projet-avec-cette-valeur');
  await page.getByRole('button', { name: 'Rechercher' }).click();

  await expect(page.getByText('Aucun projet trouvé.')).toBeVisible();
});