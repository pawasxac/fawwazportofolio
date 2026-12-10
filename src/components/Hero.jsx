import fawwazCutout from '../img/fawwaz-cutout.png'

export default function Hero({ ready }) {
    return (
        <section
            id="hero"
            aria-labelledby="hero-heading"
            className={ready ? 'hero-ready' : ''}
        >
            <div className="container">
                <div className="hero-inner">
                    <div className="hero-eyebrow">
                        <span className="hero-eyebrow-dot" aria-hidden="true"></span>
                        SMK Telkom Sidoarjo · SIJA
                    </div>

                    {/* Centered Portrait Cutout */}
                    <div className="hero-portrait-stage">
                        <div className="hero-portrait-backdrop" aria-hidden="true"></div>
                        <span className="hero-portrait-watermark" aria-hidden="true">
                            Fawwaz
                        </span>
                        <img
                            src={fawwazCutout}
                            alt="Fawwaz portrait from behind wearing a white graphic t-shirt"
                            className="hero-portrait-img"
                            width={671}
                            height={1188}
                        />
                    </div>

                    {/* Intro directly below the image */}
                    <div className="hero-copy">
                        <h1 className="hero-title" id="hero-heading">
                            Hi, I&rsquo;m <em>Fawwaz.</em>
                        </h1>

                        <p className="hero-subtitle">
                            Cloud Engineering &amp; Backend student at{' '}
                            <strong>SMK Telkom Sidoarjo</strong>. I build web
                            backends, configure Linux servers, containerize apps with
                            Docker, and automate deployments.
                        </p>

                        <div className="hero-actions">
                            <a href="#projects" className="btn btn-primary">
                                Explore Projects <span aria-hidden="true">↓</span>
                            </a>
                            <a
                                href="https://github.com/pawasxac"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                            >
                                GitHub ↗
                            </a>
                        </div>

                        <a
                            href="#about"
                            className="hero-scroll-hint"
                            aria-label="Scroll to about section"
                        >
                            <span>Scroll</span>
                            <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
