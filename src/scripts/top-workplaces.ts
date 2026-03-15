import axios from 'axios';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

interface Workplace {
  id: number;
  name: string;
  status: number; // 0 = active, 1 = suspended, 2 = closed
  location: string;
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

async function getTopWorkplaces() {
  try {
    // Fetch all workplaces
    const workplacesResponse = await axios.get(`${API_BASE_URL}/workplaces`);
    // Access nested data property: response.data.data
    const workplaces: Workplace[] = (workplacesResponse.data as any).data || [];

    // Fetch all shifts
    const shiftsResponse = await axios.get(`${API_BASE_URL}/shifts`);
    // Access nested data property: response.data.data
    const shifts: Shift[] = (shiftsResponse.data as any).data || [];

    // Filter for active workplaces only (status 0 = active)
    const activeWorkplaces = workplaces.filter((w: Workplace) => w.status === 0);

    // Count completed shifts per workplace
    const workplaceShiftCounts = new Map<number, { name: string; shifts: number }>();

    // Initialize counts for active workplaces
    activeWorkplaces.forEach((workplace: Workplace) => {
      workplaceShiftCounts.set(workplace.id, {
        name: workplace.name,
        shifts: 0,
      });
    });

    // Count completed shifts for each workplace
    // A shift is completed if it has a workerId, is not cancelled, and endAt is in the past
    const now = new Date();
    shifts.forEach((shift: Shift) => {
      if (
        shift.workerId !== null &&
        shift.cancelledAt === null &&
        new Date(shift.endAt) < now &&
        workplaceShiftCounts.has(shift.workplaceId)
      ) {
        const current = workplaceShiftCounts.get(shift.workplaceId)!;
        current.shifts += 1;
      }
    });

    // Convert to array and sort by shift count (descending)
    const sortedWorkplaces = Array.from(workplaceShiftCounts.values())
      .sort((a, b) => b.shifts - a.shifts)
      .slice(0, 3); // Get top 3

    // Output as JSON
    console.log(JSON.stringify(sortedWorkplaces, null, 2));
  } catch (error: any) {
    console.error('Error fetching top workplaces:', error.message);
    process.exit(1);
  }
}

getTopWorkplaces();

