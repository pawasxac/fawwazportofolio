import { useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const focusAreas = [
    {
        num: '01',
        title: 'DevOps & CI/CD Pipelines',
        desc: 'Otomasi build, testing, packaging container, dan deployment menggunakan GitHub Actions agar rilis lebih cepat dan konsisten.',
        tags: ['GitHub Actions', 'Docker Hub', 'CI/CD', 'Deployment Scripts'],
    },
    {
        num: '02',
        title: 'Containerization',
        desc: 'Membungkus aplikasi dan dependensi ke dalam Docker & Docker Compose supaya environment development hingga production berjalan identik.',
        tags: ['Docker', 'Docker Compose', 'Multi-stage Build', 'Volumes & Networks'],
    },
    {
        num: '03',
        title: 'Linux & Server Infrastructure',
        desc: 'Setup server Ubuntu, konfigurasi Nginx reverse proxy, SSH hardening, Cloudflare Tunnel, serta manajemen virtual machine.',
        tags: ['Ubuntu Server', 'Nginx', 'Cloudflare Tunnel', 'Proxmox VE'],
    },
    {
        num: '04',
        title: 'Web & Backend Development',
        desc: 'Membangun layanan backend menggunakan Node.js dan Laravel yang terintegrasi dengan database relasional serta caching Redis.',
        tags: ['Node.js', 'Laravel', 'MySQL / SQLite', 'Redis'],
    },
    {
        num: '05',
        title: 'Version Control & Workflow',
        desc: 'Penerapan Git flow, resolusi merge conflict, commit convention, serta dokumentasi teknis kolaborasi repositori.',
        tags: ['Git CLI', 'GitHub', 'Branching Strategy', 'Technical Docs'],
    },
]

export default function Focus() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="focus"
            className="section-pad"
            aria-labelledby="focus-heading"
            ref={sectionRef}
        >
            <div className="container">
                <div className="section-header-row">
                    <span className="section-kicker reveal">02 — Focus</span>
                    <div>
                        <h2 className="section-heading reveal reveal-d1" id="focus-heading">
                            Areas I work in <em>every day.</em>
                        </h2>
                        <p className="section-lead reveal reveal-d2">
                            Menghubungkan kode aplikasi dengan containerization, infrastruktur server,
                            dan alur deployment otomatis.
                        </p>
                    </div>
                </div>

                <div className="focus-list">
                    {focusAreas.map((area, idx) => (
                        <div
                            className={`focus-row reveal${idx > 0 ? ` reveal-d${Math.min(idx, 3)}` : ''}`}
                            key={area.num}
                        >
                            <span className="focus-num">{area.num}</span>
                            <h3 className="focus-title">{area.title}</h3>
                            <div>
                                <p className="focus-desc">{area.desc}</p>
                                <div className="pill-list">
                                    {area.tags.map(tag => (
                                        <span className="pill" key={tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
