import { Link } from 'react-router-dom'
import PokeballIcon from '../components/PokeballIcon.jsx'

function NotFound() {
  return (
    <section className="center not-found">
      <p className="big-404" aria-hidden="true">
        4<PokeballIcon size={110} />4
      </p>
      <h1>Page introuvable</h1>
      <p>Ce Pokémon sauvage s’est enfui… La page demandée n’existe pas.</p>
      <Link to="/" className="btn btn-primary">
        Retour à l’accueil
      </Link>
    </section>
  )
}

export default NotFound
