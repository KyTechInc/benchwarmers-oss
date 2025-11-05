import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Get all players
export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db.query("players").collect();
  },
});

// Get players by team
export const getByTeam = query({
  args: { teamCode: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_team", (q) => q.eq("team_code", args.teamCode))
      .collect();
  },
});

// Get player by ID
export const getById = query({
  args: { playerId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_player_id", (q) => q.eq("player_id", args.playerId))
      .first();
  },
});

// Create a new player
export const create = mutation({
  args: {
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

// Update a player
export const update = mutation({
  args: {
    id: v.id("players"),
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
    await ctx.db.patch(id, updates);
  },
});

// Delete a player
export const remove = mutation({
  args: { id: v.id("players") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
