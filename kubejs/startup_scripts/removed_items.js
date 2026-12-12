// Removed items: one list shared by startup / server / client scripts.
// Edit only this list to add or bring back items.
global.REMOVED_ITEMS = [
  // Enderman Overhaul: biome hoods (mob drops), End enderman tooth and the gear made from it
  'endermanoverhaul:badlands_hood',
  'endermanoverhaul:savanna_hood',
  'endermanoverhaul:snowy_hood',
  'endermanoverhaul:enderman_tooth',
  'endermanoverhaul:corrupted_blade',
  'endermanoverhaul:corrupted_shield',

  // Create: Diesel Generators
  'createdieselgenerators:asphalt_block',
  'createdieselgenerators:asphalt_slab',
  'createdieselgenerators:asphalt_stairs',
  'createdieselgenerators:chip_wood_block',
  'createdieselgenerators:chip_wood_slab',
  'createdieselgenerators:chip_wood_stairs',
  'createdieselgenerators:chip_wood_beam',
  'createdieselgenerators:wood_chip',
  'createdieselgenerators:hammer',
  'createdieselgenerators:wire_cutters',
  'createdieselgenerators:mold', // all mold types: bar, chain, lines, bowl
  'createdieselgenerators:chemical_turret',
  'createdieselgenerators:sheet_metal_panel',
  'createdieselgenerators:kelp_handle',
  'createdieselgenerators:lighter',
  'createdieselgenerators:chemical_sprayer',
  'createdieselgenerators:chemical_sprayer_lighter',
  'createdieselgenerators:entity_filter',


  // Darker Depths (catacombs structure + its mobs are disabled in config/paxi/datapacks/forgotten_lands_tweaks)
  'darkerdepths:tomb',
  'darkerdepths:void_soul_jar',
  'darkerdepths:paranoia_altar',
  'darkerdepths:death_anchor',
  'darkerdepths:stiletto',
  'darkerdepths:forsaken_bronze_scrap',
  'darkerdepths:forsaken_bronze_ingot',
  'darkerdepths:forsaken_bronze_block',
  'darkerdepths:void_soul_torch',
  'darkerdepths:glowshroom_cap',
  'darkerdepths:crystal_melon',
  'darkerdepths:void_soul_requiem',
  'darkerdepths:void_soul_spawn_egg',
  'darkerdepths:void_soul_knight_spawn_egg',
  'darkerdepths:body_snatcher_spawn_egg',
  'darkerdepths:rope', // only placed in catacombs / rope mines, both disabled

  // Galosphere: opal (palladium ore generation is disabled in the paxi datapack)
  'galosphere:opal_block',
  'galosphere:opal_bricks',
  'galosphere:opal_brick_stairs',
  'galosphere:opal_brick_slab',
  'galosphere:opal_brick_wall',
  'galosphere:chiseled_opal_bricks',
  'galosphere:opal_sapling',
  'galosphere:opal',
  'galosphere:opal_flakes',
  'galosphere:opal_log',
  'galosphere:opal_leaves',
  // Galosphere: palladium
  'galosphere:palladium_ore',
  'galosphere:deepslate_palladium_ore',
  'galosphere:raw_palladium_block',
  'galosphere:raw_palladium',
  'galosphere:palladium_ingot',
  'galosphere:palladium_nugget',
  'galosphere:palladium_block',
  'galosphere:palladium_panel',
  'galosphere:palladium_panel_stairs',
  'galosphere:palladium_panel_slab',
  'galosphere:palladium_tiles',
  'galosphere:palladium_tiles_stairs',
  'galosphere:palladium_tiles_slab',
  'galosphere:palladium_lattice',
  'galosphere:palladium_dust',
  'galosphere:palladium_bomb',
  'galosphere:sterling_helmet',
  'galosphere:sterling_chestplate',
  'galosphere:sterling_leggings',
  'galosphere:sterling_boots',
  'galosphere:sterling_horse_armor',
  // Galosphere: misc
  'galosphere:monstrometer',
  'galosphere:rope_dart',
  'galosphere:combustion_table',
  'galosphere:burrow_anchor',
  'galosphere:shadow_frame',
  'galosphere:chandelier',
  'galosphere:light_stand',
  'galosphere:soul_chandelier',
  'galosphere:soul_light_stand',
  'galosphere:weapon_rack',
  'galosphere:cured_membrane',
  'galosphere:cured_membrane_block',
  'galosphere:stranded_membrane_block',
  'galosphere:glow_flare',
  'galosphere:spectre_flare',
  'galosphere:bottle_of_spectre',
  'galosphere:echo_bell',
  'galosphere:broken_echo_bell',
  'galosphere:echo_altar',
  'galosphere:mining_pouch',
  'galosphere:mole_burrow',
  'galosphere:tuff_dirt',
  'galosphere:gilded_beads',
  'galosphere:pink_salt_lamp', // its only recipe needs a palladium ingot
  // Galosphere: Pink Salt Shrine boss set (shrine + forgotten ruins disabled in structurify.json,
  // so berserkers and moles have no spawn source left)
  'galosphere:berserker_spawn_egg',
  'galosphere:mole_spawn_egg',
  'galosphere:preserved_template',
  'galosphere:saltbound_tablet',
  'galosphere:preserved_flesh',

  // Vanilla (Metal Bundles' copper bundle also accepts its own leather bundle)
  'minecraft:bundle',
  // no enchanting table: enchantments only from found books (anvil)
  'minecraft:enchanting_table',
  // no villagers in Forgotten Lands
  'minecraft:villager_spawn_egg',
  'minecraft:zombie_villager_spawn_egg',
  // Enderscape
  'enderscape:end_stone_rubble_shield',
  'enderscape:veradite_rubble_shield',
  'enderscape:mirestone_rubble_shield',
  'enderscape:kurodite_rubble_shield',
  'enderscape:drift_leggings',
  'enderscape:magnia_attractor',
  'enderscape:mirror',                      // only from End City vaults; its enchantments are hidden too
  // Create Utilities: cheap gearbox variants, user's call
  'createutilities:gearcube',
  'createutilities:lshaped_gearbox',
  'createutilities:void_battery',         // stores FE; Crafts & Additions (only FE source) removed
  // Create Deco: coins and coin stacks, user's call
  'createdeco:gold_coin', 'createdeco:gold_coinstack',
  'createdeco:netherite_coin', 'createdeco:netherite_coinstack',
  'createdeco:brass_coin', 'createdeco:brass_coinstack',
  'createdeco:iron_coin', 'createdeco:iron_coinstack',
  'createdeco:copper_coin', 'createdeco:copper_coinstack',
  'createdeco:industrial_iron_coin', 'createdeco:industrial_iron_coinstack',
  'createdeco:zinc_coin', 'createdeco:zinc_coinstack'
]

