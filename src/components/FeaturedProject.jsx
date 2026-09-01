import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const archNodes = [
    { label: 'GitHub',        highlight: false },
    { label: 'GitHub Actions', highlight: false },
    { label: 'Docker Build',  highlight: false },
    { label: 'Docker Hub',    highlight: false },
    { label: 'Ubuntu Server', highlight: false },
    { label: 'Nginx',         highlight: false },
    { label: 'Laravel App',   highlight: true },
]

const splitNodes = [
    { label: 'MySQL' },
    { label: 'Redis' },
]

export default function FeaturedProject({ onOpenModal }) {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="featured" aria-labelledby="featured-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="container">
                <div className="section-header">
                    <span className="t-section-num reveal">04</span>
                    <h2 className="section-title reveal reveal-d1" id="featured-heading">
                        Built from code to cloud.
                    </h2>
                </div>

                <div className="featured-card reveal reveal-d1">
                    {/* Left — Content */}
                    <div className="featured-content">
                        <div className="featured-badge" aria-label="Featured project badge">
                            ★ Featured Project
                        </div>
                        <h3 className="featured-title">
                            Full-Stack Cloud<br />Deployment
                        </h3>
                        <p className="featured-description">
                            An end-to-end deployment environment combining application development,
                            containerization, caching, CI/CD, web server configuration,
                            and cloud networking.
                        </p>
                        <div className="featured-stack" aria-label="Technologies used">
                            {['Laravel', 'Docker', 'MySQL', 'Redis', 'Nginx', 'GitHub Actions', 'Docker Hub', 'Cloudflare', 'Ubuntu'].map(t => (
                                <span className="tag" key={t}>{t}</span>
                            ))}
                        </div>
                        <button
                            className="btn btn-primary"
                            id="featured-detail-btn"
                            onClick={() => onOpenModal(9)}
                            aria-label="View details for Full-Stack Cloud Deployment"
                        >
                            View Details <span aria-hidden="true">→</span>
                        </button>
                    </div>

                    {/* Right — Architecture Diagram */}
                    <div className="arch-diagram" aria-label="CI/CD deployment architecture diagram">
                        <div className="arch-label">Deployment Architecture</div>
                        <div className="arch-flow">
                            {archNodes.map((node, i) => (
                                <>
                                    <div
                                        className={`arch-node${node.highlight ? ' highlight' : ''}`}
                                        key={node.label}
                                    >
                                        {node.label}
                                    </div>
                                    {i < archNodes.length - 1 && (
                                        <div className="arch-connector" aria-hidden="true"></div>
                                    )}
                                </>
                            ))}

                            {/* Split branch MySQL / Redis */}
                            <div className="arch-connector" aria-hidden="true"></div>
                            <div className="arch-split-row" aria-label="Database and cache branches">
                                {splitNodes.map(n => (
                                    <div className="arch-branch" key={n.label}>
                                        <div className="arch-branch-line" aria-hidden="true"></div>
                                        <div className="arch-node" style={{ minWidth: '88px', fontSize: '.6rem', padding: '6px 10px' }}>
                                            {n.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="arch-connector" aria-hidden="true"></div>
                            <div className="arch-node">Cloudflare</div>
                            <div className="arch-connector" aria-hidden="true"></div>
                            <div className="arch-node highlight">Public Website</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
