// Where to find the cave / End resources that progression.js puts into key recipes
ItemEvents.modifyTooltips(event => {
  const hint = (items, key) => event.add(items, [Text.translatable('tooltip.forgotten_lands.' + key).darkAqua()])
  hint('darkerdepths:glowshroom', 'glowshroom_forest')
  hint(['darkerdepths:geyser', 'darkerdepths:ash'], 'molten_cavern')
  hint('darkerdepths:amber', 'sandy_catacombs')
  hint(['galosphere:allurite_shard', 'galosphere:lumiere_shard'], 'crystal_canyons')
  hint('galosphere:pink_salt_shard', 'pink_salt_caves')
  hint(['enderscape:nebulite_shards', 'enderscape:alluring_magnia', 'enderscape:repulsive_magnia', 'enderscape:shadoline_ingot'], 'the_end')
})
