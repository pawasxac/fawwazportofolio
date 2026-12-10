import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const facts = [
    { label: 'Name',     value: 'Fawwaz (Pawas)' },
    { label: 'Program',  value: 'SMK Telkom Sidoarjo · SIJA' },
    { label: 'Focus',    value: 'Cloud & Backend Engineering' },
    { label: 'Location', value: 'Sidoarjo, Indonesia' },
    { label: 'GitHub',   value: 'github.com/pawasxac' },
]

export default function About() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="about"
            className="section-pad section-pad-soft"
            aria-labelledby="about-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-header-row">
                    <span className="section-kicker reveal">01 — About</span>
                    <div>
                        <h2 className="section-heading reveal reveal-d1" id="about-heading">
                            Building from local code to <em>production servers.</em>
                        </h2>
                    </div>
                </div>

                <div className="about-layout">
                    <div className="about-prose reveal reveal-d1">
                        <p>
                            I&rsquo;m a SIJA student at SMK Telkom Sidoarjo who cares as much about
                            how an application runs in production as how the code is written.
                        </p>
                        <p>
                            Beyond web development, I spend most of my time inside Linux terminals—setting
                            up Docker containers, configuring Nginx reverse proxies, wiring databases and
                            Redis caches, and automating deployments with GitHub Actions.
                        </p>
                        <p>
                            Every project I work on is documented cleanly from architecture to deployment
                            so the setup stays reproducible and easy to maintain.
                        </p>
                    </div>

                    <dl className="about-facts reveal reveal-d2">
                        {facts.map(item => (
                            <div className="about-fact-row" key={item.label}>
                                <dt className="about-fact-label">{item.label}</dt>
                                <dd className="about-fact-value">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
