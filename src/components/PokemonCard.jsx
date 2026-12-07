import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { API_URL, formatName, formatNumber, getArtwork } from '../utils/pokemon.js'
import { getType } from '../utils/types.js'
import TypeBadge from './TypeBadge.jsx'
import TeamButton from './TeamButton.jsx'

// Carte réutilisée sur l'accueil, la liste, la recherche et l'équipe
function PokemonCard({ id, name }) {
  // Les types ne sont pas dans la liste : on charge le détail du Pokémon
  const { data } = useFetch(`${API_URL}/pokemon/${id}`)
  // La couleur du type principal teinte légèrement le fond de l'image
  const style = data ? { '--type-color': getType(data.types[0].type.name).color } : undefined

  return (
    <article className="pokemon-card" style={style}>
      <div className="card-top">
        <span className="card-number">{formatNumber(id)}</span>
        <TeamButton pokemon={{ id, name }} compact />
      </div>
      <Link to={`/pokemon/${id}`} className="card-link">
        <div className="card-image">
          <img src={getArtwork(id)} alt={formatName(name)} loading="lazy" />
        </div>
        <h3>{formatName(name)}</h3>
      </Link>
      <div className="card-types">
        {data?.types.map(({ type }) => <TypeBadge key={type.name} type={type.name} />)}
      </div>
    </article>
  )
}

export default PokemonCard
