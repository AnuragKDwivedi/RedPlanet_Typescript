# Red Planet Staffing API

## Getting Started

### Setup

```bash
# Install dependencies
npm install

# Create and migrate the database, and then apply seed data located at `./prisma/seed`
npx prisma migrate dev --name init

# Drop and re-seed the database
npx prisma migrate reset

# Start the server in watch mode with hot-reloading
npm run start:dev

# Test the script output matches the correct format
npm run test:scripts
```

## API Reference

### Workers

- `POST /workers`: Create a worker
  - Body: [`createWorkerSchema`](../src/modules/workers/workers.schemas.ts)
  - Example:
    ```json
    {
      "name": "John Doe",
      "isActive": true
    }
    ```

- `GET /workers/:id`: Get worker by ID
  - Params: `:id` - Worker ID

- `GET /workers`: List all workers

- `GET /workers/claims`: Get worker claims
  - Query: `workerId` - Worker ID

### Workplaces

- `POST /workplaces`: Create a workplace
  - Body: [`createWorkplaceSchema`](../src/modules/workplaces/workplaces.schemas.ts)
  - Example:
    ```json
    {
      "name": "Martian Hydro",
      "isActive": true
    }
    ```

- `GET /workplaces/:id`: Get workplace by ID
  - Params: `:id` - Workplace ID

- `GET /workplaces`: List all workplaces

### Shifts

- `POST /shifts`: Create a shift
  - Body: [`createShiftSchema`](../src/modules/shifts/shifts.schemas.ts)
  - Example:
    ```json
    {
      "workplaceId": "uuid-here",
      "startTime": "2050-01-15T08:00:00Z",
      "endTime": "2050-01-15T16:00:00Z"
    }
    ```

- `GET /shifts/:id`: Get shift by ID
  - Params: `:id` - Shift ID

- `POST /shifts/:id/claim`: Claim a shift
  - Params: `:id` - Shift ID
  - Body: 
    ```json
    {
      "workerId": "uuid-here"
    }
    ```

- `POST /shifts/:id/cancel`: Cancel a claimed shift
  - Params: `:id` - Shift ID

- `GET /shifts`: List all shifts

## Analytics Scripts

### Top Workplaces

Retrieves the top 3 active workplaces with the most completed shifts.

```bash
npm run start:topWorkplaces
```

Expected output format:
```json
[
  { "name": "Martian Hydro", "shifts": 10 },
  { "name": "Luna Greens", "shifts": 7 },
  { "name": "Red Diamond Mines", "shifts": 6 }
]
```

### Top Workers

Retrieves the top 3 active workers with the most completed shifts.

```bash
npm run start:topWorkers
```

Expected output format:
```json
[
  { "name": "Dmitri David", "shifts": 10 },
  { "name": "Chike Williams", "shifts": 7 },
  { "name": "Fatima Khan", "shifts": 6 }
]
```

## Database Schema

The application uses SQLite with Prisma ORM. The schema includes:

- **Worker**: Represents workers who can claim shifts
- **Workplace**: Represents businesses that post shifts
- **Shift**: Represents work shifts posted by workplaces
- **Claim**: Represents the relationship between a worker and a claimed shift

## Development

### Database Commands

```bash
# Generate Prisma client after schema changes
npx prisma generate

# Create a new migration
npx prisma migrate dev --name migration_name

# Reset database (drop, recreate, migrate, and seed)
npx prisma migrate reset

# Open Prisma Studio to view/edit data
npx prisma studio
```

### Project Structure

```
src/
├── index.ts              # Application entry point
├── lib/
│   └── prisma.ts        # Prisma client instance
├── modules/
│   ├── workers/         # Worker endpoints and logic
│   ├── workplaces/      # Workplace endpoints and logic
│   └── shifts/          # Shift endpoints and logic
└── scripts/
    ├── top-workplaces.ts  # Analytics for top workplaces
    └── top-workers.ts     # Analytics for top workers
```

Each module follows a consistent structure:
- `*.schemas.ts` - Zod validation schemas
- `*.service.ts` - Business logic
- `*.routes.ts` - Express route handlers