import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { createClient } from 'redis';

const app = express();
app.use(express.json());

const redisClient = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });

const printerDB = new Map();

app.post('/api/v1/printers/register', async (req, res) => {
  try {
    const { model, firmwareVersion, macAddress } = req.body;

    if (!macAddress) {
      return res.status(400).json({ error: 'MAC address is required' });
    }

    const printerId = `PRN-${uuidv4().substring(0, 8).toUpperCase()}`;

    const newPrinter = {
      printerId,
      model,
      firmwareVersion,
      macAddress,
      status: 'REGISTERED',
      registeredAt: new Date().toISOString(),
    };

    printerDB.set(printerId, newPrinter);

    redisClient.publish('PRINTER_EVENTS', JSON.stringify({
      eventType: 'PRINTER_REGISTERED',
      payload: printerDetails
    }));

    return res.status(201).json({
      message: 'Printer successfully registered',
      printer: newPrinter,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});
//that will not be affecting the code
// this is my second attempt
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Registration Service running on port ${PORT}`));
