import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactLinks = [
    {
        href: 'mailto:fawwazsetiawan02@gmail.com',
        id: 'contact-email',
        label: 'Email',
        value: 'fawwazsetiawan02@gmail.com',
        external: false,
    },
    {
        href: 'https://github.com/pawasxac',
        id: 'contact-github',
        label: 'GitHub',
        value: 'github.com/pawasxac',
        external: true,
    },
    {
        href: 'https://linkedin.com/in/pawas',
        id: 'contact-linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/pawas',
        external: true,
    },
]

export default function Contact() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="contact"
            className="section-pad section-pad-soft"
            aria-labelledby="contact-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="contact-layout">
                    <div>
                        <span className="section-kicker reveal" style={{ display: 'block', marginBottom: '16px' }}>
                            05 — Contact
                        </span>
                        <h2 className="contact-heading reveal reveal-d1" id="contact-heading">
                            Let&rsquo;s build something <em>solid.</em>
                        </h2>
                        <p className="contact-sub reveal reveal-d2">
                            Terbuka untuk diskusi teknis seputar Cloud &amp; DevOps, kolaborasi project,
                            maupun peluang magang dan pekerjaan.
                        </p>
                    </div>

                    <div className="contact-list reveal reveal-d2">
                        {contactLinks.map(link => (
                            <a
                                key={link.id}
                                href={link.href}
                                id={link.id}
                                className="contact-row"
                                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                <div>
                                    <div className="contact-row-label">{link.label}</div>
                                    <div className="contact-row-val">{link.value}</div>
                                </div>
                                <span className="contact-row-arrow" aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
