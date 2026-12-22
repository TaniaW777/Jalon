import process from 'node:process';
import { test, expect } from '@playwright/test';

const DEMO_EMAIL = process.env.CAPTURE_EMAIL || 'camille.demo@jalon.example';
const DEMO_PASSWORD = process.env.CAPTURE_PASSWORD || 'JalonDemo2026!';

test.describe('Jalon E2E (authentification, CRUD, autosave et expiration 401)', () => {
  test('connexion, création, changement de statut, autosave des notes, persistance et suppression', async ({
    page,
  }) => {
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload();

    await page.getByLabel('Adresse email', { exact: true }).fill(DEMO_EMAIL);
    await page.getByLabel('Mot de passe', { exact: true }).fill(DEMO_PASSWORD);
    await page.getByRole('button', { name: 'Se connecter' }).click();

    await expect(page.getByRole('heading', { name: /Bonjour, Camille/i })).toBeVisible();

    // Création d'une candidature
    await page.getByRole('button', { name: /Nouvelle expédition/i }).click();
    const formDialog = page.getByRole('dialog', { name: 'Nouvelle candidature' });
    await expect(formDialog).toBeVisible();

    await formDialog.getByLabel('Entreprise *').fill('Playwright Corp');
    await formDialog.getByLabel('Poste *').fill('Ingénieur QA & Full Stack');
    await formDialog.getByRole('button', { name: 'Alternance' }).click();
    await formDialog.getByRole('button', { name: 'Enregistrer' }).click();
    await expect(formDialog).toBeHidden();

    // Ouverture de la fiche, changement de statut et sauvegarde auto des notes
    await page.getByRole('button', { name: 'Candidatures' }).click();
    await page.getByRole('row', { name: /Playwright Corp/i }).click();

    const detailDialog = page.getByRole('dialog', { name: /Carnet de route : Playwright Corp/i });
    await expect(detailDialog).toBeVisible();
    await detailDialog.getByRole('button', { name: 'Entretien' }).click();

    const notesInput = detailDialog.getByLabel('Notes');
    await notesInput.fill('Note vérifiée par Playwright');
    await notesInput.blur();
    await expect(detailDialog.getByText('Enregistré')).toBeVisible();

    // Persistance après rechargement
    await page.reload();
    await page.getByRole('button', { name: 'Candidatures' }).click();
    await page.getByRole('row', { name: /Playwright Corp/i }).click();
    await expect(detailDialog.getByLabel('Notes')).toHaveValue('Note vérifiée par Playwright');

    // Suppression en deux étapes
    await detailDialog.getByRole('button', { name: 'Supprimer' }).click();
    await detailDialog.getByRole('button', { name: 'Confirmer la suppression' }).click();
    await expect(detailDialog).toBeHidden();
    await expect(page.getByText('Playwright Corp')).toHaveCount(0);
  });

  test('un jeton invalide/expiré (401) renvoie sur AuthPage avec un message clair', async ({
    page,
  }) => {
    await page.goto('/');
    await page.evaluate(() => {
      window.localStorage.setItem('jalon_auth_token', '999|jalon_expired_invalid_token');
    });
    await page.reload();

    await expect(
      page.getByText('Votre session a expiré. Veuillez vous reconnecter.')
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Se connecter' })).toBeVisible();
  });
});
