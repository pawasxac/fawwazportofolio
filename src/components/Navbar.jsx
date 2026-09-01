import { useEffect, useRef, useState } from 'react'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const navRef = useRef(null)

    // Scroll state
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Active nav link via IntersectionObserver
    useEffect(() => {
        const sections = document.querySelectorAll('section[id]')
        const navLinks = document.querySelectorAll('.nav-links a')
        if (!sections.length || !navLinks.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id
                        navLinks.forEach(link => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`)
                        })
                    }
                })
            },
            { threshold: 0.25, rootMargin: '-60px 0px -60px 0px' }
        )
        sections.forEach(s => observer.observe(s))
        return () => observer.disconnect()
    }, [])

    // Close menu on Escape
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

    // Lock body scroll when menu open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    const handleNavLink = (e) => {
        const href = e.currentTarget.getAttribute('href')
        if (!href || href === '#') return
        const target = document.querySelector(href)
        if (target) {
            e.preventDefault()
            setMenuOpen(false)
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    const navItems = [
        { href: '#hero',     label: 'Home',         id: 'nav-home' },
        { href: '#about',    label: 'Tentang Saya', id: 'nav-about' },
        { href: '#focus',    label: 'Bidang Fokus', id: 'nav-focus' },
        { href: '#skills',   label: 'Skills',       id: 'nav-skills' },
        { href: '#projects', label: 'Project & Dokumen', id: 'nav-projects' },
        { href: '#contact',  label: 'Kontak',       id: 'nav-contact' },
    ]

    return (
        <>
            <nav
                className={`navbar${scrolled ? ' scrolled' : ''}`}
                id="navbar"
                ref={navRef}
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="container">
                    <a href="#hero" className="nav-logo" aria-label="Fawwaz — Back to top" onClick={handleNavLink}>
                        <span className="logo-badge-square">F</span>
                        <span className="nav-logo-text">FAWWAZ</span>
                    </a>

                    <ul className="nav-links" role="list">
                        {navItems.map(item => (
                            <li key={item.id}>
                                <a href={item.href} id={item.id} onClick={handleNavLink}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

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

            {/* Mobile menu */}
            <div
                className={`mobile-menu${menuOpen ? ' open' : ''}`}
                id="mobile-menu"
                aria-label="Mobile navigation"
            >
                {navItems.map(item => (
                    <a key={item.href} href={item.href} className="mobile-nav-link" onClick={handleNavLink}>
                        {item.label}
                    </a>
                ))}
            </div>
        </>
    )
}
