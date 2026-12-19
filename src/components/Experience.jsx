import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { workExperiences, educations } from '../data/projects'

export default function Experience() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="experience"
            className="section-pad"
            aria-labelledby="experience-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-head-split">
                    <div>
                        <span className="section-tag reveal">Background</span>
                        <h2 className="section-title-left reveal reveal-d1" id="experience-heading">
                            Experience &amp; Education
                        </h2>
                    </div>
                    <p className="section-desc-right reveal reveal-d1">
                        Pengalaman magang di industri serta pendidikan formal di bidang infrastruktur jaringan dan sistem informasi.
                    </p>
                </div>

                <div className="exp-edu-grid">
                    {/* Work Experience Column */}
                    <div className="exp-col">
                        <div className="exp-col-label reveal">Work Experience</div>

                        {workExperiences.map((item, idx) => (
                            <article
                                key={item.id}
                                className={`bg-card reveal reveal-d${idx + 1}`}
                            >
                                <div className="bg-card-header">
                                    <div className="exp-logo-box">
                                        {item.logo ? (
                                            <img src={item.logo} alt={item.logoAlt || item.company} />
                                        ) : (
                                            <span style={{ color: item.accentColor }} aria-hidden="true">
                                                {item.shortMark}
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="exp-role">{item.role}</h3>
                                        <div className="exp-company">{item.company}</div>
                                        <div className="exp-submeta">
                                            <span>{item.duration}</span>
                                            <span aria-hidden="true">·</span>
                                            <span>{item.location}</span>
                                            <span aria-hidden="true">·</span>
                                            <span>{item.type}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-card-body">
                                    <div className="exp-contrib-label">Key Contributions</div>
                                    <ul className="exp-contrib-list">
                                        {item.contributions.map((c, i) => (
                                            <li key={i}>{c}</li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Education Column */}
                    <div className="exp-col">
                        <div className="exp-col-label reveal">Education</div>

                        {educations.map((edu, idx) => (
                            <article
                                key={edu.id}
                                className={`bg-card reveal reveal-d${idx + 1}`}
                            >
                                <div className="bg-card-header">
                                    <div className="exp-logo-box">
                                        {edu.logo ? (
                                            <img src={edu.logo} alt={edu.logoAlt || edu.school} />
                                        ) : (
                                            <span style={{ color: edu.accentColor }} aria-hidden="true">
                                                {edu.shortMark}
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="exp-role">{edu.school}</h3>
                                        <div className="exp-degree">{edu.degree}</div>
                                        <div className="exp-submeta">
                                            <span>{edu.duration}</span>
                                            <span aria-hidden="true">·</span>
                                            <span>{edu.location}</span>
                                        </div>
                                    </div>
                                </div>

                                {edu.highlights && (
                                    <div className="bg-card-body">
                                        <div className="exp-contrib-label">Focus Areas</div>
                                        <ul className="exp-contrib-list">
                                            {edu.highlights.map((h, i) => (
                                                <li key={i}>{h}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
