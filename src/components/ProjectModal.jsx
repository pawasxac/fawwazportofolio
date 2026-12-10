import { useEffect, useRef } from 'react'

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

                <div className="modal-kicker">Documentation #{project.num}</div>
                <h2 className="modal-title" id="modal-title-el">{project.title}</h2>
                <p className="modal-desc">{project.description}</p>

                {project.features && (
                    <div>
                        <div className="modal-sublabel">Implementation &amp; Scope</div>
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

                <div className="modal-sublabel">Technologies</div>
                <div className="pill-list">
                    {project.technologies.map(t => (
                        <span className="pill" key={t}>{t}</span>
                    ))}
                </div>

                <div className="modal-actions">
                    {project.hasDoc && (
                        <a
                            href={project.docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            Open Notion Docs ↗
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
