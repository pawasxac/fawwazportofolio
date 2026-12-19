import { useEffect, useState } from 'react'
import cvFile from '../img/CV Fawwaz XIISIJA1.png'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const sections = document.querySelectorAll('section[id]')
        if (!sections.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id)
                    }
                })
            },
            { threshold: 0.25, rootMargin: '-80px 0px -45% 0px' }
        )
        sections.forEach(s => observer.observe(s))
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape' && menuOpen) {
                setMenuOpen(false)
                document.getElementById('hamburger')?.focus()
            }
        }
        document.addEventListener('keydown', handleKey)
        return () => document.removeEventListener('keydown', handleKey)
    }, [menuOpen])

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    const handleNavLink = (e) => {
        const href = e.currentTarget.getAttribute('href')
        if (!href || !href.startsWith('#')) return
        const target = document.querySelector(href)
        if (target) {
            e.preventDefault()
            setMenuOpen(false)
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const navItems = [
        { id: 'hero',       href: '#hero',       label: 'Home' },
        { id: 'principles', href: '#principles', label: 'Focus' },
        { id: 'projects',   href: '#projects',   label: 'Projects' },
        { id: 'experience', href: '#experience', label: 'Experience' },
        { id: 'about',      href: '#about',      label: 'About' },
    ]

    return (
        <>
            <nav
                className={`topbar${scrolled ? ' scrolled' : ''}`}
                id="navbar"
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="container topbar-inner">
                    <a
                        href="#hero"
                        className="nav-brand"
                        aria-label="FawwazPortfolio Back to top"
                        onClick={handleNavLink}
                    >
                        <span className="nav-brand-mark" aria-hidden="true">F</span>
                        <span className="nav-brand-name">FawwazPortfolio</span>
                    </a>

                    <ul className="topbar-links" role="list">
                        {navItems.map(item => (
                            <li key={item.id}>
                                <a
                                    href={item.href}
                                    className={activeSection === item.id ? 'active' : ''}
                                    onClick={handleNavLink}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-actions">
                        <a href="#contact" className="nav-cta" onClick={handleNavLink}>
                            Contact
                        </a>
                        <a
                            href={cvFile}
                            download="CV_Fawwaz_Aryo_Setiawan.png"
                            className="nav-cv-btn"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>Download CV</span>
                        </a>
                    </div>

                    <button
                        className={`hamburger${menuOpen ? ' open' : ''}`}
                        id="hamburger"
                        aria-label="Toggle navigation menu"
                        aria-expanded={String(menuOpen)}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen(v => !v)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>

            <div
                className={`mobile-menu${menuOpen ? ' open' : ''}`}
                id="mobile-menu"
                aria-label="Mobile navigation"
            >
                {[...navItems, { id: 'contact', href: '#contact', label: 'Contact' }].map(item => (
                    <a
                        key={item.id}
                        href={item.href}
                        className="mobile-nav-link"
                        onClick={handleNavLink}
                    >
                        {item.label}
                    </a>
                ))}
                <a
                    href={cvFile}
                    download="CV_Fawwaz_Aryo_Setiawan.png"
                    className="mobile-nav-link mobile-cv-link"
                    onClick={() => setMenuOpen(false)}
                >
                    Download CV ↓
                </a>
            </div>
        </>
    )
}
