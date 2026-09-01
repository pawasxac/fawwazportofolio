import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const timelineItems = [
    { stage: 'Stage 01', title: 'Web Development' },
    { stage: 'Stage 02', title: 'PHP & Laravel' },
    { stage: 'Stage 03', title: 'Database' },
    { stage: 'Stage 04', title: 'Linux & Server' },
    { stage: 'Stage 05', title: 'Docker' },
    { stage: 'Stage 06', title: 'Redis' },
    { stage: 'Stage 07', title: 'CI/CD' },
    { stage: 'Stage 08', title: 'Cloud Infrastructure' },
]

const clusterRows = [
    [{ label: 'CLOUD', highlight: true }],
    [{ label: 'SERVER' }, { label: 'DOCKER' }, { label: 'NETWORK' }],
    [{ label: 'NGINX' }, { label: 'REDIS' }, { label: 'CLOUDFLARE' }],
    [{ label: 'LARAVEL' }, { label: 'MYSQL' }],
]

export default function Journey() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="journey" aria-labelledby="journey-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="container">
                <div className="two-col">
                    {/* Left — Header + cluster visual */}
                    <div>
                        <div className="section-header">
                            <span className="t-section-num reveal">06</span>
                            <h2 className="section-title reveal reveal-d1" id="journey-heading">
                                My learning<br />journey.
                            </h2>
                            <p className="section-subtitle reveal reveal-d2">
                                From writing my first line of HTML to deploying
                                infrastructure — a path built on curiosity.
                            </p>
                        </div>

                        {/* Cloud architecture cluster */}
                        <div className="arch-cluster reveal reveal-d3" aria-hidden="true">
                            <div className="arch-cluster-label">Cloud Architecture</div>
                            {clusterRows.map((row, ri) => (
                                <div className="arch-cluster-row" key={ri}>
                                    {row.map(node => (
                                        <div
                                            className={`arch-cluster-node${node.highlight ? ' highlight' : ''}`}
                                            key={node.label}
                                        >
                                            {node.label}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Timeline */}
                    <div>
                        <div className="timeline" role="list" aria-label="Learning journey timeline">
                            {timelineItems.map((item, i) => (
                                <div
                                    className={`tl-item reveal${i > 0 ? ` reveal-d${Math.min(i, 4)}` : ''}`}
                                    role="listitem"
                                    key={item.stage}
                                >
                                    <div className="tl-dot" aria-hidden="true"></div>
                                    <div className="tl-card">
                                        <div className="tl-stage">{item.stage}</div>
                                        <div className="tl-title">{item.title}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
