import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  teams: defineTable({
    teamId: v.number(),
    code: v.string(),
    name: v.string(),
    logo_dark: v.string(),
    logo_light: v.string(),
  }).index("by_code", ["code"]),

  players: defineTable({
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
    .index("by_team", ["team_code"])
    .index("by_player_id", ["player_id"]),
});
