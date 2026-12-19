import { useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { webProjects, notionDocs, certificates } from '../data/projects'
import ProjectVisual from './ProjectVisual'

const tabs = [
    { id: 'web',          label: 'Web & Cloud',  count: webProjects.length },
    { id: 'notion',       label: 'Notion Docs',  count: notionDocs.length },
    { id: 'certificates', label: 'Certificates', count: certificates.length },
]

export default function Projects({ onOpenModal }) {
    const sectionRef = useRef(null)
    const [activeTab, setActiveTab] = useState('web')

    useScrollReveal(sectionRef, activeTab)

    return (
        <section
            id="projects"
            className="section-pad"
            aria-labelledby="projects-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="projects-topbar">
                    <div>
                        <span className="section-tag reveal">Projects &amp; Archive</span>
                        <h2 className="section-title-left reveal reveal-d1" id="projects-heading">
                            Work, Documentation &amp; Certificates
                        </h2>
                    </div>

                    <div className="segmented-tray reveal reveal-d2" role="tablist" aria-label="Portfolio categories">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activeTab === tab.id}
                                className={`segmented-btn${activeTab === tab.id ? ' active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <span>{tab.label}</span>
                                <span className="segmented-count">{tab.count}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* TAB 1: WEB & CLOUD PROJECTS */}
                {activeTab === 'web' && (
                    <div className="cards-grid-3">
                        {webProjects.map((project, index) => (
                            <article
                                key={project.id}
                                className={`work-card reveal reveal-d${(index % 3) + 1}`}
                            >
                                <div>
                                    <button
                                        type="button"
                                        className="work-thumb"
                                        style={{ backgroundColor: project.tint || '#F1F5F9' }}
                                        onClick={() => onOpenModal(project)}
                                        aria-label={`Open detail for ${project.title}`}
                                    >
                                        {project.image ? (
                                            <img
                                                src={project.image}
                                                alt={project.imageAlt || project.title}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <ProjectVisual type={project.visualType} />
                                        )}
                                    </button>

                                    <div className="work-card-head">
                                        <span className="work-cat-label">{project.badge}</span>
                                        {project.status === 'In Development' && (
                                            <span className="work-badge-dev">On-going</span>
                                        )}
                                    </div>

                                    <h3 className="work-card-title">{project.shortTitle}</h3>
                                    <p className="work-card-desc">{project.description}</p>
                                </div>

                                <div>
                                    <div className="work-tech-row" aria-label="Technologies">
                                        {project.technologies.slice(0, 4).map(t => (
                                            <span className="tech-chip" key={t}>{t}</span>
                                        ))}
                                        {project.technologies.length > 4 && (
                                            <span className="tech-chip tech-chip-more">
                                                +{project.technologies.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    <div className="work-card-footer">
                                        <button
                                            type="button"
                                            className="work-link-primary"
                                            onClick={() => onOpenModal(project)}
                                        >
                                            Detail →
                                        </button>
                                        {project.repoUrl && (
                                            <a
                                                href={project.repoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="work-link-muted"
                                            >
                                                GitHub ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* TAB 2: NOTION DOCUMENTATION */}
                {activeTab === 'notion' && (
                    <div className="cards-grid-3">
                        {notionDocs.map((doc, index) => (
                            <article
                                key={doc.id}
                                className={`work-card reveal reveal-d${(index % 3) + 1}`}
                            >
                                <div>
                                    <div className="notion-thumb" aria-hidden="true">
                                        <span className="notion-thumb-badge">{doc.badge}</span>
                                        <span className="notion-thumb-num">{doc.num}</span>
                                    </div>

                                    <h3 className="work-card-title">{doc.shortTitle}</h3>
                                    <p className="work-card-desc">{doc.description}</p>
                                </div>

                                <div>
                                    <div className="work-tech-row" aria-label="Technologies">
                                        {doc.technologies.slice(0, 4).map(t => (
                                            <span className="tech-chip" key={t}>{t}</span>
                                        ))}
                                        {doc.technologies.length > 4 && (
                                            <span className="tech-chip tech-chip-more">
                                                +{doc.technologies.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    <div className="work-card-footer">
                                        <a
                                            href={doc.docUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="work-link-primary"
                                        >
                                            Open Notion ↗
                                        </a>
                                        <button
                                            type="button"
                                            className="work-link-muted"
                                            onClick={() => onOpenModal(doc)}
                                        >
                                            Summary
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* TAB 3: CERTIFICATES */}
                {activeTab === 'certificates' && (
                    <div className="cards-grid-2">
                        {certificates.map((cert, index) => (
                            <article
                                key={cert.id}
                                className={`work-card reveal reveal-d${(index % 2) + 1}`}
                            >
                                <div>
                                    <button
                                        type="button"
                                        className="work-thumb work-thumb-cert"
                                        onClick={() => onOpenModal(cert)}
                                        aria-label={`Preview ${cert.title}`}
                                    >
                                        <img
                                            src={cert.image}
                                            alt={cert.imageAlt || cert.title}
                                            loading="lazy"
                                        />
                                    </button>

                                    <div className="cert-meta-top">
                                        <span>{cert.issuer}</span>
                                        <span>{cert.year}</span>
                                    </div>
                                    <h3 className="work-card-title">{cert.title}</h3>
                                    <p className="work-card-desc">{cert.description}</p>
                                </div>

                                <div>
                                    <div className="work-card-footer">
                                        <button
                                            type="button"
                                            className="work-link-primary"
                                            onClick={() => onOpenModal(cert)}
                                        >
                                            Detail →
                                        </button>
                                        {cert.credentialUrl && (
                                            <a
                                                href={cert.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="work-link-muted"
                                            >
                                                Verify Credly ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
