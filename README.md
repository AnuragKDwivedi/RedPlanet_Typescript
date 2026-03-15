# Red Planet Staffing

Welcome to the red planet! At just over one million people as of the 2050 census, Martian settlements are flourishing. As the leading staffing marketplace on Mars, Red Planet connects workplaces with workers to fill shifts.

## Business Context

Our primary customers are Martian workplaces. While they have full-time staff, they occasionally need short-term flexible staff to fill gaps in their operations (for example, when a worker is sick or on a vacation to the Moon).

When they need a worker, workplaces post a "shift" on our marketplace. Workers on our marketplace then claim these shifts and are assigned to them. Once assigned, workers perform the work at the shift's start time until it's end time, and are paid based on the hours worked.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Generate Prisma client:
```bash
npx prisma generate
```

3. Create and migrate the database:
```bash
npx prisma migrate dev --name init
```

4. Seed the database with sample data:
```bash
npx prisma db seed
```

### Running the Application

Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

### Running Analytics Scripts

Make sure the server is running before executing these scripts.

Get top 3 workplaces by completed shifts:
```bash
npm run start:topWorkplaces
```

Get top 3 workers by completed shifts:
```bash
npm run start:topWorkers
```

Run both scripts:
```bash
npm run test:scripts
```

## API Documentation

See [server/README.md](./server/README.md) for detailed API documentation.

## Database Management

Reset database (drop, recreate, and seed):
```bash
npx prisma migrate reset
```

View database in Prisma Studio:
```bash
npx prisma studio
```

## Technologies Used

- **Node.js** - Runtime environment
- **TypeScript** - Programming language
- **Express** - Web framework
- **Prisma** - ORM and database toolkit
- **SQLite** - Database
- **Zod** - Schema validation
- **Axios** - HTTP client for scripts

## License

ISC