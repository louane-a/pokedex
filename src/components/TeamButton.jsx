import { useTeam } from '../context/TeamContext.jsx'

// compact = petit bouton rond (cartes), sinon bouton complet (fiche)
function TeamButton({ pokemon, compact = false }) {
  const { isInTeam, addToTeam, removeFromTeam, isFull } = useTeam()
  const inTeam = isInTeam(pokemon.id)

  function handleClick() {
    if (inTeam) removeFromTeam(pokemon.id)
    else addToTeam(pokemon)
  }

  const label = inTeam ? "Retirer de l'équipe" : "Ajouter à l'équipe"

  return (
    <button
      type="button"
      className={`team-button ${inTeam ? 'in-team' : ''} ${compact ? 'compact' : ''}`}
      onClick={handleClick}
      disabled={!inTeam && isFull}
      title={!inTeam && isFull ? 'Équipe complète (6/6)' : label}
      aria-label={label}
    >
      {compact ? (inTeam ? '✓' : '+') : inTeam ? `✓ ${label}` : `+ ${label}`}
    </button>
  )
}

export default TeamButton
