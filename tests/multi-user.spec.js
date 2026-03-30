import { test, expect } from '@playwright/test';

test('Multi-user realtime chat', async ({ browser }) => {
  const userA = await browser.newContext();
  const userB = await browser.newContext();

  const pageA = await userA.newPage();
  const pageB = await userB.newPage();

  let messagesB = [];

  pageB.on('websocket', ws => {
    ws.on('framereceived', frame => {
      messagesB.push(frame.payload.toString());
    });
  });

  await pageA.goto('https://echo.websocket.org/.ws');
  await pageB.goto('https://echo.websocket.org/.ws');
  await pageA.locator('#content').waitFor({ state: 'visible' });


  await pageA.fill('#content', 'hello-from-A');
  await pageA.click('#send');


  await expect(
    pageA.locator('.recv').filter({ hasText: 'hello-from-A' })
  ).not.toHaveCount(0);

});