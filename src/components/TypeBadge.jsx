import { Link } from 'react-router-dom'
import { getType } from '../utils/types.js'

// Badge de type : pastille de la couleur du type.
// Avec linked, le badge ouvre la recherche filtrée sur ce type.
function TypeBadge({ type, linked = false }) {
  const { label, color, ink } = getType(type)
  const style = { backgroundColor: color, color: ink }

  if (linked) {
    return (
      <Link to={`/recherche?type=${type}`} className="type-badge linked" style={style}>
        {label}
      </Link>
    )
  }

  return (
    <span className="type-badge" style={style}>
      {label}
    </span>
  )
}

export default TypeBadge
