// The portfolio edition layers the original portraits on the illustrated room.
(() => {
  function setTime() {
    const nest = document.getElementById('nest')
    nest.dataset.phase = String(game.turn % 3)
    const visible = game.pups.filter(p => p.alive)
    for (const [idx, button] of [...nest.querySelectorAll('.pup')].entries()) {
      const pup = visible[idx]
      button.dataset.cue = pup.critical ? 'urgent' : pup.issue || 'asleep'
      button.style.setProperty('--offset', "-" + idx * .65 + "s")
    }
  }
  setTime()
  document.addEventListener('nursery-change', setTime)
})()
