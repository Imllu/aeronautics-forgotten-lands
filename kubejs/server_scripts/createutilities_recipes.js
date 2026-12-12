// Create Utilities as an endgame: Void Steel needs the Nether (netherite) and the End (shadoline, nebulite),
// the devices need Mechanical Crafters (5x5, don't fit a crafting table), an Ancient City (echo shards),
// the Ender Dragon (dragon's breath) and the Wither (nether star).
// Gearcube and L-shaped gearbox are removed (startup_scripts/removed_items.js).
// Untouched: amethyst decor, void steel block / bars / ladder / scaffolding.

ServerEvents.recipes(event => {
  ;[
    'createutilities:mixing/void_steel_ingot',
    'createutilities:shaped/graviton_tube',
    'createutilities:item_application/void_casing',
    'createutilities:shaped/void_chest',
    'createutilities:shaped/void_tank',
    'createutilities:shaped/void_motor',
    'createutilities:shaped/void_battery'
  ].forEach(id => event.remove({ id: id }))

  const item = id => ({ item: id })
  const result = (id, count) => count ? { id: id, count: count } : { id: id }

  // 1. Void Steel Blend: superheated mixing (blaze burner fed with a Blaze Cake)
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'superheated',
    ingredients: [
      item('minecraft:netherite_ingot'),
      item('enderscape:shadoline_ingot'),
      item('minecraft:ender_pearl'),
      item('minecraft:ender_pearl')
    ],
    results: [result('kubejs:void_steel_blend')]
  }).id('kubejs:createutilities/void_steel_blend')

  // 2. Void Steel Ingot: 3 loops of eye of ender -> lava -> press
  const VS = 'kubejs:incomplete_void_steel_ingot'
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: item('kubejs:void_steel_blend'),
    transitional_item: result(VS),
    loops: 3,
    results: [result('createutilities:void_steel_ingot')],
    sequence: [
      { type: 'create:deploying', ingredients: [item(VS), item('minecraft:ender_eye')], results: [result(VS)] },
      { type: 'create:filling', ingredients: [item(VS), { type: 'neoforge:single', fluid: 'minecraft:lava', amount: 250 }], results: [result(VS)] },
      { type: 'create:pressing', ingredients: [item(VS)], results: [result(VS)] }
    ]
  }).id('kubejs:createutilities/void_steel_ingot')

  // 3. Graviton Tube: 2 loops of nebulite -> void steel sheet -> press
  const GT = 'kubejs:incomplete_graviton_tube'
  event.custom({
    type: 'create:sequenced_assembly',
    ingredient: item('createutilities:polished_amethyst'),
    transitional_item: result(GT),
    loops: 2,
    results: [result('createutilities:graviton_tube')],
    sequence: [
      { type: 'create:deploying', ingredients: [item(GT), item('enderscape:nebulite')], results: [result(GT)] },
      { type: 'create:deploying', ingredients: [item(GT), item('createutilities:void_steel_sheet')], results: [result(GT)] },
      { type: 'create:pressing', ingredients: [item(GT)], results: [result(GT)] }
    ]
  }).id('kubejs:createutilities/graviton_tube')

  // 4. Void Casing: void steel sheet applied to crying obsidian
  event.custom({
    type: 'create:item_application',
    ingredients: [item('minecraft:crying_obsidian'), item('createutilities:void_steel_sheet')],
    results: [result('createutilities:void_casing')]
  }).id('kubejs:createutilities/void_casing')

  // 5. Devices: 5x5 Mechanical Crafting around a void casing
  const COMMON = {
    T: item('create:sturdy_sheet'),
    S: item('createutilities:void_steel_sheet'),
    M: item('create:precision_mechanism'),
    G: item('createutilities:graviton_tube'),
    V: item('createutilities:void_casing')
  }
  const device = (name, middle, bottom, extra) => {
    const key = {}
    for (let k in COMMON) key[k] = COMMON[k]
    for (let k in extra) key[k] = extra[k]
    event.custom({
      type: 'create:mechanical_crafting',
      accept_mirrored: false,
      category: 'misc',
      key: key,
      pattern: [' TST ', 'TMGMT', middle, bottom, ' TST '],
      result: result('createutilities:' + name),
      show_notification: false
    }).id('kubejs:createutilities/' + name)
  }

  device('void_chest', 'PEVBP', 'TMHMT', {
    P: item('minecraft:shulker_shell'),
    E: item('minecraft:ender_chest'),
    B: item('minecraft:shulker_box'),
    H: item('minecraft:echo_shard')
  })
  device('void_tank', 'PFVFP', 'TMDMT', {
    P: item('minecraft:shulker_shell'),
    F: item('create:fluid_tank'),
    D: item('minecraft:dragon_breath')
  })
  device('void_motor', 'AHVHA', 'TMRMT', {
    A: item('create:shaft'),
    H: item('minecraft:echo_shard'),
    R: item('create:rotation_speed_controller')
  })
  // void_battery removed together with Crafts & Additions (no FE source left)
})
