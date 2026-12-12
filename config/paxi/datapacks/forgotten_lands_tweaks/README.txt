Forgotten Lands world tweaks (loaded globally by Paxi). Affects only NEW chunks.
- galosphere add_silver_ores / add_large_silver_ores -> none : no palladium ore (Galosphere's "silver" ore features place palladium)
- darkerdepths has_structure/catacombs -> empty : no catacombs (tombs there spawn void souls / void soul knights)
- darkerdepths add_sandy_catacombs_spawns : same as original minus body_snatcher
Items themselves are removed by kubejs/*/removed_items.js

- data/create_enchantment_industry/tags/enchantment/printer/deny.json: CEI Printer cannot copy these enchantments (Mending).
- forgotten_lands:village_decay processor list + data/revampedvillages template pools: Luki's Grand Capitals
  villages look long abandoned (campfires/candles out, lights and half the glass gone, crops dead, cobwebs,
  mossy/cracked masonry). Pools are COPIES: after updating Grand Capitals re-run
  D:/Work/mods/forgotten-lands-tools/village_decay.py <jar> <this datapack folder>.
- data/forgotten_lands/neoforge/biome_modifier/no_zombie_villagers.json: no natural zombie villager spawns.
  (Villagers/zombie villagers from any other source are cancelled in kubejs/server_scripts/no_villagers.js.)
