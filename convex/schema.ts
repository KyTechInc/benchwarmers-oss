import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  players: defineTable({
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
    .index("by_team", ["team_code"])
    .index("by_player_id", ["player_id"])
    .index("by_roster_status", ["roster_status"]),
});
