import { test, expect } from '@playwright/test';
import { captureMessages } from '../utils/websocketHelper';

test('WebSocket realtime message', async ({ page }) => {
  const messages = captureMessages(page);

  await page.goto('https://echo.websocket.org/.ws');
  await pageA.locator('#content').waitFor({ state: 'visible' });
  await page.fill('#content', 'hello');
  await page.click('#send');

  await expect.poll(() => {
    return messages.some(m =>
      JSON.stringify(m).includes('hello')
    );
  }, { timeout: 5000 }).toBeTruthy();
});