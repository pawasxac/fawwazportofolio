import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { projects } from '../data/projects'

export default function Projects({ onOpenModal }) {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="projects"
            className="section-pad"
            aria-labelledby="projects-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-header-row">
                    <span className="section-kicker reveal">04 — Projects</span>
                    <div>
                        <h2 className="section-heading reveal reveal-d1" id="projects-heading">
                            Selected work &amp; <em>documentation.</em>
                        </h2>
                        <p className="section-lead reveal reveal-d2">
                            Dokumentasi teknis implementasi CI/CD pipeline, containerization Docker, dan
                            alur kerja Git.
                        </p>
                    </div>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className={`project-card reveal reveal-d${Math.min(index + 1, 3)}`}
                        >
                            <div>
                                <div className="project-card-top">
                                    <span className="project-tag-badge">Documentation</span>
                                    <span className="project-num">{project.num}</span>
                                </div>

                                <h3 className="project-title">
                                    {project.shortTitle || project.title}
                                </h3>
                                <p className="project-desc">{project.description}</p>
                            </div>

                            <div>
                                <div className="project-techs" aria-label="Technologies">
                                    {project.technologies.slice(0, 4).map(t => (
                                        <span className="pill" key={t}>{t}</span>
                                    ))}
                                    {project.technologies.length > 4 && (
                                        <span className="pill">+{project.technologies.length - 4}</span>
                                    )}
                                </div>

                                <div className="project-actions">
                                    {project.hasDoc && (
                                        <a
                                            href={project.docUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary"
                                            aria-label={`Open Notion documentation for ${project.title}`}
                                        >
                                            Open Notion ↗
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => onOpenModal(index)}
                                        aria-label={`View summary for ${project.title}`}
                                    >
                                        Summary
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