// Create Deco bricks: keep only <type>_bricks / _brick_stairs / _brick_slab, user's call.
// Red brick variants go entirely (vanilla bricks stay).
global.DECO_BRICK_TYPES = ['blue', 'dean', 'dusk', 'pearl', 'scarlet', 'umber', 'verdant']
global.DECO_BRICK_PREFIXES = ['corner_', 'cracked_', 'long_', 'mossy_', 'short_', 'tiled_']
;(() => {
  const forms = ['bricks', 'brick_stairs', 'brick_slab', 'brick_wall']
  global.DECO_BRICK_TYPES.concat(['red']).forEach(type => {
    global.DECO_BRICK_PREFIXES.forEach(p => forms.forEach(f => global.REMOVED_ITEMS.push(`createdeco:${p}${type}_${f}`)))
    if (type !== 'red') global.REMOVED_ITEMS.push(`createdeco:${type}_brick_wall`)
  })
})()

// Create Deco bars (andesite/brass/copper duplicate Create 6), all bar overlays and supports, user's call.
// Its catwalks now take Create's bars instead (server_scripts/recipe_fixes.js).
;['andesite', 'brass', 'copper'].forEach(m => global.REMOVED_ITEMS.push(`createdeco:${m}_bars`))
;['andesite', 'brass', 'iron', 'copper', 'industrial_iron', 'zinc'].forEach(m => {
  global.REMOVED_ITEMS.push(`createdeco:${m}_bars_overlay`, `createdeco:${m}_support`)
})

// Create Deco shipping containers (coloured vaults), user's call: Bits 'n' Dyes dyes Create vaults instead
;['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple',
  'blue', 'brown', 'green', 'red', 'black'].forEach(c => global.REMOVED_ITEMS.push(`createdeco:${c}_shipping_container`))

// Create Connected item silo (user's call)
global.REMOVED_ITEMS.push('create_connected:item_silo')

// Creative tabs to clean, besides vanilla ones
global.REMOVED_ITEM_TABS = [
  'createdieselgenerators:cdg_creative_tab',
  'createdeco:props_tab', 'createdeco:bricks_tab',
  'darkerdepths:darkerdepths',
  'galosphere:galosphere',
  'enderscape:enderscape',
  // mods also put their items into vanilla tabs
  'minecraft:building_blocks', 'minecraft:colored_blocks', 'minecraft:natural_blocks', 'minecraft:functional_blocks',
  'minecraft:redstone_blocks', 'minecraft:tools_and_utilities', 'minecraft:combat', 'minecraft:food_and_drinks',
  'minecraft:ingredients', 'minecraft:spawn_eggs'
]

global.REMOVED_FLUIDS_EXTRA = []

global.REMOVED_CEMENT_COLORS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
  'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
global.REMOVED_CEMENT_COLORS.forEach(c => global.REMOVED_ITEMS.push(`createdieselgenerators:${c}_cement_bucket`))

// Fluids hidden from JEI (cement has no source left once its mixing recipes are gone)
global.REMOVED_FLUIDS = global.REMOVED_CEMENT_COLORS.map(c => `createdieselgenerators:${c}_cement`)
  .concat(global.REMOVED_FLUIDS_EXTRA)

// Whole recipe types that only work with removed tools / molds
global.REMOVED_RECIPE_TYPES = [
  'createdieselgenerators:hammering',           // needs hammer; Create press makes the same sheets
  'createdieselgenerators:wire_cutting',        // needs wire cutters; sticks craft normally
  'createdieselgenerators:compression_molding', // needs molds; outputs (bucket, chain, stick...) have normal recipes
  'createdieselgenerators:casting',             // needs molds; chocolate bar still comes from Create
  'galosphere:preserved_transform_recipe'       // smithing with the removed preserved template
]

global.REMOVED_ITEM_TABS.forEach(tab => {
  StartupEvents.modifyCreativeTab(tab, event => {
    global.REMOVED_ITEMS.forEach(id => event.remove(id))
  })
})
