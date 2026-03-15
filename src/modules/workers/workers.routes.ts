import { Router, Request, Response } from 'express';
import { workersService } from './workers.service';
import { createWorkerSchema } from './workers.schemas';

export const workersRouter = Router();

// POST /workers - Create a worker
workersRouter.post('/', async (req: Request, res: Response) => {
  try {
    const validatedData = createWorkerSchema.parse(req.body);
    const worker = await workersService.createWorker(validatedData);
    res.status(201).json(worker);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /workers/:id - Get worker by ID
workersRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const worker = await workersService.getWorkerById(req.params.id);
    if (!worker) {
      return res.status(404).json({ error: 'Worker not found' });
    }
    res.json(worker);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /workers - List all workers
workersRouter.get('/', async (req: Request, res: Response) => {
  try {
    const workers = await workersService.getAllWorkers();
    res.json(workers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /workers/claims - Get worker claims
workersRouter.get('/claims', async (req: Request, res: Response) => {
  try {
    const workerId = req.query.workerId as string;
    if (!workerId) {
      return res.status(400).json({ error: 'workerId query parameter is required' });
    }
    const claims = await workersService.getWorkerClaims(workerId);
    res.json(claims);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

