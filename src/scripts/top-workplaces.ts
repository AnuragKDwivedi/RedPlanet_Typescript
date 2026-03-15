import axios from 'axios';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

interface Workplace {
  id: string;
  name: string;
  isActive: boolean;
}

interface Shift {
  id: string;
  workplaceId: string;
  status: string;
  workplace: Workplace;
}

async function getTopWorkplaces() {
  try {
    // Fetch all workplaces
    const workplacesResponse = await axios.get<Workplace[]>(`${API_BASE_URL}/workplaces`);
    const workplacesData = workplacesResponse.data;
    
    // Ensure we have an array
    const workplaces = Array.isArray(workplacesData) ? workplacesData : [];

    // Fetch all shifts
    const shiftsResponse = await axios.get<Shift[]>(`${API_BASE_URL}/shifts`);
    const shiftsData = shiftsResponse.data;
    
    // Ensure we have an array
    const shifts = Array.isArray(shiftsData) ? shiftsData : [];

    // Filter for active workplaces only
    const activeWorkplaces = workplaces.filter((w: Workplace) => w.isActive);

    // Count completed shifts per workplace
    const workplaceShiftCounts = new Map<string, { name: string; shifts: number }>();

    // Initialize counts for active workplaces
    activeWorkplaces.forEach(workplace => {
      workplaceShiftCounts.set(workplace.id, {
        name: workplace.name,
        shifts: 0,
      });
    });

    // Count completed shifts for each workplace
    shifts.forEach((shift: Shift) => {
      if (shift.status === 'completed' && workplaceShiftCounts.has(shift.workplaceId)) {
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

