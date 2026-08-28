//@ts-check

import { test, expect } from 'playwright/test';
import path from 'path';

test('load map', async ({ page }) => {
  await page.goto('https://escher.github.io/#/app?tool=Viewer');
  const mapButton = page.getByText("Map", {exact: true});
  await mapButton.click();
  const loadMapButton = page.getByText('Load map JSON (Ctrl+O)');
  await loadMapButton.click();
  const fileInput = loadMapButton.locator('input[type="file"]');
  await fileInput.setInputFiles(
    path.join(__dirname, 'fixtures', 'qa_escher_map.json')
  );
  const reactions_locator = page.locator('#reactions');
  await expect(reactions_locator).not.toBeEmpty();
  const fdpCLabel = page.getByText('fdp_c');
  await expect(fdpCLabel).toBeVisible();
});