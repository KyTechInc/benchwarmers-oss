# Convex Backend Setup Guide

This project has been configured to use Convex as the backend database. Follow these steps to complete the setup.

## Prerequisites

- Node.js installed
- A Convex account (free at https://convex.dev)

## Setup Steps

### 1. Initialize Convex

Run the following command to initialize Convex and authenticate:

```bash
npx convex dev
```

This will:
- Prompt you to log in to your Convex account (or create one)
- Create a new Convex project
- Generate the necessary files in `convex/_generated/`
- Give you a deployment URL

### 2. Configure Environment Variables

Create a `.env.local` file in the root of your project:

```bash
cp .env.example .env.local
```

Then add your Convex URL to `.env.local`:

```env
NEXT_PUBLIC_CONVEX_URL=https://your-deployment-url.convex.cloud
```

You'll get this URL from the `npx convex dev` output.

### 3. Seed the Database

After Convex is running, open a new terminal and run these commands to seed your database with initial data:

```bash
# Seed teams
npx convex run seed:seedTeams

# Seed players
npx convex run seed:seedPlayers
```

### 4. Start the Development Server

In another terminal, start your Next.js development server:

```bash
npm run dev
```

Your app should now be running with Convex as the backend!

## Project Structure

```
convex/
├── schema.ts          # Database schema definitions
├── players.ts         # Player queries and mutations
├── teams.ts          # Team queries and mutations
├── seed.ts           # Database seeding functions
└── tsconfig.json     # TypeScript config for Convex
```

## Available Queries and Mutations

### Players

**Queries:**
- `players.getAll` - Get all players
- `players.getByTeam` - Get players by team code
- `players.getById` - Get a player by ID

**Mutations:**
- `players.create` - Create a new player
- `players.update` - Update a player
- `players.remove` - Delete a player

### Teams

**Queries:**
- `teams.getAll` - Get all teams
- `teams.getByCode` - Get a team by code

**Mutations:**
- `teams.create` - Create a new team
- `teams.update` - Update a team
- `teams.remove` - Delete a team

## Usage Example

```typescript
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

function MyComponent() {
  // Query all players
  const players = useQuery(api.players.getAll);

  // Query players by team
  const torPlayers = useQuery(api.players.getByTeam, { teamCode: "TOR" });

  // Create mutation
  const createPlayer = useMutation(api.players.create);

  // Use the mutation
  const handleCreatePlayer = async () => {
    await createPlayer({
      player_name: "John Doe",
      team_code: "TOR",
      pos: "C",
      aav: "1000000",
      yrs: "2",
      contract_start: "2024",
      contract_end: "2026",
      player_id: "1234567",
      roster_status: "NHL",
    });
  };

  return (
    <div>
      {players?.map(player => (
        <div key={player._id}>{player.player_name}</div>
      ))}
    </div>
  );
}
```

## Troubleshooting

### Error: "ConvexReactClient: The URL must be a valid Convex deployment URL"

Make sure you've:
1. Run `npx convex dev`
2. Added the correct `NEXT_PUBLIC_CONVEX_URL` to your `.env.local` file
3. Restarted your Next.js dev server after adding the environment variable

### Error: "Cannot find module '@/convex/_generated/api'"

The `_generated` folder is created when you run `npx convex dev`. Make sure:
1. Convex dev is running in a separate terminal
2. The `convex/_generated/` directory exists

### Players not showing up

Make sure you've run the seed commands:
```bash
npx convex run seed:seedTeams
npx convex run seed:seedPlayers
```

## Learn More

- [Convex Documentation](https://docs.convex.dev)
- [Convex with Next.js](https://docs.convex.dev/quickstart/nextjs)
- [Convex React Hooks](https://docs.convex.dev/client/react)
