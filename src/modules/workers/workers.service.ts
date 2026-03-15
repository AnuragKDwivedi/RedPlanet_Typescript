import prisma from '../../lib/prisma';
import { CreateWorkerInput } from './workers.schemas';

export class WorkersService {
  async createWorker(data: CreateWorkerInput) {
    return prisma.worker.create({
      data,
    });
  }

  async getWorkerById(id: string) {
    return prisma.worker.findUnique({
      where: { id },
    });
  }

  async getAllWorkers() {
    return prisma.worker.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getWorkerClaims(workerId: string) {
    return prisma.claim.findMany({
      where: { workerId },
      include: {
        shift: {
          include: {
            workplace: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}

export const workersService = new WorkersService();

