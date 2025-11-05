import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Get all teams
export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db.query("teams").collect();
  },
});

// Get team by code
export const getByCode = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("teams")
      .withIndex("by_code", (q) => q.eq("code", args.code))
      .first();
  },
});

// Create a new team
export const create = mutation({
  args: {
    teamId: v.number(),
    code: v.string(),
    name: v.string(),
    logo_dark: v.string(),
    logo_light: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("teams", args);
  },
});

// Update a team
export const update = mutation({
  args: {
    id: v.id("teams"),
    teamId: v.optional(v.number()),
    code: v.optional(v.string()),
    name: v.optional(v.string()),
    logo_dark: v.optional(v.string()),
    logo_light: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, updates);
  },
});

// Delete a team
export const remove = mutation({
  args: { id: v.id("teams") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
