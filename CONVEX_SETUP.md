# Convex Backend Setup Guide

This document explains how to set up and use Convex as the backend for the Benchwarmers OSS application.

## What is Convex?

Convex is a backend-as-a-service platform that provides:
- Real-time database with TypeScript schema
- Serverless functions for queries and mutations
- Built-in authentication and file storage
- Automatic API generation
- Real-time updates to your UI

## Prerequisites

- Node.js 20+ installed
- npm, yarn, or pnpm package manager
- A Convex account (free to sign up at https://www.convex.dev)

## Initial Setup

### 1. Install Convex CLI

The Convex package is already installed in this project. To use the CLI globally:

```bash
npm install -g convex
```

### 2. Initialize Convex Project

```bash
npx convex dev
```

This command will:
1. Prompt you to log in to your Convex account
2. Create a new Convex project or link to an existing one
3. Generate the `convex/_generated` directory with type definitions
4. Start the Convex development server

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

After running `npx convex dev`, you'll receive a deployment URL. Add it to `.env.local`:

```env
NEXT_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
```

## Database Schema

The Convex schema is defined in `convex/schema.ts`. It includes:

### Players Table

```typescript
players: {
  idx: number
  player_name: string
  team_code: string
  pos: "C" | "LW" | "RW" | "D" | "G"
  aav: string
  yrs: string
  contract_start: string
  contract_end: string
  player_id: string
  roster_status: string
}
```

**Indexes:**
- `by_team`: Index on `team_code`
- `by_player_id`: Index on `player_id`
- `by_roster_status`: Index on `roster_status`

## Available Queries and Mutations

### Queries

Located in `convex/players.ts`:

- `getAllPlayers()` - Fetch all players
- `getPlayersByTeam(teamCode)` - Fetch players by team
- `getPlayerById(playerId)` - Fetch a single player
- `getPlayersByRosterStatus(rosterStatus)` - Fetch players by roster status

### Mutations

- `addPlayer(...)` - Add a new player
- `updatePlayer(id, ...)` - Update a player
- `deletePlayer(id)` - Delete a player
- `seedPlayers(players)` - Bulk insert players

### Internal Mutations

- `seedTorontoRoster()` - Seed the database with Toronto Maple Leafs roster data

## Seeding the Database

To populate the database with initial Toronto Maple Leafs data:

1. Open the Convex Dashboard at https://dashboard.convex.dev
2. Navigate to your project
3. Go to the "Functions" tab
4. Find and run the `seed:seedTorontoRoster` function
5. Or use the Convex CLI:

```bash
npx convex run seed:seedTorontoRoster
```

## Development Workflow

### Running the Application

You need to run **two** processes simultaneously:

#### Terminal 1: Next.js Development Server
```bash
npm run dev
```

#### Terminal 2: Convex Development Server
```bash
npm run convex:dev
```

The Convex dev server:
- Watches for changes to your Convex functions
- Automatically regenerates TypeScript types
- Syncs your schema with the cloud
- Provides real-time updates

## Using Convex in Components

### Example: Fetching Players

```typescript
"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function PlayerList() {
  const players = useQuery(api.players.getAllPlayers);

  if (!players) return <div>Loading...</div>;

  return (
    <ul>
      {players.map((player) => (
        <li key={player._id}>{player.player_name}</li>
      ))}
    </ul>
  );
}
```

### Example: Adding a Player

```typescript
"use client";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function AddPlayerForm() {
  const addPlayer = useMutation(api.players.addPlayer);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addPlayer({
      idx: 0,
      player_name: "Connor McDavid",
      team_code: "EDM",
      pos: "C",
      aav: "12500000",
      yrs: "8",
      contract_start: "2017",
      contract_end: "2025",
      player_id: "8478402",
      roster_status: "NHL",
    });
  };

  return <form onSubmit={handleSubmit}>{/* form fields */}</form>;
}
```

## Deployment

### Deploy to Production

1. Deploy your Convex functions:
```bash
npm run convex:deploy
```

2. Get your production deployment URL from the Convex Dashboard

3. Update your production environment variables:
```env
NEXT_PUBLIC_CONVEX_URL=https://your-production-project.convex.cloud
```

4. Deploy your Next.js app (Vercel, Netlify, etc.)

## Migration from Mock Data

The application has been migrated from mock data to Convex:

### Previous Implementation
- Player data was stored in `lib/mock-players.ts`
- Data was static and couldn't be updated
- No persistence between sessions

### Current Implementation
- Player data is stored in Convex database
- Real-time updates across all clients
- Persistent data storage
- Easy to add, update, and delete players

### Components Updated
- `components/gm-mode/lineup-editor.tsx` - Now uses `useQuery` to fetch players from Convex

## Troubleshooting

### Issue: "Cannot find module @/convex/_generated/api"

**Solution:** Make sure the Convex dev server is running. The `_generated` directory is created automatically when you run `npx convex dev`.

### Issue: Players not loading

**Solution:**
1. Check that the Convex dev server is running
2. Verify `NEXT_PUBLIC_CONVEX_URL` is set in `.env.local`
3. Seed the database using the seed function

### Issue: Real-time updates not working

**Solution:** Ensure you're using `useQuery` from `convex/react`, not custom hooks. Convex handles real-time subscriptions automatically.

## Best Practices

1. **Always run the Convex dev server** during development
2. **Use TypeScript types** from `_generated/dataModel` for type safety
3. **Index your queries** for better performance
4. **Validate data** in mutations before inserting
5. **Use internal mutations** for admin operations like seeding

## Resources

- [Convex Documentation](https://docs.convex.dev)
- [Convex Dashboard](https://dashboard.convex.dev)
- [Convex Discord Community](https://convex.dev/community)
- [Next.js with Convex Guide](https://docs.convex.dev/quickstart/nextjs)

## Additional Features

### Adding New Teams

To add players for additional NHL teams:

1. Create a seed function in `convex/seed.ts`
2. Add the team's player data
3. Run the seed function from the dashboard

### Custom Queries

Add custom queries in `convex/players.ts`:

```typescript
export const getTopScorers = query({
  args: { limit: v.number() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .order("desc")
      .take(args.limit);
  },
});
```

## Support

For issues related to Convex setup or usage, please:
1. Check the [Convex Documentation](https://docs.convex.dev)
2. Visit the [Convex Discord](https://convex.dev/community)
3. Open an issue in this repository with the `convex` label
