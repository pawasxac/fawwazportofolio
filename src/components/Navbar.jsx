import { useEffect, useState } from 'react'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 36)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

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
        { href: '#about',    label: 'About' },
        { href: '#focus',    label: 'Focus' },
        { href: '#skills',   label: 'Stack' },
        { href: '#projects', label: 'Projects' },
    ]

    return (
        <>
            <nav
                className={`navbar${scrolled ? ' scrolled' : ''}`}
                id="navbar"
                role="navigation"
                aria-label="Main navigation"
            >
                <div className="container">
                    <a
                        href="#hero"
                        className="nav-logo"
                        aria-label="Fawwaz — Back to top"
                        onClick={handleNavLink}
                    >
                        <span>Fawwaz</span>
                        <span className="nav-logo-dot" aria-hidden="true"></span>
                    </a>

                    <ul className="nav-links" role="list">
                        {navItems.map(item => (
                            <li key={item.href}>
                                <a href={item.href} onClick={handleNavLink}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a href="#contact" className="nav-cta" onClick={handleNavLink}>
                        Get in touch
                    </a>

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
                {[...navItems, { href: '#contact', label: 'Contact' }].map(item => (
                    <a
                        key={item.href}
                        href={item.href}
                        className="mobile-nav-link"
                        onClick={handleNavLink}
                    >
                        {item.label}
                    </a>
                ))}
            </div>
        </>
    )
}
