import express from 'express';
import { createClient } from 'redis';

const app = express();
app.use(express.json());

const redisClient = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });

app.delete('/api/v1/printers/:printerId', async (req, res) => {
  const { printerId } = req.params;

  try {
    await redisClient.publish('PRINTER_EVENTS', JSON.stringify({
      eventType: 'PRINTER_DEREGISTERED',
      payload: { printerId, deregisteredAt: new Date().toISOString() }
    }));

    return res.status(200).json({
      message: `Printer ${printerId} successfully deregistered.`
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to deregister', details: error.message });
  }
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(`De-registration Service running on port ${PORT}`));