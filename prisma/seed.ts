import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create workers
  const worker1 = await prisma.worker.create({
    data: {
      name: 'Dmitri David',
      isActive: true,
    },
  });

  const worker2 = await prisma.worker.create({
    data: {
      name: 'Chike Williams',
      isActive: true,
    },
  });

  const worker3 = await prisma.worker.create({
    data: {
      name: 'Fatima Khan',
      isActive: true,
    },
  });

  const worker4 = await prisma.worker.create({
    data: {
      name: 'Sarah Martinez',
      isActive: true,
    },
  });

  const worker5 = await prisma.worker.create({
    data: {
      name: 'John Inactive',
      isActive: false,
    },
  });

  // Create workplaces
  const workplace1 = await prisma.workplace.create({
    data: {
      name: 'Martian Hydro',
      isActive: true,
    },
  });

  const workplace2 = await prisma.workplace.create({
    data: {
      name: 'Luna Greens',
      isActive: true,
    },
  });

  const workplace3 = await prisma.workplace.create({
    data: {
      name: 'Red Diamond Mines',
      isActive: true,
    },
  });

  const workplace4 = await prisma.workplace.create({
    data: {
      name: 'Olympus Mons Resort',
      isActive: true,
    },
  });

  const workplace5 = await prisma.workplace.create({
    data: {
      name: 'Inactive Corp',
      isActive: false,
    },
  });

  // Create completed shifts for Martian Hydro (10 shifts)
  // All 10 shifts claimed by Dmitri David (worker1)
  for (let i = 0; i < 10; i++) {
    const shift = await prisma.shift.create({
      data: {
        workplaceId: workplace1.id,
        startTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        status: 'completed',
      },
    });

    await prisma.claim.create({
      data: {
        shiftId: shift.id,
        workerId: worker1.id, // All to Dmitri David
      },
    });
  }

  // Create completed shifts for Luna Greens (7 shifts)
  // All 7 shifts claimed by Chike Williams (worker2)
  for (let i = 0; i < 7; i++) {
    const shift = await prisma.shift.create({
      data: {
        workplaceId: workplace2.id,
        startTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        status: 'completed',
      },
    });

    await prisma.claim.create({
      data: {
        shiftId: shift.id,
        workerId: worker2.id, // All to Chike Williams
      },
    });
  }

  // Create completed shifts for Red Diamond Mines (6 shifts)
  // All 6 shifts claimed by Fatima Khan (worker3)
  for (let i = 0; i < 6; i++) {
    const shift = await prisma.shift.create({
      data: {
        workplaceId: workplace3.id,
        startTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        status: 'completed',
      },
    });

    await prisma.claim.create({
      data: {
        shiftId: shift.id,
        workerId: worker3.id, // All to Fatima Khan
      },
    });
  }

  // Create completed shifts for Olympus Mons Resort (3 shifts)
  for (let i = 0; i < 3; i++) {
    const shift = await prisma.shift.create({
      data: {
        workplaceId: workplace4.id,
        startTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        status: 'completed',
      },
    });

    await prisma.claim.create({
      data: {
        shiftId: shift.id,
        workerId: worker4.id,
      },
    });
  }

  // Create some shifts for inactive workplace (should not appear in results)
  for (let i = 0; i < 15; i++) {
    const shift = await prisma.shift.create({
      data: {
        workplaceId: workplace5.id,
        startTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        status: 'completed',
      },
    });

    await prisma.claim.create({
      data: {
        shiftId: shift.id,
        workerId: worker5.id,
      },
    });
  }

  // Create some open shifts
  await prisma.shift.create({
    data: {
      workplaceId: workplace1.id,
      startTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
      status: 'open',
    },
  });

  console.log('Database seeded successfully!');
  console.log('\nExpected results:');
  console.log('Top Workplaces:');
  console.log('1. Martian Hydro - 10 shifts');
  console.log('2. Luna Greens - 7 shifts');
  console.log('3. Red Diamond Mines - 6 shifts');
  console.log('\nTop Workers:');
  console.log('1. Dmitri David - 10 shifts');
  console.log('2. Chike Williams - 7 shifts');
  console.log('3. Fatima Khan - 6 shifts');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

