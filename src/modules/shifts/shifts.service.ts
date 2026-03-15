import prisma from '../../lib/prisma';
import { CreateShiftInput, ClaimShiftInput } from './shifts.schemas';

export class ShiftsService {
  async createShift(data: CreateShiftInput) {
    return prisma.shift.create({
      data: {
        workplaceId: data.workplaceId,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        status: 'open',
      },
    });
  }

  async getShiftById(id: string) {
    return prisma.shift.findUnique({
      where: { id },
      include: {
        workplace: true,
        claim: {
          include: {
            worker: true,
          },
        },
      },
    });
  }

  async getAllShifts() {
    return prisma.shift.findMany({
      include: {
        workplace: true,
        claim: {
          include: {
            worker: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async claimShift(shiftId: string, data: ClaimShiftInput) {
    // Check if shift exists and is open
    const shift = await prisma.shift.findUnique({
      where: { id: shiftId },
      include: { claim: true },
    });

    if (!shift) {
      throw new Error('Shift not found');
    }

    if (shift.status !== 'open') {
      throw new Error('Shift is not available for claiming');
    }

    if (shift.claim) {
      throw new Error('Shift is already claimed');
    }

    // Check if worker exists
    const worker = await prisma.worker.findUnique({
      where: { id: data.workerId },
    });

    if (!worker) {
      throw new Error('Worker not found');
    }

    // Create claim and update shift status
    const claim = await prisma.claim.create({
      data: {
        shiftId,
        workerId: data.workerId,
      },
      include: {
        shift: true,
        worker: true,
      },
    });

    await prisma.shift.update({
      where: { id: shiftId },
      data: { status: 'claimed' },
    });

    return claim;
  }

  async cancelShift(shiftId: string) {
    // Check if shift exists and is claimed
    const shift = await prisma.shift.findUnique({
      where: { id: shiftId },
      include: { claim: true },
    });

    if (!shift) {
      throw new Error('Shift not found');
    }

    if (!shift.claim) {
      throw new Error('Shift is not claimed');
    }

    // Delete claim and update shift status
    await prisma.claim.delete({
      where: { id: shift.claim.id },
    });

    await prisma.shift.update({
      where: { id: shiftId },
      data: { status: 'open' },
    });

    return { message: 'Shift cancelled successfully' };
  }
}

export const shiftsService = new ShiftsService();

