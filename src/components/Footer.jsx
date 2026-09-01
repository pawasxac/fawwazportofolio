export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="logo-badge-square">F</span>
                        <span>FAWWAZ</span>
                    </div>
                    <div className="footer-tagline">Cloud Engineering · Backend · Infrastructure</div>
                </div>

                <div>
                    <div className="footer-copy">© 2026 FAWWAZ — SMK Telkom Sidoarjo (SIJA)</div>
                    <div className="footer-built">Built with curiosity &amp; precision.</div>
                </div>

                <nav className="footer-socials" aria-label="Social links in footer">
                    <a
                        href="https://github.com/pawasxac"
                        className="footer-social"
                        id="footer-github"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://linkedin.com/in/pawas"
                        className="footer-social"
                        id="footer-linkedin"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="mailto:fawwazsetiawan02@gmail.com"
                        className="footer-social"
                        id="footer-email"
                    >
                        Email
                    </a>
                </nav>
            </div>
        </footer>
    )
}
