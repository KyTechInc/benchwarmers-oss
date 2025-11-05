import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Query to get all players
export const getAllPlayers = query({
  handler: async (ctx) => {
    return await ctx.db.query("players").collect();
  },
});

// Query to get players by team
export const getPlayersByTeam = query({
  args: { teamCode: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_team", (q) => q.eq("team_code", args.teamCode))
      .collect();
  },
});

// Query to get a single player by player_id
export const getPlayerById = query({
  args: { playerId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_player_id", (q) => q.eq("player_id", args.playerId))
      .first();
  },
});

// Query to get players by roster status
export const getPlayersByRosterStatus = query({
  args: { rosterStatus: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_roster_status", (q) =>
        q.eq("roster_status", args.rosterStatus)
      )
      .collect();
  },
});

// Mutation to add a player
export const addPlayer = mutation({
  args: {
    idx: v.number(),
    player_name: v.string(),
    team_code: v.string(),
    pos: v.union(
      v.literal("C"),
      v.literal("LW"),
      v.literal("RW"),
      v.literal("D"),
      v.literal("G")
    ),
    aav: v.string(),
    yrs: v.string(),
    contract_start: v.string(),
    contract_end: v.string(),
    player_id: v.string(),
    roster_status: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("players", args);
  },
});

// Mutation to update a player
export const updatePlayer = mutation({
  args: {
    id: v.id("players"),
    idx: v.optional(v.number()),
    player_name: v.optional(v.string()),
    team_code: v.optional(v.string()),
    pos: v.optional(
      v.union(
        v.literal("C"),
        v.literal("LW"),
        v.literal("RW"),
        v.literal("D"),
        v.literal("G")
      )
    ),
    aav: v.optional(v.string()),
    yrs: v.optional(v.string()),
    contract_start: v.optional(v.string()),
    contract_end: v.optional(v.string()),
    player_id: v.optional(v.string()),
    roster_status: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    return await ctx.db.patch(id, updates);
  },
});

// Mutation to delete a player
export const deletePlayer = mutation({
  args: { id: v.id("players") },
  handler: async (ctx, args) => {
    return await ctx.db.delete(args.id);
  },
});

// Mutation to seed initial data
export const seedPlayers = mutation({
  args: {
    players: v.array(
      v.object({
        idx: v.number(),
        player_name: v.string(),
        team_code: v.string(),
        pos: v.union(
          v.literal("C"),
          v.literal("LW"),
          v.literal("RW"),
          v.literal("D"),
          v.literal("G")
        ),
        aav: v.string(),
        yrs: v.string(),
        contract_start: v.string(),
        contract_end: v.string(),
        player_id: v.string(),
        roster_status: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const results = [];
    for (const player of args.players) {
      const id = await ctx.db.insert("players", player);
      results.push(id);
    }
    return results;
  },
});
