import { z } from 'zod';

export const createWorkplaceSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  isActive: z.boolean().optional().default(true),
});

export type CreateWorkplaceInput = z.infer<typeof createWorkplaceSchema>;

