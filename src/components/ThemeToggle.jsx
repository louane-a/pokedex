import { useEffect, useState } from 'react'

// Le script dans index.html a déjà posé data-theme : on part de cette valeur
function getInitialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

const svgProps = {
  viewBox: '0 0 24 24',
  width: 20,
  height: 20,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

function Sun() {
  return (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function Moon() {
  return (
    <svg {...svgProps}>
      <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
    </svg>
  )
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  // Applique le thème sur <html data-theme="..."> et le sauvegarde
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const isDark = theme === 'dark'
  const toggle = () => setTheme(isDark ? 'light' : 'dark')

  return (
    <>
      {/* Bureau : interrupteur soleil / lune avec pastille rouge */}
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        className="theme-switch"
        onClick={toggle}
        aria-label="Mode sombre"
        title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      >
        <span className="knob" />
        <span className={`side ${isDark ? '' : 'on'}`}>
          <Sun />
        </span>
        <span className={`side ${isDark ? 'on' : ''}`}>
          <Moon />
        </span>
      </button>

      {/* Mobile / tablette : simple bouton rond */}
      <button
        type="button"
        className="icon-button theme-icon"
        onClick={toggle}
        aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
        title={isDark ? 'Mode clair' : 'Mode sombre'}
      >
        {isDark ? <Sun /> : <Moon />}
      </button>
    </>
  )
}

export default ThemeToggle
