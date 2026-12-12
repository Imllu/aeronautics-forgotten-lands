// CC: Tweaked recipes rebuilt around Create parts (original ones are plain stone / gold / redstone).
// Disks, cables, dyeing, printed pages/books, redstone relay and tool upgrades stay as they are.

ServerEvents.recipes(event => {
  const ids = ['computer_normal', 'computer_advanced', 'computer_advanced_upgrade',
    'monitor_normal', 'monitor_advanced', 'wired_modem', 'wireless_modem_normal', 'wireless_modem_advanced',
    'disk_drive', 'printer', 'speaker', 'turtle_normal', 'turtle_advanced', 'turtle_advanced_upgrade',
    'pocket_computer_normal', 'pocket_computer_advanced', 'pocket_computer_advanced_upgrade']
  ids.forEach(id => event.remove({ id: 'computercraft:' + id }))

  // Materials follow the "ccc" resource pack (CC textures in Create style):
  // normal tier looks like andesite casing, advanced tier like brass casing.
  const AND = 'create:andesite_alloy', BRASS = '#c:plates/brass'
  const MECH = 'create:precision_mechanism', TUBE = 'create:electron_tube'
  const A_CASE = 'create:andesite_casing', B_CASE = 'create:brass_casing'
  const shaped = (out, pattern, key, id) => event.shaped(out, pattern, key).id('kubejs:computercraft/' + id)

  // keeps the computer's id / label / files when upgrading (CC's own transform recipe type)
  const transform = (out, from, pattern, key, id) => {
    // no `const` inside the loop: Rhino binds it once, so every key got the first ingredient
    const k = {}
    Object.keys(key).forEach(c => {
      let v = key[c]
      k[c] = v.startsWith('#') ? { tag: v.substring(1) } : { item: v }
    })
    event.custom({
      type: 'computercraft:transform_shaped',
      category: 'redstone',
      function: [{ type: 'computercraft:copy_components', from: { item: from } }],
      key: k,
      pattern: pattern,
      result: { id: out, count: 1 }
    }).id('kubejs:computercraft/' + id)
  }

  // computers
  shaped('computercraft:computer_normal', ['AGA', 'TCT', 'ARA'],
    { A: AND, G: '#c:glass_panes', T: TUBE, C: A_CASE, R: '#c:dusts/redstone' }, 'computer_normal')
  shaped('computercraft:computer_advanced', ['BGB', 'TMT', 'BCB'],
    { B: BRASS, G: '#c:glass_panes', T: TUBE, M: MECH, C: B_CASE }, 'computer_advanced')
  transform('computercraft:computer_advanced', 'computercraft:computer_normal', ['BBB', 'BCB', 'BMB'],
    { B: BRASS, M: MECH, C: 'computercraft:computer_normal' }, 'computer_advanced_upgrade')

  // monitors
  shaped('2x computercraft:monitor_normal', ['AAA', 'AGA', 'ATA'],
    { A: AND, G: '#c:glass_panes', T: TUBE }, 'monitor_normal')
  shaped('4x computercraft:monitor_advanced', ['BBB', 'BGB', 'BTB'],
    { B: BRASS, G: '#c:glass_panes', T: TUBE }, 'monitor_advanced')

  // modems
  event.shapeless('computercraft:wired_modem', [A_CASE, '#c:dusts/redstone', '#c:dusts/redstone'])
    .id('kubejs:computercraft/wired_modem')
  shaped('computercraft:wireless_modem_normal', ['AAA', 'ALA', 'AAA'],
    { A: AND, L: 'create:redstone_link' }, 'wireless_modem_normal')
  shaped('computercraft:wireless_modem_advanced', ['BBB', 'BLB', 'BEB'],
    { B: BRASS, L: 'create:redstone_link', E: 'minecraft:ender_eye' }, 'wireless_modem_advanced')

  // peripherals (andesite-cased)
  shaped('computercraft:disk_drive', ['AAA', 'ACA', 'ARA'],
    { A: AND, C: A_CASE, R: '#c:dusts/redstone' }, 'disk_drive')
  shaped('computercraft:printer', ['AAA', 'RCR', 'ADA'],
    { A: AND, R: '#c:dusts/redstone', C: A_CASE, D: '#c:dyes' }, 'printer')
  shaped('computercraft:speaker', ['AAA', 'ANA', 'ARA'],
    { A: AND, N: 'minecraft:note_block', R: '#c:dusts/redstone' }, 'speaker')

  // turtles: the computer goes inside, so its files are kept
  transform('computercraft:turtle_normal', 'computercraft:computer_normal', ['AKA', 'TCT', 'AIA'],
    { A: AND, K: 'create:cogwheel', T: TUBE, C: 'computercraft:computer_normal', I: '#c:chests/wooden' }, 'turtle_normal')
  transform('computercraft:turtle_advanced', 'computercraft:computer_advanced', ['BKB', 'MCM', 'BIB'],
    { B: BRASS, K: 'create:cogwheel', M: MECH, C: 'computercraft:computer_advanced', I: '#c:chests/wooden' }, 'turtle_advanced')
  transform('computercraft:turtle_advanced', 'computercraft:turtle_normal', ['BBB', 'BCB', 'BMB'],
    { B: BRASS, M: MECH, C: 'computercraft:turtle_normal' }, 'turtle_advanced_upgrade')

  // pocket computers
  shaped('computercraft:pocket_computer_normal', ['AGA', 'ATA', 'ARA'],
    { A: AND, G: '#c:glass_panes', T: TUBE, R: '#c:dusts/redstone' }, 'pocket_computer_normal')
  shaped('computercraft:pocket_computer_advanced', ['BGB', 'BMB', 'BRB'],
    { B: BRASS, G: '#c:glass_panes', M: MECH, R: '#c:dusts/redstone' }, 'pocket_computer_advanced')
  transform('computercraft:pocket_computer_advanced', 'computercraft:pocket_computer_normal', ['BBB', 'BCB', 'BMB'],
    { B: BRASS, M: MECH, C: 'computercraft:pocket_computer_normal' }, 'pocket_computer_advanced_upgrade')
})
