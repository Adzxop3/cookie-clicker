export function sauvegarder (state) {
  localStorage.setItem('cookieClicker', JSON.stringify(state))
}

export function charger () {
  const sauvegarde = localStorage.getItem('cookieClicker')
  return sauvegarde ? JSON.parse(sauvegarde) : null
}
