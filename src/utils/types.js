// Nom français et couleur de chaque type (couleurs proches des officielles, légèrement harmonisées)
export const TYPES = {
  normal: { label: 'Normal', color: '#9a9da6' },
  fire: { label: 'Feu', color: '#e8502f' },
  water: { label: 'Eau', color: '#3a84d9' },
  grass: { label: 'Plante', color: '#46a24e' },
  electric: { label: 'Électrik', color: '#f2bd2c' },
  ice: { label: 'Glace', color: '#5cc9e0' },
  fighting: { label: 'Combat', color: '#d9722b' },
  poison: { label: 'Poison', color: '#9b4fc4' },
  ground: { label: 'Sol', color: '#a3703a' },
  flying: { label: 'Vol', color: '#86aee8' },
  psychic: { label: 'Psy', color: '#ec4f86' },
  bug: { label: 'Insecte', color: '#8fa622' },
  rock: { label: 'Roche', color: '#b3a779' },
  ghost: { label: 'Spectre', color: '#6e4d85' },
  dragon: { label: 'Dragon', color: '#5568d6' },
  dark: { label: 'Ténèbres', color: '#5b4d52' },
  steel: { label: 'Acier', color: '#6a9fb5' },
  fairy: { label: 'Fée', color: '#ee7fc1' },
}

// Texte sombre sur les couleurs claires, blanc sur les autres (lisibilité)
function getInk(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62 ? '#1a2340' : '#ffffff'
}

export function getType(name) {
  const type = TYPES[name] ?? { label: name, color: '#888888' }
  return { ...type, ink: getInk(type.color) }
}
