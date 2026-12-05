import Link from 'next/link';

interface SiteFooterProps {
    note?: string;
}

export default function SiteFooter({ note = 'Healthcare coordination, built around people.' }: SiteFooterProps) {
    return (
        <footer className="site-footer">
            <div className="footer-grid">
                <div className="footer-about">
                    <Link className="brand footer-brand" href="/" aria-label="Medicative home">
                        <span className="brand-mark" aria-hidden="true">M</span>
                        <span>medicative<span className="brand-period">.</span></span>
                    </Link>
                    <p className="footer-summary">
                        {note} Connecting participating hospitals outside Dhaka with transparent provider directories and human-confirmed coordination.
                    </p>
                    <p className="footer-hours">
                        Support email: <a href="mailto:support@medicative.org">support@medicative.org</a> · Sat–Thu, 8:00 AM – 10:00 PM
                    </p>
                </div>

                <div className="footer-helpline">
                    <span className="footer-kicker">TOLL-FREE CARE HELPLINE</span>
                    <a className="toll-free-link" href="tel:+8808000000100">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <span>0800-000-0100</span>
                    </a>
                    <p className="footer-emergency">
                        Toll-free care navigation assistance. For urgent medical emergencies, dial <strong>999</strong> or contact the nearest hospital directly.
                    </p>
                </div>

                <div className="footer-links-col">
                    <span className="footer-kicker">PATIENT SERVICES</span>
                    <nav className="footer-nav" aria-label="Footer patient links">
                        <Link href="/">Find care</Link>
                        <Link href="/navigator/">AI Navigator</Link>
                        <Link href="/laboratories/">Laboratories</Link>
                        <Link href="/blood/">Blood services</Link>
                        <Link href="/beds/">Beds</Link>
                        <Link href="/pharmacy/">Pharmacy</Link>
                    </nav>
                </div>

                <div className="footer-links-col">
                    <span className="footer-kicker">TRUST &amp; HOSPITALS</span>
                    <nav className="footer-nav" aria-label="Footer network links">
                        <Link href="/ambulances/">Ambulances</Link>
                        <Link href="/education/">Health &amp; Safety</Link>
                        <Link href="/feedback/">Feedback &amp; reviews</Link>
                        <Link href="/staff/login/">For hospitals (Staff)</Link>
                    </nav>
                </div>
            </div>

            <div className="footer-bottom">
                <span>All bookings and clinical services require confirmation by the responsible hospital.</span>
                <nav className="footer-legal" aria-label="Legal links">
                    <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
                    <span aria-hidden="true">·</span>
                    <Link href="/privacy-policy/">Privacy Policy</Link>
                </nav>
                <span className="footer-location">BANGLADESH <span>·</span> CARE NETWORK</span>
            </div>
        </footer>
    );
}
