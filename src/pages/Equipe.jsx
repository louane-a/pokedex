import { Link } from 'react-router-dom'
import { useTeam } from '../context/TeamContext.jsx'
import { TEAM_MAX } from '../utils/pokemon.js'
import PokeballIcon from '../components/PokeballIcon.jsx'
import PokemonCard from '../components/PokemonCard.jsx'

function Equipe() {
  const { team, clearTeam } = useTeam()

  if (team.length === 0) {
    return (
      <section className="center empty-team">
        <PokeballIcon size={84} />
        <h1>Ton équipe est vide</h1>
        <p>Ajoute jusqu’à {TEAM_MAX} Pokémon depuis la liste ou leur fiche.</p>
        <Link to="/pokemons" className="btn btn-primary">
          Voir la liste
        </Link>
      </section>
    )
  }

  // Cases vides pour visualiser les places restantes
  const emptySlots = TEAM_MAX - team.length

  return (
    <section>
      <div className="page-head with-action">
        <div>
          <h1>Mon équipe</h1>
          <p>
            {team.length}/{TEAM_MAX} Pokémon · sauvegardée dans ton navigateur
          </p>
        </div>
        <button type="button" className="btn btn-danger" onClick={clearTeam}>
          Vider l’équipe
        </button>
      </div>

      <div className="grid team-grid">
        {team.map((pokemon) => (
          <PokemonCard key={pokemon.id} id={pokemon.id} name={pokemon.name} />
        ))}
        {Array.from({ length: emptySlots }, (_, index) => (
          <Link key={index} to="/pokemons" className="empty-slot">
            + Ajouter
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Equipe
