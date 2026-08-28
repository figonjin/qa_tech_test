const { test } = require('@playwright/test');
 
test('load map', async ({ page }) => {
  await page.goto('https://escher.github.io/#/app?tool=Viewer');
  await page.waitForTimeout(5000);
  await page.click('div.menu-button:nth-child(2)');
  await page.click('text=Load Map');
  const fileInput = await page.$('input[type="file"]');
  await fileInput.setInputFiles('qa_escher_map.json');
  await page.waitForTimeout(3000);
  console.log('Map loaded');
});