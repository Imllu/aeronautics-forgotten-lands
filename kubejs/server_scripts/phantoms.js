// Phantoms: no insomnia spawns anywhere. They only live around End Cities
// (monster spawn_overrides in config/paxi/datapacks/forgotten_lands_tweaks/data/*/worldgen/structure/end_city.json).
// doInsomnia is a per-world gamerule, so set it on every server start (new worlds and the dedicated server too).
ServerEvents.loaded(event => {
  event.server.runCommandSilent('gamerule doInsomnia false')
})
