// Forgotten Lands: the villages are empty. No villagers or zombie villagers, from any source
// (village/igloo structure pieces, biome spawns, spawn eggs, conversions, other mods).
const NO_SPAWN = ['minecraft:villager', 'minecraft:zombie_villager']

NO_SPAWN.forEach(id => {
  EntityEvents.spawned(id, event => event.cancel())
})
