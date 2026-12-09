import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { API_URL, TOTAL_POKEMON, formatName, formatNumber, getArtwork } from '../utils/pokemon.js'
import { TYPES } from '../utils/types.js'
import PokemonCard from '../components/PokemonCard.jsx'
import TypeBadge from '../components/TypeBadge.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

// Starters de la 1re génération + Pikachu
const FEATURED = [
  { id: 1, name: 'bulbasaur' },
  { id: 4, name: 'charmander' },
  { id: 7, name: 'squirtle' },
  { id: 25, name: 'pikachu' },
]

// Le Pokémon du jour change chaque jour (calculé à partir de la date)
function getPokemonOfTheDay() {
  const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return (dayNumber % TOTAL_POKEMON) + 1
}

function Accueil() {
  const dailyId = getPokemonOfTheDay()
  const { data, loading, error } = useFetch(`${API_URL}/pokemon/${dailyId}`)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Bienvenue, dresseur</p>
          <h1>Attrape-les tous avec ton Pokédex</h1>
          <p>
            Explore plus de {TOTAL_POKEMON} Pokémon, consulte leurs statistiques et compose ton équipe
            idéale de 6 favoris.
          </p>
          <div className="hero-actions">
            <Link to="/pokemons" className="btn btn-primary">
              Voir les Pokémon
            </Link>
            <Link to="/recherche" className="btn btn-secondary">
              Rechercher
            </Link>
          </div>
        </div>

        <div className="daily-card">
          <p className="eyebrow">Pokémon du jour</p>
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}
          {data && (
            <Link to={`/pokemon/${data.id}`} className="daily-link">
              <img src={getArtwork(data.id)} alt={formatName(data.name)} />
              <span className="card-number">{formatNumber(data.id)}</span>
              <h2>{formatName(data.name)}</h2>
              <div className="card-types">
                {data.types.map(({ type }) => (
                  <TypeBadge key={type.name} type={type.name} />
                ))}
              </div>
            </Link>
          )}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Les incontournables</h2>
          <Link to="/pokemons">Tout voir →</Link>
        </div>
        <div className="grid">
          {FEATURED.map((pokemon) => (
            <PokemonCard key={pokemon.id} id={pokemon.id} name={pokemon.name} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Parcourir par type</h2>
        </div>
        <div className="type-index">
          {Object.keys(TYPES).map((type) => (
            <TypeBadge key={type} type={type} linked />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Accueil
