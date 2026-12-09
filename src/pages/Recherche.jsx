import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { API_URL, TOTAL_POKEMON, getIdFromUrl } from '../utils/pokemon.js'
import { TYPES, getType } from '../utils/types.js'
import SearchBar from '../components/SearchBar.jsx'
import PokemonCard from '../components/PokemonCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const MAX_RESULTS = 24

function Recherche() {
  // Formulaire contrôlé : les deux champs sont dans le state
  const [query, setQuery] = useState('')
  // Le type peut venir de l'URL (?type=fire), par exemple depuis un badge de type
  const [searchParams] = useSearchParams()
  const [type, setType] = useState(searchParams.get('type') ?? '')

  // Tous les noms (une seule requête, ensuite on filtre en local)
  const all = useFetch(`${API_URL}/pokemon?limit=${TOTAL_POKEMON}`)
  // Liste des types pour le menu déroulant
  const types = useFetch(`${API_URL}/type`)
  // Pokémon du type choisi (pas de requête si aucun type)
  const byType = useFetch(type ? `${API_URL}/type/${type}` : null)

  const loading = all.loading || byType.loading
  const error = all.error || types.error || byType.error

  // On garde seulement les vrais types (pas "unknown", "shadow"…)
  const typeOptions = types.data?.results.filter((t) => TYPES[t.name]) ?? []

  let results = all.data?.results ?? []

  if (type && byType.data) {
    const names = new Set(byType.data.pokemon.map((p) => p.pokemon.name))
    results = results.filter((p) => names.has(p.name))
  }

  const search = query.trim().toLowerCase()
  if (search) {
    results = results.filter((p) => {
      const id = getIdFromUrl(p.url)
      // Recherche par numéro exact ou par morceau de nom
      return String(id) === search.replace('#', '').replace(/^0+/, '') || p.name.includes(search)
    })
  }

  const hasFilter = search || type

  function handleSubmit(event) {
    event.preventDefault()
  }

  function reset() {
    setQuery('')
    setType('')
  }

  return (
    <section>
      <div className="page-head">
        <h1>Recherche</h1>
        <p>Trouve un Pokémon par son nom (en anglais) ou son numéro, et filtre par type.</p>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <SearchBar value={query} onChange={setQuery} placeholder="Ex : pikachu ou 25" />
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filtrer par type">
          <option value="">Tous les types</option>
          {typeOptions.map((t) => (
            <option key={t.name} value={t.name}>
              {getType(t.name).label}
            </option>
          ))}
        </select>
        {hasFilter && (
          <button type="button" className="btn btn-secondary" onClick={reset}>
            Réinitialiser
          </button>
        )}
      </form>

      {loading && <Loader text="Recherche en cours…" />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && !hasFilter && (
        <p className="empty">Tape un nom ou choisis un type pour lancer la recherche.</p>
      )}

      {!loading && !error && hasFilter && (
        <>
          <p className="results-count">
            {results.length} résultat{results.length > 1 ? 's' : ''}
            {results.length > MAX_RESULTS && ` (affichage des ${MAX_RESULTS} premiers)`}
          </p>
          {results.length === 0 ? (
            <p className="empty">Aucun Pokémon ne correspond à ta recherche.</p>
          ) : (
            <div className="grid">
              {results.slice(0, MAX_RESULTS).map((p) => {
                const id = getIdFromUrl(p.url)
                return <PokemonCard key={id} id={id} name={p.name} />
              })}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default Recherche
