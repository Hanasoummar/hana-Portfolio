
import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="nav-bar" ref={navRef}>
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        ~/<span>hana</span>
      </Link>

      <button
        className={`nav-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul
        id="nav-links"
        className={`nav-links ${menuOpen ? 'open' : ''}`}
      >
        <li><Link to="/" onClick={closeMenu}>cd home</Link></li>
        <li><Link to="/about" onClick={closeMenu}>cd about</Link></li>
        <li><Link to="/skills" onClick={closeMenu}>cd skills</Link></li>
        <li><Link to="/projects" onClick={closeMenu}>cd projects</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>cd contact</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
