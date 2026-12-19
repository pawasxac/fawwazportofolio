import { useEffect, useRef } from 'react'
import ProjectVisual from './ProjectVisual'

export default function ProjectModal({ project, isOpen, onClose }) {
    const closeRef = useRef(null)
    const overlayRef = useRef(null)
    const boxRef = useRef(null)

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
            setTimeout(() => closeRef.current?.focus(), 100)
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape' && isOpen) onClose()
        }
        document.addEventListener('keydown', handleKey)
        return () => document.removeEventListener('keydown', handleKey)
    }, [isOpen, onClose])

    const handleBoxKeyDown = (e) => {
        if (e.key !== 'Tab' || !boxRef.current) return
        const focusable = boxRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault()
                last?.focus()
            }
        } else {
            if (document.activeElement === last) {
                e.preventDefault()
                first?.focus()
            }
        }
    }

    if (!project) return null

    const kickerMap = {
        web: `Web Project #${project.num}`,
        notion: `Notion Documentation #${project.num}`,
        certificate: `Certificate #${project.num}`,
    }

    const kicker = kickerMap[project.kind] || `Documentation #${project.num}`

    return (
        <div
            className={`modal-overlay${isOpen ? ' open' : ''}`}
            id="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title-el"
            aria-hidden={String(!isOpen)}
            ref={overlayRef}
            onClick={e => { if (e.target === overlayRef.current) onClose() }}
        >
            <div
                className="modal-sheet"
                id="modal-box"
                ref={boxRef}
                onKeyDown={handleBoxKeyDown}
            >
                <button
                    className="modal-close"
                    id="modal-close-btn"
                    aria-label="Close project detail"
                    ref={closeRef}
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="modal-kicker-row">
                    <span className="modal-kicker">{kicker}</span>
                    {project.status && (
                        <span
                            className={`project-status-badge${project.status.includes('In Development') ? ' ongoing' : ''
                                }`}
                        >
                            {project.status}
                        </span>
                    )}
                </div>

                <h2 className="modal-title" id="modal-title-el">{project.title}</h2>

                {project.tagline && (
                    <p className="modal-tagline">{project.tagline}</p>
                )}

                {project.contextNote && (
                    <div className="modal-context-note">{project.contextNote}</div>
                )}

                {project.issuer && (
                    <div className="modal-context-note">
                        {project.issuer} · {project.year} · ID: {project.credentialId}
                    </div>
                )}

                {project.image ? (
                    <div className="modal-preview-frame">
                        <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                        />
                    </div>
                ) : (
                    project.visualType && (
                        <div
                            className="modal-preview-frame"
                            style={{ backgroundColor: project.tint || '#F8FAFC' }}
                        >
                            <ProjectVisual type={project.visualType} />
                        </div>
                    )
                )}

                <p className="modal-desc">{project.description}</p>

                {project.modules && (
                    <div style={{ marginBottom: '24px' }}>
                        <div className="modal-sublabel">Core Platform Modules ({project.modules.length})</div>
                        <div className="modal-modules-grid">
                            {project.modules.map((mod, idx) => (
                                <div className="modal-module-item" key={mod}>
                                    <span>{String(idx + 1).padStart(2, '0')}</span>
                                    <span>{mod}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {project.features && (
                    <div>
                        <div className="modal-sublabel">
                            {project.kind === 'web'
                                ? 'Peran & Kontribusi Utama'
                                : project.kind === 'certificate'
                                    ? 'Ringkasan Kompetensi'
                                    : 'Implementation & Scope'}
                        </div>
                        <ul className="modal-features">
                            {project.features.map((f, i) => (
                                <li key={i}>
                                    <span className="modal-feat-check" aria-hidden="true">→</span>
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {project.visualSuggestion && (
                    <div className="modal-visual-note">
                        <strong>Visual Alternatif:</strong> {project.visualSuggestion}
                    </div>
                )}

                <div className="modal-sublabel">Tech Stack &amp; Tools</div>
                <div className="pill-list">
                    {project.technologies.map(t => (
                        <span className="pill" key={t}>{t}</span>
                    ))}
                </div>

                <div className="modal-actions">
                    {project.hasDoc && project.docUrl && (
                        <a
                            href={project.docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Open Notion Docs ↗
                        </a>
                    )}
                    {project.repoUrl && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Open GitHub Repo ↗
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                        >
                            Open Live Site ↗
                        </a>
                    )}
                    {project.credentialUrl && (
                        <a
                            href={project.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Verify Credential ↗
                        </a>
                    )}
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}
