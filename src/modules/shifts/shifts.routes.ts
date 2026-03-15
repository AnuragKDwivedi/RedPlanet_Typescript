import { Router, Request, Response } from 'express';
import { shiftsService } from './shifts.service';
import { createShiftSchema, claimShiftSchema } from './shifts.schemas';

export const shiftsRouter = Router();

// POST /shifts - Create a shift
shiftsRouter.post('/', async (req: Request, res: Response) => {
  try {
    const validatedData = createShiftSchema.parse(req.body);
    const shift = await shiftsService.createShift(validatedData);
    res.status(201).json(shift);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /shifts/:id - Get shift by ID
shiftsRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const shift = await shiftsService.getShiftById(req.params.id);
    if (!shift) {
      return res.status(404).json({ error: 'Shift not found' });
    }
    res.json(shift);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /shifts - List all shifts
shiftsRouter.get('/', async (req: Request, res: Response) => {
  try {
    const shifts = await shiftsService.getAllShifts();
    res.json(shifts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /shifts/:id/claim - Claim a shift
shiftsRouter.post('/:id/claim', async (req: Request, res: Response) => {
  try {
    const validatedData = claimShiftSchema.parse(req.body);
    const claim = await shiftsService.claimShift(req.params.id, validatedData);
    res.status(200).json(claim);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /shifts/:id/cancel - Cancel a claimed shift
shiftsRouter.post('/:id/cancel', async (req: Request, res: Response) => {
  try {
    const result = await shiftsService.cancelShift(req.params.id);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

