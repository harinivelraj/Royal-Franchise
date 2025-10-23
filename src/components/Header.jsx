import { useState } from 'react'
import logoUrl from '../assets/logo.png'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="nav-brand">
          <img src={logoUrl} alt="Royal Franchise" className="logo" />
          <span className="brand-text">Royal Franchise</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <a href="/" className="nav-link">Home</a>
          <a href="/franchises" className="nav-link">Franchises</a>
          <a href="/blogs" className="nav-link">Blogs</a>
          <a href="/calculator" className="nav-link">Calculator</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>

        <div className="auth-buttons">
          <a href="/login" className="btn btn-outline">Login</a>
          <a href="/signup" className="btn btn-primary">Sign Up</a>
        </div>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header