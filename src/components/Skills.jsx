import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const stackGroups = [
    {
        category: 'Cloud & DevOps',
        items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Docker Hub', 'Cloudflare Tunnel', 'CI/CD'],
    },
    {
        category: 'Infrastructure & Server',
        items: ['Linux (Ubuntu)', 'Nginx Reverse Proxy', 'SSH Management', 'Proxmox VE', 'Networking'],
    },
    {
        category: 'Backend & Web',
        items: ['Node.js', 'PHP', 'Laravel', 'JavaScript', 'HTML5 & CSS3', 'REST API'],
    },
    {
        category: 'Database & Cache',
        items: ['MySQL', 'Redis', 'SQLite', 'Database Migrations'],
    },
    {
        category: 'Tools & Workflow',
        items: ['Git CLI', 'GitHub', 'VS Code', 'Termius', 'YAML', 'Bash Scripting'],
    },
]

export default function Skills() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="skills"
            className="section-pad section-pad-soft"
            aria-labelledby="skills-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-header-row">
                    <span className="section-kicker reveal">03 — Stack</span>
                    <div>
                        <h2 className="section-heading reveal reveal-d1" id="skills-heading">
                            Tools &amp; <em>technologies.</em>
                        </h2>
                        <p className="section-lead reveal reveal-d2">
                            Teknologi yang sehari-hari saya pakai untuk membangun, mengemas, dan
                            menjalankan layanan di server.
                        </p>
                    </div>
                </div>

                <div className="stack-directory">
                    {stackGroups.map((group, idx) => (
                        <div
                            className={`stack-row reveal${idx > 0 ? ` reveal-d${Math.min(idx, 3)}` : ''}`}
                            key={group.category}
                        >
                            <div className="stack-category">{group.category}</div>
                            <div className="stack-items">
                                {group.items.map(item => (
                                    <span className="stack-chip" key={item}>{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
