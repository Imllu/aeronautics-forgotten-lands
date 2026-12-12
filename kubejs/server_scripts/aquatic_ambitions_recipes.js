// Create: Aquatic Ambitions - keep the rare ocean loot rare

ServerEvents.recipes(event => {
  event.remove({ id: 'create_aquatic_ambitions:channeling/heart_of_the_sea' })
  event.remove({ id: 'create_aquatic_ambitions:crafting/materials/trident' })

  // Heart of the Sea: 10% per Eye of Ender channeled (about 10 eyes on average)
  event.custom({
    type: 'create_aquatic_ambitions:channeling',
    ingredients: [{ item: 'minecraft:ender_eye' }],
    results: [{ id: 'minecraft:heart_of_the_sea', chance: 0.1 }]
  }).id('kubejs:aquatic_ambitions/heart_of_the_sea')

  // Trident: 5x5 Mechanical Crafter only, built around a Heart of the Sea
  event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    category: 'misc',
    key: {
      S: { item: 'create_aquatic_ambitions:spiky_shell' },
      N: { item: 'minecraft:nautilus_shell' },
      H: { item: 'minecraft:heart_of_the_sea' },
      C: { item: 'minecraft:prismarine_crystals' },
      A: { item: 'create_aquatic_ambitions:prismarine_alloy_block' },
      R: { item: 'create_aquatic_ambitions:prismarine_alloy_rod' }
    },
    pattern: ['  SSS', '  CNS', ' AHCS', ' RA  ', 'R    '],
    result: { id: 'minecraft:trident', count: 1 },
    show_notification: false
  }).id('kubejs:aquatic_ambitions/trident')
})
