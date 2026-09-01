import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const focusAreas = [
    {
        num: '01',
        title: 'DevOps & CI/CD Pipelines',
        desc: 'Membangun otomasi build, testing, packaging container, dan deployment otomatis menggunakan GitHub Actions untuk mempercepat rilis software dan meminimalisir human error.',
        tags: ['GitHub Actions', 'CI/CD Automation', 'Docker Hub', 'Deployment Script']
    },
    {
        num: '02',
        title: 'Containerization & Portability',
        desc: 'Membungkus aplikasi beserta seluruh dependensinya ke dalam Docker Container dan Docker Compose agar environment development, staging, dan production berjalan 100% konsisten.',
        tags: ['Docker', 'Docker Compose', 'Multi-stage Build', 'Volume & Network']
    },
    {
        num: '03',
        title: 'Cloud & Linux Server Infrastructure',
        desc: 'Setup dan konfigurasi server Linux (Ubuntu), web server reverse proxy (Nginx), SSH hardening, port tunneling (Cloudflare), serta manajemen Virtual Machine.',
        tags: ['Linux / Ubuntu', 'Nginx Reverse Proxy', 'Cloudflare Tunnel', 'Proxmox VE']
    },
    {
        num: '04',
        title: 'Web & Backend Development',
        desc: 'Mengembangkan aplikasi web backend yang handal (Node.js, PHP/Laravel) dengan integrasi database relasional maupun in-memory caching seperti Redis.',
        tags: ['Node.js', 'Laravel', 'MySQL / SQLite', 'Redis Caching']
    },
    {
        num: '05',
        title: 'Version Control & Team Workflow',
        desc: 'Penerapan standard git flow, pengelolaan conflict, commit conventions, dan kolaborasi repositori berbasis GitHub yang rapi dan terorganisir.',
        tags: ['Git CLI', 'Branching Strategy', 'Merge Conflict Resolution', 'Conventional Commits']
    }
]

export default function Focus() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section id="focus" aria-labelledby="focus-heading" ref={sectionRef}>
            <div className="grid-bg-light" aria-hidden="true"></div>
            <div className="container">
                <div className="section-header">
                    <span className="t-section-num reveal" style={{ color: 'rgba(31,21,12,0.45)' }}>02</span>
                    <h2
                        className="section-title reveal reveal-d1"
                        id="focus-heading"
                        style={{ color: 'var(--dark-coffee)' }}
                    >
                        Bidang fokus yang saya tekuni.
                    </h2>
                    <p className="section-subtitle reveal reveal-d2" style={{ color: 'rgba(31,21,12,0.65)' }}>
                        Fokus keahlian saya diarahkan pada interoperabilitas antara kode aplikasi, containerization, dan otomasi deployment cloud.
                    </p>
                </div>

                <div className="focus-cards-grid">
                    {focusAreas.map((area, idx) => (
                        <div
                            className={`focus-card reveal${idx > 0 ? ` reveal-d${Math.min(idx, 3)}` : ''}`}
                            key={area.num}
                        >
                            <div className="focus-card-header">
                                <span className="focus-card-num">{area.num}</span>
                                <h3 className="focus-card-title">{area.title}</h3>
                            </div>
                            <p className="focus-card-desc">{area.desc}</p>
                            <div className="focus-card-tags">
                                {area.tags.map(t => (
                                    <span className="tag tag-light" key={t}>{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
