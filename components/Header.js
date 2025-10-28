'use client'

import { useState, useEffect } from 'react'
import styles from './Header.module.css'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoText}>VERTARE</span>
          <span className={styles.logoSubtext}>Outsourcing</span>
        </div>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          <button onClick={() => scrollToSection('problemas')} className={styles.navLink}>
            O Problema
          </button>
          <button onClick={() => scrollToSection('solucao')} className={styles.navLink}>
            A Solução
          </button>
          <button onClick={() => scrollToSection('beneficios')} className={styles.navLink}>
            Benefícios
          </button>
          <button onClick={() => scrollToSection('cases')} className={styles.navLink}>
            Cases
          </button>
          <button onClick={() => scrollToSection('contato')} className={`btn btn-primary ${styles.ctaBtn}`}>
            🔥 Diagnóstico Gratuito
          </button>
        </nav>
      </div>
    </header>
  )
}
