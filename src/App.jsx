import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import Liste from './pages/Liste.jsx'
import Fiche from './pages/Fiche.jsx'
import Recherche from './pages/Recherche.jsx'
import Equipe from './pages/Equipe.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="pokemons" element={<Liste />} />
        <Route path="pokemon/:id" element={<Fiche />} />
        <Route path="recherche" element={<Recherche />} />
        <Route path="equipe" element={<Equipe />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
