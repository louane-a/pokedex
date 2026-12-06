const MAX_STAT = 255

function StatBar({ label, value }) {
  const percent = Math.round((value / MAX_STAT) * 100)
  // Couleur selon la valeur : faible, moyenne, forte
  const level = value < 60 ? 'low' : value < 100 ? 'mid' : 'high'

  return (
    <div className="stat-bar">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <div className="stat-track">
        <div className={`stat-fill ${level}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default StatBar
