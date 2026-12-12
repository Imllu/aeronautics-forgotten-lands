// Musket Mod weapons as a mid-game Create tier (brass / precision mechanism), before the Nether and the End.
// Bayonet and scope upgrades (smithing) and the smithing template are untouched.

ServerEvents.recipes(event => {
  ;['musketmod:musket', 'musketmod:blunderbuss', 'musketmod:pistol', 'musketmod:cartridge']
    .forEach(id => event.remove({ id: id }))

  const item = id => ({ item: id })
  const tag = id => ({ tag: id })
  const longGun = (name, key, pattern) => event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    category: 'equipment',
    key: key,
    pattern: pattern,
    result: { id: 'musketmod:' + name },
    show_notification: false
  }).id('kubejs:musketmod/' + name)

  // Musket: iron sheet barrel, precision mechanism lock, plank stock. 5 wide: Mechanical Crafter only.
  longGun('musket', {
    S: item('create:iron_sheet'),
    M: item('create:precision_mechanism'),
    F: item('minecraft:flint_and_steel'),
    P: tag('minecraft:planks')
  }, ['SSSMP', '   FP'])

  // Blunderbuss: copper sheet barrel, brass hand lock
  longGun('blunderbuss', {
    C: item('create:copper_sheet'),
    H: item('create:brass_hand'),
    F: item('minecraft:flint_and_steel'),
    P: tag('minecraft:planks')
  }, ['CCCHP', '   FP'])

  // Pistol: still a crafting table, but needs a sheet and a precision mechanism
  event.shaped('musketmod:pistol', ['SF', 'Mk'], {
    S: 'create:iron_sheet',
    F: 'minecraft:flint_and_steel',
    M: 'create:precision_mechanism',
    k: 'minecraft:stick'
  }).id('kubejs:musketmod/pistol')

  // Cartridges: only pressed in a basin (compacting), no hand crafting
  event.custom({
    type: 'create:compacting',
    ingredients: [
      item('minecraft:gunpowder'),
      item('minecraft:iron_nugget'),
      item('minecraft:iron_nugget'),
      item('minecraft:iron_nugget'),
      item('minecraft:paper')
    ],
    results: [{ id: 'musketmod:cartridge', count: 3 }]
  }).id('kubejs:musketmod/cartridge')
})
