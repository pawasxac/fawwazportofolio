import { useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const principles = [
    {
        title: 'Containerized & Reproducible',
        desc: 'Membungkus aplikasi dan dependensi ke dalam Docker & Compose agar environment dev dan produksi berjalan identik.',
        color: '#2563EB',
        bg: '#EFF6FF',
        icon: 'box',
    },
    {
        title: 'Automated Delivery (CI/CD)',
        desc: 'Mengotomasi proses build, testing, dan deploy ke Linux VM melalui GitHub Actions tanpa intervensi manual.',
        color: '#059669',
        bg: '#ECFDF5',
        icon: 'flow',
    },
    {
        title: 'Linux & Server Reliability',
        desc: 'Mengelola Nginx reverse proxy, layanan systemd, Redis caching, serta konfigurasi environment produksi yang aman.',
        color: '#D97706',
        bg: '#FFFBEB',
        icon: 'server',
    },
    {
        title: 'Scalable Data & API Design',
        desc: 'Menghubungkan backend REST API (Node.js, Laravel, FastAPI) dengan PostgreSQL dan cloud object storage seperti AWS S3.',
        color: '#7C3AED',
        bg: '#F5F3FF',
        icon: 'db',
    },
]

function FocusIcon({ type }) {
    switch (type) {
        case 'box':
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
            )
        case 'flow':
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="18" cy="18" r="3" />
                    <circle cx="6" cy="6" r="3" />
                    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
                    <line x1="6" y1="9" x2="6" y2="21" />
                </svg>
            )
        case 'server':
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                    <line x1="6" y1="6" x2="6.01" y2="6" />
                    <line x1="6" y1="18" x2="6.01" y2="18" />
                </svg>
            )
        default:
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                </svg>
            )
    }
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const stackGroups = [
    {
        group: 'Cloud, Infra & CI/CD',
        items: [
            { name: 'Docker',         color: '#2496ED', short: 'DK', icon: `${DEVICON}/docker/docker-original.svg` },
            { name: 'Ubuntu Linux',   color: '#E95420', short: 'UB', icon: `${DEVICON}/ubuntu/ubuntu-original.svg` },
            { name: 'Nginx',          color: '#009639', short: 'NG', icon: `${DEVICON}/nginx/nginx-original.svg` },
            { name: 'GitHub Actions', color: '#0F172A', short: 'GA', icon: `${DEVICON}/githubactions/githubactions-original.svg` },
            { name: 'Cloudflare',     color: '#F38020', short: 'CF', icon: `${DEVICON}/cloudflare/cloudflare-original.svg` },
            { name: 'Git',            color: '#F05032', short: 'GT', icon: `${DEVICON}/git/git-original.svg` },
        ],
    },
    {
        group: 'Backend & Database',
        items: [
            { name: 'Node.js',    color: '#339933', short: 'NJ',  icon: `${DEVICON}/nodejs/nodejs-original.svg` },
            { name: 'Laravel',    color: '#FF2D20', short: 'LV',  icon: `${DEVICON}/laravel/laravel-original.svg` },
            { name: 'Python',     color: '#3776AB', short: 'PY',  icon: `${DEVICON}/python/python-original.svg` },
            { name: 'PostgreSQL', color: '#336791', short: 'PG',  icon: `${DEVICON}/postgresql/postgresql-original.svg` },
            { name: 'Redis',      color: '#DC382D', short: 'RD',  icon: `${DEVICON}/redis/redis-original.svg` },
            { name: 'MySQL',      color: '#00758F', short: 'SQL', icon: `${DEVICON}/mysql/mysql-original.svg` },
        ],
    },
    {
        group: 'Web & UI',
        items: [
            { name: 'React',        color: '#0EA5E9', short: 'RE', icon: `${DEVICON}/react/react-original.svg` },
            { name: 'Next.js',      color: '#0F172A', short: 'NX', icon: `${DEVICON}/nextjs/nextjs-original.svg` },
            { name: 'TypeScript',   color: '#3178C6', short: 'TS', icon: `${DEVICON}/typescript/typescript-original.svg` },
            { name: 'JavaScript',   color: '#EAB308', short: 'JS', icon: `${DEVICON}/javascript/javascript-original.svg` },
            { name: 'Tailwind CSS', color: '#06B6D4', short: 'TW', icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
            { name: 'HTML5',        color: '#E34F26', short: 'H5', icon: `${DEVICON}/html5/html5-original.svg` },
        ],
    },
]

function TechTile({ item }) {
    const [imgFailed, setImgFailed] = useState(false)

    return (
        <div className="toolkit-tile">
            <span className="toolkit-icon-box">
                {!imgFailed ? (
                    <img
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                    />
                ) : (
                    <span className="toolkit-glyph" style={{ color: item.color }}>
                        {item.short}
                    </span>
                )}
            </span>
            <span className="toolkit-name">{item.name}</span>
        </div>
    )
}

export default function Principals() {
    const sectionRef = useRef(null)
    useScrollReveal(sectionRef)

    return (
        <section
            id="principles"
            className="section-pad principles-section"
            aria-labelledby="principles-heading"
            ref={sectionRef}
        >
            <div className="container">
                {/* Original Bento Principles */}
                <div className="section-head-split">
                    <div>
                        <span className="section-tag reveal">Engineering Focus</span>
                        <h2 className="section-title-left reveal reveal-d1" id="principles-heading">
                            How I build &amp; ship systems.
                        </h2>
                    </div>
                    <p className="section-desc-right reveal reveal-d1">
                        Menggabungkan pengembangan backend yang bersih dengan otomasi infrastruktur,
                        containerization, dan pipeline deployment yang dapat direproduksi.
                    </p>
                </div>

                <div className="principles-bento">
                    {principles.map((item, idx) => (
                        <article
                            key={item.title}
                            className={`bento-card reveal reveal-d${(idx % 2) + 1}`}
                        >
                            <div
                                className="bento-icon"
                                style={{ color: item.color, backgroundColor: item.bg }}
                                aria-hidden="true"
                            >
                                <FocusIcon type={item.icon} />
                            </div>
                            <h3 className="bento-title">{item.title}</h3>
                            <p className="bento-desc">{item.desc}</p>
                        </article>
                    ))}
                </div>

                {/* Categorized Toolkit Grid */}
                <div className="toolkit-wrap">
                    <div className="toolkit-header reveal">
                        <h3 className="toolkit-heading">Tech Stack &amp; Tools</h3>
                        <span className="toolkit-sub">
                            Perangkat yang sehari-hari digunakan untuk membangun, mengemas, dan mendeploy sistem.
                        </span>
                    </div>

                    <div className="toolkit-groups">
                        {stackGroups.map((group, idx) => (
                            <div
                                key={group.group}
                                className={`toolkit-group-card reveal reveal-d${idx + 1}`}
                            >
                                <div className="toolkit-group-label">{group.group}</div>
                                <div className="toolkit-tiles-grid">
                                    {group.items.map(item => (
                                        <TechTile item={item} key={item.name} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
