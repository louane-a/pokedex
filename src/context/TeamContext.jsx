import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { TEAM_MAX, formatName } from '../utils/pokemon.js'

const TeamContext = createContext(null)
const STORAGE_KEY = 'pokedex-team'

// Lecture de l'équipe sauvegardée (tableau vide si rien ou JSON invalide)
function loadTeam() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(loadTeam)
  const [toast, setToast] = useState(null)
  // useCallback : même fonction à chaque rendu (utilisée dans l'effet du Toast)
  const closeToast = useCallback(() => setToast(null), [])

  // Sauvegarde à chaque modification de l'équipe
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(team))
  }, [team])

  function notify(text, type = 'success') {
    setToast({ id: Date.now(), text, type })
  }

  function isInTeam(id) {
    return team.some((pokemon) => pokemon.id === id)
  }

  function addToTeam(pokemon) {
    if (isInTeam(pokemon.id)) return
    if (team.length >= TEAM_MAX) {
      notify(`Ton équipe est complète (${TEAM_MAX}/${TEAM_MAX}).`, 'error')
      return
    }
    setTeam([...team, { id: pokemon.id, name: pokemon.name }])
    notify(`${formatName(pokemon.name)} a rejoint ton équipe.`)
  }

  function removeFromTeam(id) {
    const pokemon = team.find((p) => p.id === id)
    setTeam(team.filter((p) => p.id !== id))
    if (pokemon) notify(`${formatName(pokemon.name)} a quitté ton équipe.`, 'info')
  }

  function clearTeam() {
    setTeam([])
    notify("L'équipe a été vidée.", 'info')
  }

  const value = {
    team,
    isInTeam,
    addToTeam,
    removeFromTeam,
    clearTeam,
    isFull: team.length >= TEAM_MAX,
    toast,
    closeToast,
  }

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>
}

// Hook pratique pour lire le contexte depuis n'importe quel composant
// eslint-disable-next-line react-refresh/only-export-components
export function useTeam() {
  const context = useContext(TeamContext)
  if (!context) throw new Error('useTeam doit être utilisé dans <TeamProvider>')
  return context
}
