import axios from 'axios';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

interface Worker {
  id: string;
  name: string;
  isActive: boolean;
}

interface Claim {
  id: string;
  workerId: string;
  shiftId: string;
  shift: {
    id: string;
    status: string;
  };
}

interface Shift {
  id: string;
  status: string;
  claim?: Claim;
}

async function getTopWorkers() {
  try {
    // Fetch all workers
    const workersResponse = await axios.get<Worker[]>(`${API_BASE_URL}/workers`);
    const workersData = workersResponse.data;
    
    // Ensure we have an array
    const workers = Array.isArray(workersData) ? workersData : [];

    // Fetch all shifts
    const shiftsResponse = await axios.get<Shift[]>(`${API_BASE_URL}/shifts`);
    const shiftsData = shiftsResponse.data;
    
    // Ensure we have an array
    const shifts = Array.isArray(shiftsData) ? shiftsData : [];

    // Filter for active workers only
    const activeWorkers = workers.filter((w: Worker) => w.isActive);

    // Count completed shifts per worker
    const workerShiftCounts = new Map<string, { name: string; shifts: number }>();

    // Initialize counts for active workers
    activeWorkers.forEach((worker: Worker) => {
      workerShiftCounts.set(worker.id, {
        name: worker.name,
        shifts: 0,
      });
    });

    // Count completed shifts for each worker
    shifts.forEach((shift: Shift) => {
      if (shift.status === 'completed' && shift.claim) {
        const workerId = shift.claim.workerId;
        if (workerShiftCounts.has(workerId)) {
          const current = workerShiftCounts.get(workerId)!;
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

