import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import {
  API_URL,
  STAT_LABELS,
  TOTAL_POKEMON,
  formatName,
  formatNumber,
  getArtwork,
} from '../utils/pokemon.js'
import { getType } from '../utils/types.js'
import TypeBadge from '../components/TypeBadge.jsx'
import StatBar from '../components/StatBar.jsx'
import TeamButton from '../components/TeamButton.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

// Cherche le texte en français dans une liste de traductions de la PokéAPI
function findFrench(entries) {
  return entries?.find((entry) => entry.language.name === 'fr')
}

function Fiche() {
  // :id peut être un numéro (25) ou un nom (pikachu)
  const { id } = useParams()
  const { data: pokemon, loading, error } = useFetch(`${API_URL}/pokemon/${id.toLowerCase()}`)
  // Deuxième appel une fois le Pokémon chargé : l'espèce (nom et description en français)
  const { data: species } = useFetch(pokemon ? pokemon.species.url : null)

  if (loading) return <Loader text="Chargement de la fiche…" />
  if (error) {
    return (
      <div className="center">
        <ErrorMessage message={`Aucun Pokémon trouvé pour « ${id} ».`} />
        <Link to="/pokemons" className="btn btn-primary">
          Revenir à la liste
        </Link>
      </div>
    )
  }
  if (!pokemon) return null

  const frenchName = findFrench(species?.names)?.name ?? formatName(pokemon.name)
  // Les descriptions contiennent des retours à la ligne bizarres : on les remplace
  const description = findFrench(species?.flavor_text_entries)?.flavor_text.replace(/[\n\f]/g, ' ')
  const mainColor = getType(pokemon.types[0].type.name).color
  const total = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)

  return (
    <article className="detail">
      <nav className="detail-nav" aria-label="Pokémon voisins">
        {pokemon.id > 1 ? <Link to={`/pokemon/${pokemon.id - 1}`}>← {formatNumber(pokemon.id - 1)}</Link> : <span />}
        <Link to="/pokemons" className="back-link">
          Liste
        </Link>
        {pokemon.id < TOTAL_POKEMON ? (
          <Link to={`/pokemon/${pokemon.id + 1}`}>{formatNumber(pokemon.id + 1)} →</Link>
        ) : (
          <span />
        )}
      </nav>

      <div className="detail-grid">
        <div className="detail-visual" style={{ '--type-color': mainColor }}>
          <img src={getArtwork(pokemon.id)} alt={frenchName} />
        </div>

        <div className="detail-info">
          <span className="card-number">{formatNumber(pokemon.id)}</span>
          <h1>{frenchName}</h1>
          <div className="card-types">
            {pokemon.types.map(({ type }) => (
              <TypeBadge key={type.name} type={type.name} linked />
            ))}
          </div>

          {description && <p className="description">{description}</p>}

          <dl className="facts">
            <div>
              <dt>Taille</dt>
              <dd>{pokemon.height / 10} m</dd>
            </div>
            <div>
              <dt>Poids</dt>
              <dd>{pokemon.weight / 10} kg</dd>
            </div>
            <div>
              <dt>Talents</dt>
              <dd>{pokemon.abilities.map((a) => formatName(a.ability.name)).join(', ')}</dd>
            </div>
          </dl>

          <TeamButton pokemon={{ id: pokemon.id, name: pokemon.name }} />
        </div>
      </div>

      <section className="stats">
        <h2>Statistiques de base</h2>
        {pokemon.stats.map((s) => (
          <StatBar key={s.stat.name} label={STAT_LABELS[s.stat.name]} value={s.base_stat} />
        ))}
        <p className="stats-total">
          Total : <strong>{total}</strong>
        </p>
      </section>
    </article>
  )
}

export default Fiche
