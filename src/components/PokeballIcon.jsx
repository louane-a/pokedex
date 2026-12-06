// Pokéball dessinée en SVG (logo, compteur d'équipe, pages vides, chargement)
function PokeballIcon({ size = 24, className = '' }) {
  const line = { stroke: 'var(--ball-line, #1a2340)', strokeWidth: 1.8 }

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`pokeball ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="var(--ball-bottom, #ffffff)" />
      <path d="M1.5 12a10.5 10.5 0 0 1 21 0z" style={{ fill: 'var(--ball-top, var(--red, #c8281e))' }} />
      <circle cx="12" cy="12" r="10.5" fill="none" {...line} />
      <path d="M1.5 12h21" {...line} />
      <circle cx="12" cy="12" r="3.4" fill="#ffffff" {...line} />
    </svg>
  )
}

export default PokeballIcon
