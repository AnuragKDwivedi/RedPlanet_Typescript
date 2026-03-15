import { z } from 'zod';

export const createShiftSchema = z.object({
  workplaceId: z.string().uuid('Invalid workplace ID'),
  startTime: z.string().datetime('Invalid start time format'),
  endTime: z.string().datetime('Invalid end time format'),
});

export const claimShiftSchema = z.object({
  workerId: z.string().uuid('Invalid worker ID'),
});

export type CreateShiftInput = z.infer<typeof createShiftSchema>;
export type ClaimShiftInput = z.infer<typeof claimShiftSchema>;

