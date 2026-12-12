// Reduced F3 screen: no coordinates, chunk or facing info. FPS and memory still show.
// Forced on every time a world loads, and "/gamerule reducedDebugInfo false" is blocked.

ServerEvents.loaded(event => {
  event.server.runCommandSilent('gamerule reducedDebugInfo true')
})

ServerEvents.command(event => {
  if (/reduceddebuginfo\s+false/i.test(event.input)) {
    event.cancel()
  }
})
