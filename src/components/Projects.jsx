import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/projects'

export default function Projects({ onOpenModal }) {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="projects" aria-labelledby="projects-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="container">
                <div className="section-header">
                    <span className="t-section-num reveal">04</span>
                    <h2 className="section-title reveal reveal-d1" id="projects-heading">
                        Project &amp; Dokumentasi.
                    </h2>
                    <p className="section-subtitle reveal reveal-d2">
                        Dokumentasi teknis pengerjaan proyek cloud engineering, containerization, dan version control.
                    </p>
                </div>

                {/* 3-Column Compact Grid */}
                <div className="projects-grid-3col">
                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className={`doc-card-compact reveal reveal-d${index + 1}`}
                        >
                            <div className="doc-card-top">
                                <span className="doc-card-badge">Dokumentasi</span>
                                <span className="doc-card-num">{project.num}</span>
                            </div>

                            <h3 className="doc-card-title">{project.title}</h3>
                            <p className="doc-card-desc">{project.description}</p>

                            <div className="doc-card-tags" aria-label="Teknologi">
                                {project.technologies.slice(0, 4).map(t => (
                                    <span className="tag" key={t}>{t}</span>
                                ))}
                                {project.technologies.length > 4 && (
                                    <span className="tag tag-more">+{project.technologies.length - 4}</span>
                                )}
                            </div>

                            <div className="doc-card-actions">
                                {project.hasDoc && (
                                    <a
                                        href={project.docUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-doc-compact"
                                        aria-label={`Buka dokumentasi untuk ${project.title}`}
                                    >
                                        Buka Notion <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-detail-compact"
                                    onClick={() => onOpenModal(index)}
                                    aria-label={`Lihat ringkasan popup ${project.title}`}
                                >
                                    Detail
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
