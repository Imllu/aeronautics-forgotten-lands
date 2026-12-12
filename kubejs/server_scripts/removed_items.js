// Recipes, tags and loot for the items listed in startup_scripts/removed_items.js
// World generation / mob spawns are in config/paxi/datapacks/forgotten_lands_tweaks

ServerEvents.recipes(event => {
  global.REMOVED_ITEMS.forEach(id => event.remove({ output: id }))
  global.REMOVED_RECIPE_TYPES.forEach(type => event.remove({ type: type }))
  // concrete powder + water -> coloured cement fluid
  event.remove({ id: /^createdieselgenerators:mixing\/[a-z_]+_concrete$/ })
  // Create Deco: stonecutting back from removed brick variants (their inputs no longer exist)
  event.remove({ id: /^createdeco:[a-z_]+_from_(corner|cracked|long|mossy|short|tiled)_[a-z_]+_stonecutting$/ })
})

// e.g. chip wood is in #minecraft:planks, so it would still show up in tag-based recipes
ServerEvents.tags('item', event => {
  global.REMOVED_ITEMS.forEach(id => event.removeAllTagsFrom(id))
})

// Enchantments that only work on removed items: keep them out of loot, trades and enchanters
const USELESS_ENCHANTMENTS = [
  'enderscape:lightspeed', 'enderscape:transdimensional',              // Mirror (removed)
  'darkerdepths:quick_dash', 'darkerdepths:swift_strike',              // Stiletto (removed)
  'galosphere:enfeeble', 'galosphere:rupture', 'galosphere:sustain',   // Saltbound Tablet (removed)
  // no Beautiful Enchanted Books texture, user's call
  'create_ltab:enchantment_luck', 'create_ltab:wanderer', 'enderscape:rebound', 'galosphere:sifting',
  // vanilla, user's call
  'minecraft:frost_walker', 'minecraft:infinity'
]
// End City vault books of these are cut in config/paxi/datapacks/forgotten_lands_tweaks/data/enderscape/loot_table
ServerEvents.tags('enchantment', event => {
  USELESS_ENCHANTMENTS.forEach(id => event.removeAllTagsFrom(id))
})

// Strip them from every loot table (chests, mobs, archaeology, Galosphere mining quests, block drops)
LootJS.lootTables(event => {
  event.forEachTable(table => {
    table.removeItem(global.REMOVED_ITEMS)
  })
})

// Galosphere adds these through code-driven global loot modifiers, not loot tables
LootJS.modifiers(event => {
  event.removeGlobalModifiers(
    'galosphere:pillager_palladium_loot',   // pillagers drop palladium nuggets
    'galosphere:modify_simple_dungeon_loot', // sterling horse armor in dungeons
    'galosphere:modify_mineshaft_loot'       // map to Forgotten Ruins (structure disabled in config/structurify.json)
  )
})
