import { Router, Request, Response } from 'express';
import { workplacesService } from './workplaces.service';
import { createWorkplaceSchema } from './workplaces.schemas';

export const workplacesRouter = Router();

// POST /workplaces - Create a workplace
workplacesRouter.post('/', async (req: Request, res: Response) => {
  try {
    const validatedData = createWorkplaceSchema.parse(req.body);
    const workplace = await workplacesService.createWorkplace(validatedData);
    res.status(201).json(workplace);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /workplaces/:id - Get workplace by ID
workplacesRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const workplace = await workplacesService.getWorkplaceById(req.params.id);
    if (!workplace) {
      return res.status(404).json({ error: 'Workplace not found' });
    }
    res.json(workplace);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /workplaces - List all workplaces
workplacesRouter.get('/', async (req: Request, res: Response) => {
  try {
    const workplaces = await workplacesService.getAllWorkplaces();
    res.json(workplaces);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

