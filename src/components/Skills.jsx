import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const skillCategories = [
    {
        category: 'Cloud & DevOps',
        delay: '',
        tags: ['Docker', 'Docker Compose', 'GitHub Actions', 'Docker Hub', 'Cloudflare Tunnel', 'CI/CD Pipelines'],
    },
    {
        category: 'Infrastruktur & Server',
        delay: 'reveal-d1',
        tags: ['Linux (Ubuntu)', 'Nginx Reverse Proxy', 'SSH Management', 'Proxmox VE', 'Virtualization', 'Networking'],
    },
    {
        category: 'Development & Backend',
        delay: 'reveal-d2',
        tags: ['Node.js', 'PHP', 'Laravel', 'JavaScript', 'HTML5 & CSS3', 'REST API'],
    },
    {
        category: 'Database & Caching',
        delay: 'reveal-d1',
        tags: ['MySQL', 'Redis Caching', 'SQLite', 'Database Migrations'],
    },
    {
        category: 'Tools & Workflow',
        delay: 'reveal-d3',
        tags: ['Git CLI', 'GitHub', 'VS Code', 'Termius', 'YAML Configuration', 'Bash Scripting'],
    },
]

export default function Skills() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="skills" aria-labelledby="skills-heading" ref={sectionRef}>
            <div className="grid-bg" aria-hidden="true"></div>
            <div className="container">
                <div className="section-header">
                    <span className="t-section-num reveal">03</span>
                    <h2 className="section-title reveal reveal-d1" id="skills-heading">
                        Tools &amp; Teknologi.
                    </h2>
                    <p className="section-subtitle reveal reveal-d2">
                        Perangkat dan teknologi yang saya gunakan sehari-hari untuk mendesain, membangun, mengkontainerisasi, dan mendeploy aplikasi.
                    </p>
                </div>

                <div className="skills-grid">
                    {skillCategories.map(group => (
                        <div className={`skill-group reveal ${group.delay}`.trim()} key={group.category}>
                            <div className="skill-group-label">{group.category}</div>
                            <div className="skills-tags">
                                {group.tags.map(tag => (
                                    <span className="tag" tabIndex={0} key={tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
