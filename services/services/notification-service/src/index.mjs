import express from 'express';
import { createClient } from 'redis';

const app = express();
const redisClient = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });

await redisClient.connect();

await redisClient.subscribe('PRINTER_EVENTS', (message) => {
  const event = JSON.parse(message); 
  console.log(`[Notification Service Log] Event Received: ${event.eventType}`);

  switch (event.eventType) {
    case 'PRINTER_REGISTERED':
      sendPopupNotification(event.payload.printerId, 'Printer ready for pairing!');
      break;
    case 'PRINTER_DEREGISTERED':
      sendPopupNotification(event.payload.printerId, 'Printer removed from account.');
      break;
    default:
      break;
  }
});

//Testing again please work

function sendPopupNotification(printerId, text) {
  console.log(`📢 POPUP ALERT [Device: ${printerId.toUpperCase()}]: ${text}`);
}

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Notification Service running on port ${PORT}`));
