import { z } from 'zod';

export const createWorkerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  isActive: z.boolean().optional().default(true),
});

export type CreateWorkerInput = z.infer<typeof createWorkerSchema>;

