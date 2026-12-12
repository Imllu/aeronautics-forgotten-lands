// Forgotten Lands progression, second pass: Create addons (Diesel Generators, Power Loader,
// Aeronautics, Create Connected, Bits 'n' Bobs). Only Create-family recipes are changed.
//
//  Crystal Canyons (allurite)    -> Oil Scanner
//  Deep Dark / Ancient City      -> Brass Chunk Loader (echo shards)
//  The End (shadoline, magnia)   -> Huge Diesel Engine, Docking Connector
//  ~25% more expensive           -> envelopes (crafting 4 -> 3, deployer keeps 3), kinetic batteries (8 -> 4)
//  bonus recipes for cave drops  -> brass with pink salt flux (3 instead of 2), light bulbs from glowshroom

ServerEvents.recipes(event => {
  const id = name => 'kubejs:progression/' + name

  // --- Diesel Generators -------------------------------------------------------------------------
  // allurite crystal finds oil deposits
  event.remove({ id: 'createdieselgenerators:crafting/oil_scanner' })
  event.shaped('createdieselgenerators:oil_scanner', ['ACA', 'SLS', ' I '], {
    A: 'create:andesite_alloy',
    C: 'minecraft:clock',
    S: '#c:plates/iron',
    L: 'galosphere:allurite_shard',
    I: '#c:ingots/iron'
  }).id(id('oil_scanner'))
  // the huge engine needs End metal
  event.remove({ id: 'createdieselgenerators:crafting/huge_diesel_engine' })
  event.shaped('createdieselgenerators:huge_diesel_engine', ['HFH', 'SES', 'PBP'], {
    H: 'enderscape:shadoline_ingot',
    F: 'minecraft:flint_and_steel',
    S: '#c:plates/brass',
    E: 'create:steam_engine',
    P: 'create:fluid_pipe',
    B: '#c:storage_blocks/brass'
  }).id(id('huge_diesel_engine'))

  // --- Power Loader: the brass loader needs echo shards (Ancient City) ---------------------------
  event.remove({ id: 'create_power_loader:empty_brass_chunk_loader' })
  event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    category: 'misc',
    key: {
      G: { tag: 'c:glass_blocks' },
      E: { item: 'minecraft:echo_shard' },
      R: { item: 'minecraft:respawn_anchor' },
      S: { item: 'create:shaft' },
      C: { item: 'create:brass_casing' },
      P: { item: 'create:precision_mechanism' }
    },
    pattern: ['GGGGG', 'GE EG', 'G R G', 'CPPPC', 'CCSCC'],
    result: { id: 'create_power_loader:empty_brass_chunk_loader' },
    show_notification: false
  }).id(id('empty_brass_chunk_loader'))

  // --- Aeronautics -------------------------------------------------------------------------------
  // docking connectors hold ships with repulsive magnia (End)
  event.remove({ id: 'simulated:mechanical_crafting/docking_connector' })
  event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    category: 'misc',
    key: {
      I: { tag: 'c:plates/iron' },
      C: { item: 'create:chute' },
      M: { item: 'enderscape:repulsive_magnia' },
      P: { item: 'minecraft:piston' },
      A: { item: 'create:brass_casing' },
      B: { tag: 'c:plates/brass' },
      E: { item: 'create:electron_tube' }
    },
    pattern: ['ICI', 'MCM', 'PAP', 'BEB'],
    result: { id: 'simulated:docking_connector', count: 2 },
    show_notification: false
  }).id(id('docking_connector'))
  // envelopes: 3 per craft by hand; the deployer recipe still gives 3, so automation pays off
  ;['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan',
    'purple', 'blue', 'brown', 'green', 'red', 'black'].forEach(c => {
    event.remove({ id: 'aeronautics:' + c + '_envelope' })
    event.shaped('3x aeronautics:' + c + '_envelope', ['WS', 'SW'], {
      W: 'minecraft:' + c + '_wool',
      S: 'minecraft:stick'
    }).id(id('envelope/' + c))
  })

  // --- Create Connected: kinetic batteries 4 per craft instead of 8 ------------------------------
  event.remove({ id: 'create_connected:crafting/kinetics/kinetic_battery' })
  event.shaped('4x create_connected:kinetic_battery', [' p ', ' b ', 'iri'], {
    p: 'create:precision_mechanism',
    b: 'create:brass_casing',
    i: 'create:iron_sheet',
    r: 'minecraft:redstone'
  }).id(id('kinetic_battery'))

  // --- Bonus recipes for cave drops --------------------------------------------------------------
  // pink salt as a flux: 3 brass instead of 2
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'heated',
    ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/zinc' }, { item: 'galosphere:pink_salt_shard' }],
    results: [{ id: 'create:brass_ingot', count: 3 }]
  }).id(id('mixing/brass_with_pink_salt'))
  // glowshroom instead of glowstone: 2 bulbs instead of 3
  event.shapeless('2x bits_n_bobs:lightbulb', ['minecraft:redstone', 'darkerdepths:glowshroom', '#c:glass_blocks'])
    .id(id('lightbulb_from_glowshroom'))
})
