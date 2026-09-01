import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    const infoItems = [
        { label: 'Name',               value: 'Fawwaz' },
        { label: 'School & Major',     value: 'SMK Telkom Sidoarjo (SIJA)' },
        { label: 'Core Focus',         value: 'Cloud Engineering & Backend Development' },
        { label: 'Key Interests',      value: 'Server Infrastructure & Scalable Web Apps' },
        { label: 'Location',           value: 'Sidoarjo, Indonesia' },
    ]

    return (
        <section id="about" aria-labelledby="about-heading" ref={sectionRef}>
            <div className="container">
                <div className="two-col">
                    {/* Left — Copy / Story */}
                    <div>
                        <div className="section-header">
                            <span className="t-section-num reveal">01</span>
                            <h2 className="section-title reveal reveal-d1" id="about-heading">
                                A little about me.
                            </h2>
                        </div>

                        <div className="about-description">
                            <p className="reveal reveal-d1">
                                I'm a student at <strong>SMK Telkom Sidoarjo</strong>, majoring in <strong>Sistem Informatika, Jaringan, dan Aplikasi (SIJA)</strong>.
                            </p>
                            <p className="reveal reveal-d2">
                                Currently exploring the world of software engineering, I have a strong focus on <strong>cloud engineering</strong> and <strong>backend development</strong>.
                            </p>
                            <p className="reveal reveal-d3">
                                I enjoy building reliable server infrastructures, developing scalable web applications, and turning complex problems into clean, efficient code.
                            </p>
                        </div>

                        <div className="about-decor reveal reveal-d4" aria-hidden="true">
                            <div className="about-decor-line">// student &amp; developer profile</div>
                            <div className="about-decor-line">SMK Telkom Sidoarjo · SIJA → Cloud &amp; Backend Engineering</div>
                            <div className="about-decor-line">focus: cloud infrastructure · containerization · scalable systems</div>
                        </div>
                    </div>

                    {/* Right — Info Grid */}
                    <div>
                        <div className="info-grid">
                            {infoItems.map((item, i) => (
                                <div className={`info-item reveal${i > 0 ? ` reveal-d${Math.min(i, 4)}` : ''}`} key={item.label}>
                                    <div className="info-label">{item.label}</div>
                                    <div className="info-value">{item.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
