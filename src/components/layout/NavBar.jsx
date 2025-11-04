import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>MeuSite</h2>

      <button 
        className={styles.menuBtn} 
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <ul className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/empresa" onClick={() => setMenuOpen(false)}>Empresa</Link></li>
        <li><Link to="/contato" onClick={() => setMenuOpen(false)}>Contato</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
