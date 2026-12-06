import PokeballIcon from './PokeballIcon.jsx'

function Loader({ text = 'Chargement…' }) {
  return (
    <div className="loader" role="status">
      <PokeballIcon size={44} className="spin" />
      <p>{text}</p>
    </div>
  )
}

export default Loader
