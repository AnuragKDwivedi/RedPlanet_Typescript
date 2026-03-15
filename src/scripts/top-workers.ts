import axios from 'axios';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

interface Worker {
  id: number;
  name: string;
  status: number; // 0 = active, 1 = suspended, 2 = closed
}

interface Shift {
  id: number;
  jobType: string;
  workplaceId: number;
  workerId: number | null;
  createdAt: string;
  startAt: string;
  endAt: string;
  cancelledAt: string | null;
}

async function getTopWorkers() {
  try {
    // Fetch all workers
    const workersResponse = await axios.get(`${API_BASE_URL}/workers`);
    // Access nested data property: response.data.data
    const workers: Worker[] = (workersResponse.data as any).data || [];

    // Fetch all shifts
    const shiftsResponse = await axios.get(`${API_BASE_URL}/shifts`);
    // Access nested data property: response.data.data
    const shifts: Shift[] = (shiftsResponse.data as any).data || [];

    // Filter for active workers only (status 0 = active)
    const activeWorkers = workers.filter((w: Worker) => w.status === 0);

    // Count completed shifts per worker
    const workerShiftCounts = new Map<number, { name: string; shifts: number }>();

    // Initialize counts for active workers
    activeWorkers.forEach((worker: Worker) => {
      workerShiftCounts.set(worker.id, {
        name: worker.name,
        shifts: 0,
      });
    });

    // Count completed shifts for each worker
    // A shift is completed if it has a workerId, is not cancelled, and endAt is in the past
    const now = new Date();
    shifts.forEach((shift: Shift) => {
      if (
        shift.workerId !== null &&
        shift.cancelledAt === null &&
        new Date(shift.endAt) < now
      ) {
        if (workerShiftCounts.has(shift.workerId)) {
          const current = workerShiftCounts.get(shift.workerId)!;
          current.shifts += 1;
        }
      }
    });

    // Convert to array and sort by shift count (descending)
    const sortedWorkers = Array.from(workerShiftCounts.values())
      .sort((a, b) => b.shifts - a.shifts)
      .slice(0, 3); // Get top 3

    // Output as JSON
    console.log(JSON.stringify(sortedWorkers, null, 2));
  } catch (error: any) {
    console.error('Error fetching top workers:', error.message);
    process.exit(1);
  }
}

getTopWorkers();

