import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, isOpen, onClose }) {
    const closeRef = useRef(null)
    const overlayRef = useRef(null)
    const boxRef = useRef(null)

    // Focus close button when opened
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
            setTimeout(() => closeRef.current?.focus(), 120)
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    // Escape key
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape' && isOpen) onClose()
        }
        document.addEventListener('keydown', handleKey)
        return () => document.removeEventListener('keydown', handleKey)
    }, [isOpen, onClose])

    // Focus trap
    const handleBoxKeyDown = (e) => {
        if (e.key !== 'Tab' || !boxRef.current) return
        const focusable = boxRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusable[0]
        const last  = focusable[focusable.length - 1]
        if (e.shiftKey) {
            if (document.activeElement === first) { e.preventDefault(); last?.focus() }
        } else {
            if (document.activeElement === last) { e.preventDefault(); first?.focus() }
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
            <div className="modal" id="modal-box" ref={boxRef} onKeyDown={handleBoxKeyDown}>
                <button
                    className="modal-close"
                    id="modal-close-btn"
                    aria-label="Tutup detail project"
                    ref={closeRef}
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="modal-num" id="modal-num-el">DOKUMENTASI #{project.num}</div>
                <h2 className="modal-title" id="modal-title-el">{project.title}</h2>
                <p className="modal-desc" id="modal-desc-el">{project.description}</p>

                {project.features && (
                    <div className="modal-section-block">
                        <div className="modal-field-label">Poin Implementasi &amp; Lingkup Kerja</div>
                        <ul className="modal-features-list">
                            {project.features.map((f, i) => (
                                <li key={i}>
                                    <span className="feat-bullet">✔</span> {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="modal-field-label">Teknologi &amp; Tools</div>
                <div className="modal-tags-row" id="modal-tags-el">
                    {project.technologies.map(t => (
                        <span className="tag" key={t}>{t}</span>
                    ))}
                </div>

                <div className="modal-actions-bar">
                    <a
                        href={project.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                    >
                        Buka Tautan Dokumentasi ↗
                    </a>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onClose}
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    )
}
