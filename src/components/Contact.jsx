import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactLinks = [
    {
        href: 'https://github.com/pawasxac',
        id: 'contact-github',
        label: 'GitHub Profile',
        value: 'github.com/pawasxac',
        aria: 'GitHub Profile — pawasxac',
        external: true,
    },
    {
        href: 'https://linkedin.com/in/pawas',
        id: 'contact-linkedin',
        label: 'LinkedIn Profile',
        value: 'linkedin.com/in/pawas',
        aria: 'LinkedIn Profile — Pawas',
        external: true,
    },
    {
        href: 'mailto:fawwazsetiawan02@gmail.com',
        id: 'contact-email',
        label: 'Email Langsung',
        value: 'fawwazsetiawan02@gmail.com',
        aria: 'Email Address — fawwazsetiawan02@gmail.com',
        external: false,
    },
]

export default function Contact() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="contact" aria-labelledby="contact-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="container">
                <div className="two-col" style={{ alignItems: 'center' }}>
                    {/* Left — Content */}
                    <div>
                        <div className="section-header" style={{ marginBottom: '24px' }}>
                            <span className="t-section-num reveal">05</span>
                            <h2 className="contact-heading reveal reveal-d1" id="contact-heading">
                                Have a project<br />in mind?<br />Let's build something.
                            </h2>
                        </div>
                        <p className="contact-subheading reveal reveal-d2">
                            Saya terbuka untuk diskusi teknis, kolaborasi proyek seputar Cloud &amp; DevOps, maupun peluang magang / pekerjaan.
                        </p>

                        <div className="contact-links reveal reveal-d3">
                            {contactLinks.map(link => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className="contact-link"
                                    id={link.id}
                                    aria-label={link.aria}
                                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                >
                                    <div>
                                        <div className="contact-link-label">{link.label}</div>
                                        <div className="contact-link-val">{link.value}</div>
                                    </div>
                                    <span className="contact-arrow" aria-hidden="true">↗</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right — Decorative flow */}
                    <div className="contact-visual reveal reveal-d2" aria-hidden="true">
                        <div className="contact-flow">
                            {['PLAN & CODE', 'DOCKERIZE', 'CI/CD PIPELINE', 'SERVER DEPLOY'].map((node) => (
                                <div key={node} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <div className="cf-node">{node}</div>
                                    <div className="cf-connector"></div>
                                </div>
                            ))}
                            <div className="cf-node accent">PRODUCTION READY</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
