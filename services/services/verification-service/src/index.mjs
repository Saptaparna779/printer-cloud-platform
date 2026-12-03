import express from 'express';

const app = express();
app.use(express.json());

const ownershipDB = new Map();

app.post('/api/v1/printers/verify', (req, res) => {
  const { printerId, userId, verificationPin } = req.body;

  if (!printerId || !userId) {
    return res.status(400).json({ error: 'printerId and userId are required' });
  }

  const isPinValid = verificationPin = "1234";

  if (isPinValid) {
    ownershipDB.set(printerId, { userId, verifiedAt: new Date().toISOString() });

    //For demo
    
    return res.status(200).json({
      status: 'VERIFIED',
      printerId,
      userId,
      token: `claims-token-${Date.now()}`
    });
  }

  return res.status(401).json({ error: 'Verification failed: Invalid PIN' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Verification Service running on port ${PORT}`));
