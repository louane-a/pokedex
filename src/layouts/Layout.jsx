import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useTeam } from '../context/TeamContext.jsx'
import { TEAM_MAX } from '../utils/pokemon.js'
import PokeballIcon from '../components/PokeballIcon.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import Toast from '../components/Toast.jsx'

const LINKS = [
  { to: '/', label: 'Accueil', icon: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
  { to: '/pokemons', label: 'Pokémon', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { to: '/recherche', label: 'Recherche', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3' },
  {
    to: '/equipe',
    label: 'Mon équipe',
    icon: 'M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1.5a4 4 0 0 0-3-3.9M15.5 4.2a3.5 3.5 0 0 1 0 6.6',
  },
]

function LineIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

function Layout() {
  const { team } = useTeam()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Échap ferme le menu mobile
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Dès qu'on descend dans la page, l'en-tête devient translucide avec un flou
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="app">
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <Link to="/" className="logo" onClick={closeMenu}>
            <PokeballIcon size={34} />
            Pokédex
          </Link>

          <nav className="nav" aria-label="Navigation principale">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link
              to="/equipe"
              className={`team-counter ${team.length === TEAM_MAX ? 'full' : ''}`}
              onClick={closeMenu}
              aria-label={`Mon équipe : ${team.length} sur ${TEAM_MAX}`}
            >
              <PokeballIcon size={22} />
              <span>
                {team.length}/{TEAM_MAX}
              </span>
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="icon-button burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="menu-scrim" onClick={closeMenu} aria-label="Fermer le menu" />
          <div className="menu-panel">
            <div className="menu-top">
              <Link to="/" className="logo" onClick={closeMenu}>
                <PokeballIcon size={34} />
                Pokédex
              </Link>
              <button type="button" className="icon-button" onClick={closeMenu} aria-label="Fermer le menu">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <nav className="menu-links" aria-label="Menu mobile">
              {LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu}>
                  <LineIcon path={link.icon} />
                  <span>{link.label}</span>
                  {link.to === '/equipe' ? (
                    <b className="count">
                      {team.length}/{TEAM_MAX}
                    </b>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>
          Projet ReactJS GENNEXE / ECE · Données : <a href="https://pokeapi.co/">PokéAPI</a>
        </p>
      </footer>

      <Toast />
    </div>
  )
}

export default Layout
