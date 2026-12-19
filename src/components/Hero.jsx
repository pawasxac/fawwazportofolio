import fawwazCutout from '../img/fawwaz-cutout.png'

export default function Hero({ ready }) {
    return (
        <section
            id="hero"
            aria-labelledby="hero-heading"
            className={ready ? 'hero-ready' : ''}
        >
            <div className="hero-grid-veil" aria-hidden="true"></div>

            <div className="container">
                <div className="hero-inner">
                    <div className="hero-status-pill">
                        <span className="hero-status-dot" aria-hidden="true"></span>
                        <span>Cloud &amp; DevOps Engineer · Sidoarjo, ID</span>
                    </div>

                    {/* Centered Portrait Composition */}
                    <div className="hero-stage">
                        <div className="hero-orbit-ring" aria-hidden="true"></div>
                        <div className="hero-portrait-halo" aria-hidden="true"></div>

                        {/* Floating Context Badges (Desktop) */}
                        <div className="hero-float hero-float-left" aria-hidden="true">
                            <span className="hero-float-icon blue">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                                </svg>
                            </span>
                            <div>
                                <strong>Cloud &amp; Linux VM</strong>
                                <small>Ubuntu · Nginx · S3</small>
                            </div>
                        </div>

                        <div className="hero-float hero-float-right" aria-hidden="true">
                            <span className="hero-float-icon dark">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="16 18 22 12 16 6" />
                                    <polyline points="8 6 2 12 8 18" />
                                </svg>
                            </span>
                            <div>
                                <strong>CI/CD &amp; Docker</strong>
                                <small>GitHub Actions · Redis</small>
                            </div>
                        </div>

                        <img
                            src={fawwazCutout}
                            alt="Fawwaz portrait"
                            className="hero-portrait-img"
                            width={671}
                            height={1188}
                        />
                    </div>

                    {/* Intro directly below the portrait */}
                    <div className="hero-copy">
                        <h1 className="hero-title" id="hero-heading">
                            Hi, I&rsquo;m Fawwaz.
                        </h1>

                        <p className="hero-subtitle">
                            SIJA student at <strong>SMK Telkom Sidoarjo</strong> focused on{' '}
                            <strong>Cloud Infrastructure</strong>, <strong>Containerization</strong>,
                            and automated <strong>CI/CD Pipelines</strong> that ship web systems reliably
                            from local code to production servers.
                        </p>

                        <div className="hero-actions">
                            <a href="#projects" className="btn btn-primary">
                                Explore Projects
                            </a>
                            <a href="#experience" className="btn btn-secondary">
                                Work Experience
                            </a>
                            <a
                                href="https://github.com/pawasxac"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                            >
                                GitHub ↗
                            </a>
                        </div>

                        <div className="hero-highlights">
                            <span>Linux &amp; VM Deployment</span>
                            <span className="hero-hl-sep" aria-hidden="true">·</span>
                            <span>Docker &amp; Compose</span>
                            <span className="hero-hl-sep" aria-hidden="true">·</span>
                            <span>Backend REST API</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
