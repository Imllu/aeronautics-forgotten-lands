// Forgotten Lands progression: key Create / Aeronautics parts need resources
// from specific cave biomes (Darker Depths, Galosphere) and the End (Enderscape).
// A step of progression waits until the player finds that biome.
//
//  Glowshroom Forest (Darker Depths) -> glowshroom      -> Electron Tube (all brass-tier Create, CC computers)
//  Sandy Catacombs   (Darker Depths) -> amber           -> bonus Electron Tube recipe (x2, no glowshroom)
//  Molten Cavern     (Darker Depths) -> geyser          -> Hot Air Burner (first flight), Steam Vent
//  Crystal Canyons   (Galosphere)    -> allurite shard  -> Gyroscopic Mechanism (smart propellers, gyro bearing, gimbal)
//                                    -> lumiere shard   -> laser lens, Optical Sensor
//  The End           (Enderscape)    -> nebulite shards -> Navigation Table; alluring magnia -> Redstone Magnet
// Only Create and its addons are changed. Side uses for leftover drops (ash, deep silk, lichen) go through Create machines.
// Biome hints are item tooltips (client_scripts/progression_tooltips.js).

ServerEvents.tags('item', event => {
  // Aeronautics laser lens: lumiere instead of amethyst (Laser Pointer, Laser Sensor)
  event.removeAll('simulated:laser_point_lens')
  event.add('simulated:laser_point_lens', 'galosphere:lumiere_shard')
  // Diesel Generators: lichen ferments into ethanol
  event.add('createdieselgenerators:fermentable', ['galosphere:lichen_cordyceps', 'galosphere:lichen_moss'])
})

ServerEvents.recipes(event => {
  const id = name => 'kubejs:progression/' + name

  // --- Glowshroom Forest: Electron Tube ---------------------------------------------------------
  event.remove({ id: 'create:crafting/materials/electron_tube' })
  event.shaped('create:electron_tube', ['L', 'G', 'N'], {
    L: 'create:polished_rose_quartz',
    G: 'darkerdepths:glowshroom',
    N: '#c:plates/iron'
  }).id(id('electron_tube'))
  // Sandy Catacombs bonus: amber ("elektron" in Greek) makes two tubes without glowshroom
  event.shaped('2x create:electron_tube', ['L', 'A', 'N'], {
    L: 'create:polished_rose_quartz',
    A: 'darkerdepths:amber',
    N: '#c:plates/iron'
  }).id(id('electron_tube_amber'))

  // --- Molten Cavern: geyser for hot air -------------------------------------------------------
  event.remove({ id: 'aeronautics:adjustable_burner' })
  event.shaped('aeronautics:adjustable_burner', ['S S', 'RCR', 'AGA'], {
    S: '#c:plates/iron',
    R: '#c:dusts/redstone',
    C: '#aeronautics:burner_fire',
    A: 'create:andesite_alloy',
    G: 'darkerdepths:geyser'
  }).id(id('adjustable_burner'))
  event.remove({ id: 'aeronautics:steam_vent' })
  event.shaped('aeronautics:steam_vent', ['P', 'G', 'C'], {
    P: '#c:plates/gold',
    G: 'darkerdepths:geyser',
    C: 'minecraft:copper_block'
  }).id(id('steam_vent'))

  // --- Crystal Canyons: allurite in the gyroscope, lumiere in optics ---------------------------
  event.remove({ id: 'simulated:sequenced_assembly/gyroscopic_mechanism' })
  const GM = 'simulated:incomplete_gyroscopic_mechanism'
  const deploy = ing => ({
    type: 'create:deploying',
    ingredients: [{ item: GM }, ing],
    results: [{ id: GM }]
  })
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: { tag: 'c:plates/iron' },
    transitional_item: { id: GM },
    loops: 4,
    results: [
      { id: 'simulated:gyroscopic_mechanism', chance: 200.0 },
      { id: 'create:iron_sheet', chance: 8.0 },
      { id: 'create:andesite_alloy', chance: 8.0 },
      { id: 'galosphere:allurite_shard', chance: 4.0 },
      { id: 'create:crushed_raw_iron', chance: 2.0 },
      { id: 'minecraft:compass' }
    ],
    sequence: [
      deploy({ item: 'create:cogwheel' }),
      deploy({ item: 'create:shaft' }),
      deploy({ tag: 'c:nuggets/brass' }),
      deploy({ item: 'galosphere:allurite_shard' })
    ]
  }).id(id('gyroscopic_mechanism'))

  event.remove({ id: 'simulated:optical_sensor' })
  event.shaped('simulated:optical_sensor', [' A ', ' C ', ' B '], {
    A: 'galosphere:lumiere_shard',
    C: 'create:electron_tube',
    B: 'create:brass_casing'
  }).id(id('optical_sensor'))

  // --- The End: star navigation and magnets ----------------------------------------------------
  event.remove({ id: 'simulated:navigation_table' })
  event.shaped('simulated:navigation_table', ['NSN', 'NPN', ' B '], {
    N: 'enderscape:nebulite_shards',
    S: 'create:brass_sheet',
    P: 'create:precision_mechanism',
    B: 'create:brass_casing'
  }).id(id('navigation_table'))
  event.remove({ id: 'simulated:redstone_magnet' })
  event.shapeless('simulated:redstone_magnet', [
    '#c:dusts/redstone', '#c:plates/copper', 'create:industrial_iron_block', 'enderscape:alluring_magnia'
  ]).id(id('redstone_magnet'))

  // --- Leftover drops get a use, through Create processing -----------------------------------
  // ash is potash: fertilizer
  event.custom({
    type: 'create:milling',
    processing_time: 100,
    ingredients: [{ item: 'darkerdepths:ash' }],
    results: [{ id: 'minecraft:bone_meal' }, { id: 'minecraft:bone_meal', chance: 0.25 }]
  }).id(id('milling/ash'))
  // deep silk (deep dark spiders) is strong thread
  event.custom({
    type: 'create:milling',
    processing_time: 100,
    ingredients: [{ item: 'spider_overhaul:sculk_string' }],
    results: [{ id: 'minecraft:string', count: 3 }]
  }).id(id('milling/deep_silk'))
})
