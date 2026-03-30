export function captureMessages(page) {
  const messages = [];

  page.on('websocket', ws => {
    ws.on('framereceived', frame => {
      try {
        const data = JSON.parse(frame.payload);
        messages.push(data);
      } catch {
        messages.push(frame.payload.toString());
      }
    });
  });

  return messages;
}
