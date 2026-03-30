import { test, expect } from '@playwright/test';
import { captureMessages } from '../utils/websocketHelper';

test('Echo WebSocket', async ({ page }) => {
  const messages = captureMessages(page);

  await page.goto('https://echo.websocket.org/.ws');
  await pageA.locator('#content').waitFor({ state: 'visible' });
  await page.fill('#content', 'echo-test');
  await page.click('#send');

  await expect.poll(() => {
    return messages.find(m =>
      JSON.stringify(m).includes('echo-test')
    );
  }).toBeTruthy();
});