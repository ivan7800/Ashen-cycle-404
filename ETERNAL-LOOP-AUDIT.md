# Eternal Loop — comparative audit (initial increment)
Reference: official Steam description https://store.steampowered.com/app/1282730/Loop_Hero/ ; terrain synergy documentation https://loophero.fandom.com/wiki/Synergy . No source assets or code reused.

| System | Ashen at classic baseline | Action |
|---|---|---|
| Procedural closed route, automatic movement/combat | Implemented | Preserve |
| Deck and placement categories | Implemented | Preserve 31 cards |
| Terrain adjacency bonuses | Partial | Add connected components and placement preview |
| Transformations/discovery | Partial | Four original derived formations; future catalog expansion |
| Loot/class differentiation | Implemented, depth pending | Preserve comparisons and five classes |
| Camp progression | Implemented, presentation needs redesign | Future map-based camp |
| Retreat/death/resource risk | Implemented | Rebalance after terrain changes |
| Bosses, four chapters, optional oath | Implemented | Preserve |
| Replay seeds, journal, endings | Implemented | Expand only after acceptance |
| Visual connected terrain | Needs redesign | Existing art retained until genuine raster candidate approved |
| Premium sprites, animations, music | Needs redesign | Separate asset pipeline; no claim complete |
| Physical and artistic acceptance | Pending | Owner playthrough and visual approval |

## First functional increment
Four orthogonally connected groups of 3+ same terrain, derived without save schema changes. The forest has a tradeoff: extra attack probability but beast spawns every four dawns when touching the route. Caps protect against unlimited stacking. Removing or joining tiles recomputes effects immediately. A legal placement previews formation changes in the tile tooltip. No third-party artwork. Pixel art candidate and mass rollout remain separate from this functional increment.
