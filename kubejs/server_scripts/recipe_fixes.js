// Fixes for broken or missing recipes shipped by mods

ServerEvents.recipes(event => {
  // Create Connected item silo is removed: drop its silo -> vault conversion too
  event.remove({ id: 'create_connected:crafting/kinetics/item_vault_from_conversion' })

  // Loconautics bug: the Industrial Iron Rod recipe is gated behind the experimental industrialFluids
  // feature (off), but the normal Locomotive Valve and Steel Cable need the rod. Same recipe, ungated.
  event.shaped('6x loconautics:industrial_iron_rod', ['A', 'A', 'A'], {
    A: 'loconautics:industrial_iron_sheet'
  }).id('kubejs:loconautics/industrial_iron_rod')

  // Create: Enchantment Industry: the Blaze Enchanter needed an enchanting table, which is removed.
  // A Void Casing (Create Utilities, needs the End) takes its place: an automated table stays a late-game reward.
  event.remove({ id: 'create_enchantment_industry:smithing/blaze_enchanter' })
  event.custom({
    type: 'minecraft:smithing_transform',
    template: { item: 'create_dragons_plus:blaze_upgrade_smithing_template' },
    base: { item: 'create:blaze_burner' },
    addition: { item: 'createutilities:void_casing' },
    result: { id: 'create_enchantment_industry:blaze_enchanter', count: 1 }
  }).id('kubejs:create_enchantment_industry/blaze_enchanter')

  // Printer copies enchanted books (Mending excluded), so make it a later machine:
  // 5 wide Mechanical Crafting with precision mechanisms, sturdy sheets and a block of experience
  event.remove({ id: 'create_enchantment_industry:crafting/printer' })
  event.custom({
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    category: 'misc',
    key: {
      P: { tag: 'c:plates/brass' },
      S: { item: 'create:spout' },
      M: { item: 'create:precision_mechanism' },
      K: { item: 'create:sturdy_sheet' },
      D: { item: 'create:experience_block' },
      I: { tag: 'c:storage_blocks/iron' }
    },
    pattern: [' PSP ', 'MKDKM', ' PIP '],
    result: { id: 'create_enchantment_industry:printer' },
    show_notification: false
  }).id('kubejs:create_enchantment_industry/printer')

  // Exposure camera: iron sheet body, precision mechanism shutter, polished amethyst lens
  // (amethyst shard on sandpaper / a deployer with sandpaper) instead of iron ingots and a glass pane
  event.remove({ id: 'exposure:camera' })
  event.shaped('exposure:camera', ['LMB', 'SAS', 'SSS'], {
    L: 'minecraft:lever',
    M: 'create:precision_mechanism',
    B: '#minecraft:buttons',
    S: 'create:iron_sheet',
    A: 'createutilities:polished_amethyst'
  }).id('kubejs:exposure/camera')
})

// Create Deco catwalks: its andesite/brass/copper bars are removed (duplicates of Create 6 bars)
ServerEvents.recipes(event => {
  ;['andesite', 'brass', 'copper'].forEach(m => {
    event.replaceInput({ input: `createdeco:${m}_bars` }, `createdeco:${m}_bars`, `create:${m}_bars`)
  })
})

// Create Deco ships placard.json with a broken ingredient ("id" instead of "item"), so it never loads:
// any dyed placard + white dye -> plain Create placard
ServerEvents.recipes(event => {
  event.shapeless('create:placard', ['#createdeco:placards', 'minecraft:white_dye']).id('createdeco:placard')
})
