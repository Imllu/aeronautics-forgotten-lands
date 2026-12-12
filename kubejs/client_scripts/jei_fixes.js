// Items that exist and are used in recipes but are missing from JEI's item list

RecipeViewerEvents.addEntries('item', event => {
  // Loconautics: ingredient for gauges, knuckles, hoses, steel cable; made by sequenced assembly
  event.add('loconautics:industrial_iron_sheet')
  // its rod: needed by Locomotive Valve and Steel Cable (recipe re-added in server_scripts/recipe_fixes.js)
  event.add('loconautics:industrial_iron_rod')
})

// Enchanted books of removed / technical enchantments (max level each). Their tags are stripped in
// server_scripts/removed_items.js; the Dungeons and Taverns ones are boss internals and stay in the game.
const HIDDEN_BOOKS = {
  'enderscape:lightspeed': 3, 'enderscape:transdimensional': 1, 'enderscape:rebound': 1,
  'darkerdepths:quick_dash': 3, 'darkerdepths:swift_strike': 1,
  'galosphere:enfeeble': 1, 'galosphere:rupture': 3, 'galosphere:sustain': 3, 'galosphere:sifting': 3,
  'create_ltab:enchantment_luck': 3, 'create_ltab:wanderer': 3,
  'minecraft:frost_walker': 2, 'minecraft:infinity': 1,
  'nova_structures:boss_behaviour': 1, 'nova_structures:shulker_boss': 1, 'nova_structures:shulker_miniboss': 1
}

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  for (let id in HIDDEN_BOOKS) {
    for (let lvl = 1; lvl <= HIDDEN_BOOKS[id]; lvl++) {
      event.remove('minecraft:enchanted_book[stored_enchantments={levels:{"' + id + '":' + lvl + '}}]')
    }
  }
})
