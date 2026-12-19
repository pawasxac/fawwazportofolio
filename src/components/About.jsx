import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const stackItems = [
    'Docker & Compose',
    'GitHub Actions',
    'Linux (Ubuntu)',
    'Nginx',
    'Node.js / Express',
    'PostgreSQL',
    'Redis',
    'Laravel',
    'React / Next.js',
    'AWS S3',
    'Cloudflare Tunnel',
    'Git CLI',
]

export default function About() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="about"
            className="section-pad"
            aria-labelledby="about-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="about-card reveal">
                    <div className="about-grid">
                        <div>
                            <h2 className="about-title" id="about-heading">
                                About Me
                            </h2>
                            <p className="about-text">
                                I&rsquo;m Fawwaz, a Cloud Computing &amp; SIJA student at{' '}
                                <strong>SMK Telkom Sidoarjo</strong>. Beyond writing application
                                code, I focus on Linux server provisioning, Docker containerization,
                                CI/CD pipelines, and cloud deployment workflows that take apps from
                                local development to reliable production.
                            </p>
                        </div>

                        <div>
                            <div className="about-stack-label">Core Cloud &amp; DevOps Stack</div>
                            <div className="about-stack-pills">
                                {stackItems.map(item => (
                                    <span className="tech-chip" key={item}>{item}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
