import prisma from '../../lib/prisma';
import { CreateWorkplaceInput } from './workplaces.schemas';

export class WorkplacesService {
  async createWorkplace(data: CreateWorkplaceInput) {
    return prisma.workplace.create({
      data,
    });
  }

  async getWorkplaceById(id: string) {
    return prisma.workplace.findUnique({
      where: { id },
    });
  }

  async getAllWorkplaces() {
    return prisma.workplace.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}

export const workplacesService = new WorkplacesService();

