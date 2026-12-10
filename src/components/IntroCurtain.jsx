import { useEffect, useState } from 'react'

export default function IntroCurtain({ onReady }) {
    const [phase, setPhase] = useState('enter') // 'enter' -> 'exit' -> 'done'

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduced) {
            setPhase('done')
            onReady?.()
            return
        }

        const exitTimer = setTimeout(() => {
            setPhase('exit')
            onReady?.()
        }, 950)

        const doneTimer = setTimeout(() => {
            setPhase('done')
        }, 1800)

        return () => {
            clearTimeout(exitTimer)
            clearTimeout(doneTimer)
        }
    }, [onReady])

    if (phase === 'done') return null

    const handleSkip = () => {
        setPhase('exit')
        onReady?.()
        setTimeout(() => setPhase('done'), 850)
    }

    return (
        <div
            className={`intro-curtain${phase === 'exit' ? ' exit' : ''}`}
            onClick={handleSkip}
            aria-hidden="true"
        >
            <div className="intro-wordmark">
                <span className="intro-wordmark-text">Fawwaz</span>
                <span className="intro-wordmark-dot"></span>
            </div>
            <div className="intro-line-track">
                <div className="intro-line-fill"></div>
            </div>
            <span className="intro-sub">Cloud &amp; Backend · Portfolio</span>
        </div>
    )
}

