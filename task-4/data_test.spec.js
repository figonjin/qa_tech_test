//@ts-check

import { test, expect } from 'playwright/test';
import path from 'path';

test('load data', async ({ page }) => {
  await page.goto('https://escher.github.io/#/app?tool=Viewer');
  const dataButton = page.getByText("Data", {exact: true});
  const clearReactionDataButton = page.getByText("Clear reaction data");
  await dataButton.click();
  const loadReactionDataButton = page.getByText('Load reaction data');
  await loadReactionDataButton.click();
  const fileInput = loadReactionDataButton.locator('input[type="file"]');
  await fileInput.setInputFiles(
    path.join(__dirname, 'fixtures', 'qa_escher_data.json')
  );
  await dataButton.click();
  await expect(clearReactionDataButton).toHaveAttribute('tabindex', '0');
  await clearReactionDataButton.click();
  await dataButton.click();
  await expect(clearReactionDataButton).toHaveAttribute('tabindex', '-1');
});