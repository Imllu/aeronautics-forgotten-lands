// The Wandering Trader: the last stranger walking through the empty world (needs MoreJS).
// Each visit he offers 5 random "common" trades and 1 "rare" trade, as in vanilla.
// Emeralds only come from ore and chests here (no villagers), so he both sells and buys.

const SAPLINGS = ['nomansland:autumnal_oak_sapling', 'nomansland:maple_sapling', 'nomansland:pale_cherry_sapling',
  'nomansland:pine_sapling', 'nomansland:red_maple_sapling', 'nomansland:walnut_sapling',
  'nomansland:willow_sapling', 'nomansland:yellow_birch_sapling']
const CROPS = ['farmersdelight:cabbage_seeds', 'farmersdelight:tomato_seeds', 'farmersdelight:onion',
  'farmersdelight:rice', 'minecraft:cocoa_beans', 'minecraft:sweet_berries', 'minecraft:glow_berries',
  'minecraft:pumpkin_seeds', 'minecraft:melon_seeds', 'minecraft:sugar_cane', 'minecraft:bamboo', 'minecraft:cactus']
const DISCS = ['13', 'cat', 'blocks', 'chirp', 'far', 'mall', 'mellohi', 'stal', 'strad', 'ward', '11', 'wait']
  .map(d => 'minecraft:music_disc_' + d)
// armor trims (also what Nether Portal Remastered's rune obsidian is made from)
const TRIMS = ['sentry', 'vex', 'wild', 'coast', 'dune', 'wayfinder', 'raiser', 'shaper', 'host', 'ward',
  'silence', 'tide', 'snout', 'rib', 'eye', 'spire', 'flow', 'bolt']
  .map(t => 'minecraft:' + t + '_armor_trim_smithing_template')

// replaces the trade's output with a random item from the list
const randomOutput = (list, min, max) => (offer, entity, random) => {
  const count = min + random.nextInt(max - min + 1)
  offer.setOutput(Item.of(list[random.nextInt(list.length)], count))
}

MoreJS.wandererTrades(event => {
  event.removeVanillaTypedTrades()
  event.removeModdedTypedTrades()

  const emeralds = (min, max) => TradeItem.of('minecraft:emerald', min, max === undefined ? min : max)
  const sell = (level, price, item, uses) => event.addTrade(level, [price], item).maxUses(uses)
  const buy = (item, count, paid, uses) => event.addTrade(1, [TradeItem.of(item, count)], emeralds(paid)).maxUses(uses)

  // ---- common: sells ----
  sell(1, emeralds(2), SAPLINGS[0], 4).transform(randomOutput(SAPLINGS, 1, 1))   // a sapling from far away
  sell(1, emeralds(1), CROPS[0], 6).transform(randomOutput(CROPS, 2, 4))         // seeds and crops
  sell(1, emeralds(4, 6), 'minecraft:name_tag', 1)
  sell(1, emeralds(6, 8), 'minecraft:saddle', 1)
  sell(1, emeralds(1), TradeItem.of('minecraft:leather', 3), 4)
  sell(1, emeralds(2), TradeItem.of('minecraft:gunpowder', 4), 4)                // musket cartridges

  // ---- common: buys ----
  buy('create:brass_ingot', 8, 1, 6)
  buy('create:precision_mechanism', 1, 3, 3)
  buy('minecraft:bread', 6, 1, 6)
  buy('minecraft:white_wool', 8, 1, 6)
  buy('minecraft:feather', 12, 1, 6)

  // ---- rare: one of these per visit (8 entries, so each ~1 in 8 visits) ----
  sell(2, emeralds(10, 14), DISCS[0], 1).transform(randomOutput(DISCS, 1, 1))
  // explorer maps: emeralds + a compass, like a cartographer's. They point to the nearest target
  const map = (trade, name) => event.addTrade(2, trade.displayName(Text.translatable('map.forgotten_lands.' + name)).maxUses(1))
  const mapCost = (min, max) => [emeralds(min, max), TradeItem.of('minecraft:compass')]
  // Let The Adventure Begin castles
  map(VillagerUtils.createStructureMapTrade(mapCost(12, 16), ['create_ltab:thecastle', 'create_ltab:kings_castle']), 'castle')
  // cave biomes that progression.js needs (searched in 3D, so the map points underground)
  map(VillagerUtils.createBiomeMapTrade(mapCost(6, 9), 'darkerdepths:glowshroom_forest'), 'glowshroom_forest')
  map(VillagerUtils.createBiomeMapTrade(mapCost(6, 9), 'darkerdepths:molten_cavern'), 'molten_cavern')
  map(VillagerUtils.createBiomeMapTrade(mapCost(8, 12), 'galosphere:crystal_canyons'), 'crystal_canyons')
  map(VillagerUtils.createBiomeMapTrade(mapCost(14, 18), 'darkerdepths:sandy_catacombs'), 'sandy_catacombs')
  // a random armor trim template, very expensive: a slow, costly way to collect portal runes
  sell(2, emeralds(32, 48), TRIMS[0], 1).transform(randomOutput(TRIMS, 1, 1))
  // enchanted book: random tradeable enchantments (never treasure ones like Mending), very expensive
  event.addTrade(2, VillagerUtils.createEnchantedItemTrade(
    [emeralds(40, 56), TradeItem.of('minecraft:book')], 'minecraft:book').maxUses(1))
})
