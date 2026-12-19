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
        href: 'https://www.linkedin.com/in/fawwaz-aryo-setiawan-a77813401/',
        id: 'contact-linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/fawwaz-aryo-setiawan-a77813401',
        external: true,
    },
]

export default function Contact() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="contact"
            className="section-pad"
            aria-labelledby="contact-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="contact-box reveal">
                    <div className="contact-left">
                        <h2 className="contact-heading" id="contact-heading">
                            Let&rsquo;s work together.
                        </h2>
                        <p className="contact-sub">
                            Terbuka untuk diskusi teknis seputar Cloud &amp; DevOps, kolaborasi project,
                            maupun peluang magang.
                        </p>
                    </div>

                    <div className="contact-links-grid">
                        {contactLinks.map(link => (
                            <a
                                key={link.id}
                                href={link.href}
                                id={link.id}
                                className="contact-card-item"
                                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                <div>
                                    <div className="contact-item-label">{link.label}</div>
                                    <div className="contact-item-val">{link.value}</div>
                                </div>
                                <span aria-hidden="true">↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
