// Hide the items listed in startup_scripts/removed_items.js from JEI

RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove(global.REMOVED_ITEMS)
})

// Fluids one by one: an array is not accepted as a fluid ingredient
RecipeViewerEvents.removeEntriesCompletely('fluid', event => {
  global.REMOVED_FLUIDS.forEach(id => event.remove(id))
})
