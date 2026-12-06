// Petites fonctions utilitaires autour de la PokéAPI
export const API_URL = 'https://pokeapi.co/api/v2'
export const TOTAL_POKEMON = 1025
export const TEAM_MAX = 6

// "https://pokeapi.co/api/v2/pokemon/25/" -> 25
export function getIdFromUrl(url) {
  return Number(url.split('/').filter(Boolean).pop())
}

export function getArtwork(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

// 25 -> "#0025"
export function formatNumber(id) {
  return `#${String(id).padStart(4, '0')}`
}

// "mr-mime" -> "Mr Mime"
export function formatName(name) {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const STAT_LABELS = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Att. Spé.',
  'special-defense': 'Déf. Spé.',
  speed: 'Vitesse',
}
