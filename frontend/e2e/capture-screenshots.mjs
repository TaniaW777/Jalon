import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.resolve(__dirname, '../../docs/captures');
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5174';
const DEMO_EMAIL = process.env.CAPTURE_EMAIL || 'camille.demo@jalon.example';
const DEMO_PASSWORD = process.env.CAPTURE_PASSWORD || 'JalonDemo2026!';

async function waitForStableUI(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });
  await page.waitForTimeout(250);
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 880 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // 1. Écran de connexion
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Se connecter' }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '01-connexion.png'),
      fullPage: false,
    });

    // Connexion avec le compte fictif CaptureSeeder
    await page.getByLabel('Adresse email', { exact: true }).fill(DEMO_EMAIL);
    await page.getByLabel('Mot de passe', { exact: true }).fill(DEMO_PASSWORD);
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await page.getByRole('heading', { name: /Bonjour, Camille/i }).waitFor();
    await page.getByText('NovaTech Labs').first().waitFor();
    await waitForStableUI(page);

    // 2. Tableau de bord
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '02-tableau-de-bord.png'),
      fullPage: false,
    });

    // 3. Liste des candidatures
    await page.getByRole('button', { name: 'Candidatures' }).click();
    await page.getByRole('heading', { name: 'Candidatures' }).waitFor();
    await page.getByRole('row', { name: /Atelier Kora/i }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '03-liste-candidatures.png'),
      fullPage: false,
    });

    // 4. Colonnes (Kanban)
    await page.getByRole('button', { name: 'Colonnes (Kanban)' }).click();
    await page.getByRole('heading', { name: 'Vos Expéditions (Colonnes)' }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '04-kanban.png'),
      fullPage: false,
    });

    // 5. Fiche candidature (Carnet de route)
    await page.getByRole('button', { name: /Ouvrir la fiche NovaTech Labs/i }).click();
    await page.getByRole('dialog', { name: /Carnet de route : NovaTech Labs/i }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '05-fiche-candidature.png'),
      fullPage: false,
    });

    // Fermer la modale avant d'aller dans Paramètres
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });

    // 6. Paramètres
    await page.getByRole('button', { name: 'Paramètres' }).first().click();
    await page.getByRole('heading', { name: 'Paramètres' }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '06-parametres.png'),
      fullPage: false,
    });

    // 7. Vue mobile (390x844 sur le tableau de bord)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Ouvrir le menu de navigation' }).click();
    await page.getByRole('button', { name: 'Tableau de bord' }).click();
    await page.getByRole('heading', { name: /Bonjour, Camille/i }).waitFor();
    await waitForStableUI(page);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '07-mobile.png'),
      fullPage: false,
    });

    console.log('7 captures générées avec succès dans', OUTPUT_DIR);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
