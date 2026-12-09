import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { API_URL, TOTAL_POKEMON, getIdFromUrl } from '../utils/pokemon.js'
import PokemonCard from '../components/PokemonCard.jsx'
import Pagination from '../components/Pagination.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const PER_PAGE = 20
const TOTAL_PAGES = Math.ceil(TOTAL_POKEMON / PER_PAGE)

function Liste() {
  // La page est dans l'URL (?page=2) : elle reste après un rafraîchissement
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.min(Math.max(Number(searchParams.get('page')) || 1, 1), TOTAL_PAGES)

  const offset = (page - 1) * PER_PAGE
  // Sur la dernière page, on s'arrête au dernier Pokémon (#1025)
  const limit = Math.min(PER_PAGE, TOTAL_POKEMON - offset)
  const { data, loading, error } = useFetch(`${API_URL}/pokemon?limit=${limit}&offset=${offset}`)

  function changePage(newPage) {
    setSearchParams({ page: newPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section>
      <div className="page-head">
        <h1>Liste des Pokémon</h1>
        <p>
          Pokémon {offset + 1} à {offset + limit} sur {TOTAL_POKEMON}
        </p>
      </div>

      {loading && <Loader text="Chargement des Pokémon…" />}
      {error && <ErrorMessage message={error} />}

      {data && (
        <div className="grid">
          {data.results.map((pokemon) => {
            const id = getIdFromUrl(pokemon.url)
            return <PokemonCard key={id} id={id} name={pokemon.name} />
          })}
        </div>
      )}

      <Pagination page={page} totalPages={TOTAL_PAGES} onChange={changePage} />
    </section>
  )
}

export default Liste
