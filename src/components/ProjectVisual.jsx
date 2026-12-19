/**
 * Clean minimalist preview mockups for projects without web screenshots
 * (styled like clean mini product frames rather than cluttered diagrams).
 */
export default function ProjectVisual({ type }) {
    if (!type) return null

    if (type === 'dtp-backend') {
        return (
            <div className="mini-mockup" aria-label="PT Data Inti Prima Backend API preview">
                <div className="mini-window">
                    <div className="mini-window-dots" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="mini-code-rows">
                        <div className="mini-badge-line">
                            <span className="mini-method">POST</span>
                            <span>/api/work-orders</span>
                        </div>
                        <div className="mini-stat-grid">
                            <div>
                                <small>Database</small>
                                <strong>PostgreSQL</strong>
                            </div>
                            <div>
                                <small>Storage</small>
                                <strong>AWS S3</strong>
                            </div>
                            <div>
                                <small>Deploy</small>
                                <strong>Systemd</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (type === 'siband') {
        return (
            <div className="mini-mockup" aria-label="SiBand Wearable and Cloud API preview">
                <div className="mini-split">
                    <div className="mini-watch-card">
                        <small>XWATCH H4</small>
                        <strong>78 BPM</strong>
                        <span>BLE GATT Sync</span>
                    </div>
                    <div className="mini-window mini-window-sm">
                        <div className="mini-window-dots" aria-hidden="true">
                            <span></span><span></span><span></span>
                        </div>
                        <div className="mini-stat-grid mini-stat-2">
                            <div>
                                <small>Client</small>
                                <strong>Flutter</strong>
                            </div>
                            <div>
                                <small>Backend</small>
                                <strong>Laravel API</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (type === 'sipmbg') {
        return (
            <div className="mini-mockup" aria-label="SIPMBG Cloud Monitoring preview">
                <div className="mini-window">
                    <div className="mini-window-dots" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="mini-code-rows">
                        <div className="mini-badge-line">
                            <span className="mini-method ok">LIVE</span>
                            <span>SIPMBG · Monitoring MBG</span>
                        </div>
                        <div className="mini-stat-grid">
                            <div>
                                <small>Frontend</small>
                                <strong>Vercel</strong>
                            </div>
                            <div>
                                <small>Backend</small>
                                <strong>Railway</strong>
                            </div>
                            <div>
                                <small>DB</small>
                                <strong>SQLite</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (type === 'nexus') {
        return (
            <div className="mini-mockup" aria-label="NEXUS Multi-Agent AI preview">
                <div className="mini-window">
                    <div className="mini-window-dots" aria-hidden="true">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="mini-code-rows">
                        <div className="mini-badge-line">
                            <span className="mini-method dev">MVP</span>
                            <span>LangGraph Multi-Agent</span>
                        </div>
                        <div className="mini-stat-grid">
                            <div>
                                <small>API</small>
                                <strong>FastAPI</strong>
                            </div>
                            <div>
                                <small>Gate</small>
                                <strong>Human Loop</strong>
                            </div>
                            <div>
                                <small>Data</small>
                                <strong>PostgreSQL</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return null
}
