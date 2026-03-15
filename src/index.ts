import express from 'express';
import { workersRouter } from './modules/workers/workers.routes';
import { workplacesRouter } from './modules/workplaces/workplaces.routes';
import { shiftsRouter } from './modules/shifts/shifts.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/workers', workersRouter);
app.use('/workplaces', workplacesRouter);
app.use('/shifts', shiftsRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(` Red Planet Staffing API running on port ${PORT}`);
});

export default app;

