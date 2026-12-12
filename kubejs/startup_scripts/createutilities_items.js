// Intermediate items for the hard Create Utilities recipes (server_scripts/createutilities_recipes.js)

StartupEvents.registry('item', event => {
  // superheated mix of netherite, shadoline and pearls; refined into Void Steel by sequenced assembly
  event.create('void_steel_blend')
    .displayName('Void Steel Blend')
    .texture('kubejs:item/void_steel_blend')

  // transitional items of the two sequenced assemblies
  event.create('incomplete_void_steel_ingot', 'create:sequenced_assembly')
    .displayName('Incomplete Void Steel Ingot')
    .texture('kubejs:item/incomplete_void_steel_ingot')
  event.create('incomplete_graviton_tube', 'create:sequenced_assembly')
    .displayName('Incomplete Graviton Tube')
    .texture('kubejs:item/incomplete_graviton_tube')
})
