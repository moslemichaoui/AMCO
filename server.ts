import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleAtsAnalysisRequest } from './src/server/api';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '10mb' }));

// 1. Lightweight Health Check endpoint for Google Cloud Run / Kubernetes probes
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    port: PORT,
    environment: process.env.NODE_ENV || 'production',
    mode: process.env.GEMINI_API_KEY ? 'live' : 'mock',
    service: 'ats-match-cv-optimizer',
  });
});

// 2. API endpoint for ATS Analysis with local mock engine fallback
app.post('/api/analyze', async (req, res) => {
  try {
    const result = await handleAtsAnalysisRequest(req.body);
    res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Server /api/analyze error:', error);
    res.status(500).json({ success: false, error: error.message || 'Internal Server Error' });
  }
});

// 3. API endpoint for credit top-up simulation & payment gateway initiation
app.post('/api/credits/topup', async (req, res) => {
  try {
    const { packageId, gateway = 'stripe', credits = 5 } = req.body;
    res.json({
      success: true,
      message: `Paiement initié avec succès via ${gateway} pour le pack ${packageId}`,
      creditsAdded: credits,
      transactionId: 'tx_' + Date.now(),
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Serve static build in production & SPA fallback
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) {
      // If dist/index.html is not built yet in dev context, respond with informative status
      res.status(200).send('ATS Match & CV Optimizer is running. Build assets with npm run build.');
    }
  });
});

// 5. Start Server listening dynamically on Cloud Run's allocated PORT and 0.0.0.0
app.listen(PORT, HOST, () => {
  console.log(`🚀 ATS SaaS Server successfully listening on http://${HOST}:${PORT} [PID: ${process.pid}]`);
  console.log(`🩺 Health check ready at http://${HOST}:${PORT}/api/health`);
  console.log(`⚡ AI Mode: ${process.env.GEMINI_API_KEY ? 'Gemini 3.7 Flash Live' : 'Heuristic Mock Engine'}`);
});

export default app;

