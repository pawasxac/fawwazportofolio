import { useEffect, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Hero() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    // Animate metric bars on hero enter
    useEffect(() => {
        const cpuFill = document.getElementById('cpu-fill')
        const memFill = document.getElementById('mem-fill')
        const hero    = document.getElementById('hero')
        if (!cpuFill || !memFill || !hero) return

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReduced) {
            cpuFill.style.width = '72%'
            memFill.style.width = '54%'
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => { cpuFill.style.width = '72%' }, 600)
                        setTimeout(() => { memFill.style.width = '54%' }, 800)
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.3 }
        )
        observer.observe(hero)
        return () => observer.disconnect()
    }, [])

    return (
        <section id="hero" aria-labelledby="hero-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>

            <div className="container">
                {/* Left — Intro & Statement */}
                <div className="hero-content">
                    <div className="hero-label reveal" aria-label="Status role">
                        <span className="hero-label-dot" aria-hidden="true"></span>
                        SMK Telkom Sidoarjo · SIJA
                    </div>

                    <h1 className="hero-title reveal reveal-d1" id="hero-heading">
                        I'm Fawwaz.<br />
                        I build systems,<br />
                        not just <em>websites.</em>
                    </h1>

                    <p className="hero-description reveal reveal-d2">
                        Student at <strong>SMK Telkom Sidoarjo (SIJA)</strong> with a strong focus on 
                        <strong> Cloud Engineering</strong> and <strong>Backend Development</strong>.
                        Building reliable server infrastructures and scalable web systems.
                    </p>

                    <div className="hero-cta reveal reveal-d3">
                        <a href="#projects" className="btn btn-primary" id="hero-cta-projects">
                            View Projects &amp; Docs <span aria-hidden="true">→</span>
                        </a>
                        <a href="https://github.com/pawasxac" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" id="hero-cta-github">
                            GitHub: pawasxac ↗
                        </a>
                    </div>

                    <div className="hero-meta reveal reveal-d4">
                        <span className="hero-meta-item">Sidoarjo, Indonesia</span>
                        <div className="hero-meta-divider" aria-hidden="true"></div>
                        <span className="hero-meta-item">Cloud · DevOps · Backend</span>
                    </div>
                </div>

                {/* Right — System Dashboard Visual */}
                <div className="hero-visual reveal reveal-d2" aria-label="Live system status indicator">
                    <div className="system-dashboard">
                        {/* Header */}
                        <div className="dash-header">
                            <span className="dash-title">System &amp; Pipeline Status</span>
                            <div className="dash-live">
                                <div className="live-dot" aria-hidden="true"></div>
                                LIVE
                            </div>
                        </div>

                        {/* Services */}
                        <div className="services-list" role="list" aria-label="Service statuses">
                            {[
                                { name: 'CI/CD Pipeline',     cls: 'd1', status: 'RUNNING' },
                                { name: 'Docker Engine',      cls: 'd2', status: 'ACTIVE' },
                                { name: 'Node.js Backend',    cls: 'd3', status: 'ONLINE' },
                                { name: 'Linux Server',       cls: 'd4', status: 'HEALTHY' },
                                { name: 'Container Registry', cls: 'd5', status: 'SYNCED' },
                            ].map(svc => (
                                <div className="service-row" role="listitem" key={svc.name}>
                                    <div className="service-info">
                                        <div className={`svc-dot ${svc.cls}`} aria-hidden="true"></div>
                                        <span className="svc-name">{svc.name}</span>
                                    </div>
                                    <span className="svc-status">{svc.status}</span>
                                </div>
                            ))}
                        </div>

                        {/* Metrics */}
                        <div className="metrics" aria-label="System metrics">
                            <div className="metric-item">
                                <div className="metric-row">
                                    <span className="metric-label">CPU LOAD</span>
                                    <span className="metric-val" id="cpu-val">72%</span>
                                </div>
                                <div
                                    className="metric-bar"
                                    role="progressbar"
                                    aria-valuenow="72"
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                    aria-label="CPU usage"
                                >
                                    <div className="metric-fill" id="cpu-fill"></div>
                                </div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-row">
                                    <span className="metric-label">CONTAINER MEMORY</span>
                                    <span className="metric-val" id="mem-val">54%</span>
                                </div>
                                <div
                                    className="metric-bar"
                                    role="progressbar"
                                    aria-valuenow="54"
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                    aria-label="Memory usage"
                                >
                                    <div className="metric-fill" id="mem-fill"></div>
                                </div>
                            </div>
                        </div>

                        {/* Footer status */}
                        <div className="dash-footer">
                            <span className="dash-status-label">Environment</span>
                            <span className="dash-status-val">Production Ready</span>
                        </div>

                        {/* Terminal snippet */}
                        <div className="terminal-mini" aria-label="Terminal output snippet">
                            <div className="t-line">
                                <span className="t-prompt">$</span>
                                <span className="t-cmd"> git push origin main</span>
                            </div>
                            <div className="t-line">
                                <span className="t-ok">✔ GitHub Actions workflow triggered</span>
                            </div>
                            <div className="t-line">
                                <span className="t-prompt">$</span>
                                <span className="t-cmd"> docker compose up -d --build</span>
                            </div>
                            <div className="t-line">
                                <span className="t-ok">→ BUILD &amp; DEPLOY SUCCESS</span>
                                <span className="cursor-blink" aria-hidden="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll hint */}
            <div className="scroll-indicator" aria-hidden="true">
                <span className="scroll-indicator-text">Scroll to explore</span>
                <span className="scroll-arrow">↓</span>
            </div>
        </section>
    )
}
