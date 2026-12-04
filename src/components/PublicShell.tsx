'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import SiteFooter from './SiteFooter';

export type PublicNavKey =
    | 'directory'
    | 'navigator'
    | 'labs'
    | 'blood'
    | 'ambulances'
    | 'beds'
    | 'pharmacy'
    | 'education'
    | 'feedback'
    | 'staff-login'
    | '';

interface PublicShellProps {
    active?: PublicNavKey;
    mainClassName?: string;
    children: React.ReactNode;
}

export default function PublicShell({ active = '', mainClassName = '', children }: PublicShellProps) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const mainRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!drawerOpen) {
            document.body.classList.remove('drawer-open');
            return;
        }
        document.body.classList.add('drawer-open');
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setDrawerOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.classList.remove('drawer-open');
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [drawerOpen]);

    useEffect(() => {
        const main = mainRef.current;
        if (!main) {
            return;
        }
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targets = Array.from(
            main.querySelectorAll('.intro, .search-panel, .navigator-box, .network-band, .results-section, .feedback-layout')
        );

        if (reducedMotion || typeof IntersectionObserver !== 'function') {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.04 }
        );

        targets.forEach((el) => {
            el.setAttribute('data-animate', '');
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, [active]);

    return (
        <>
            <header className="topbar">
                <Link className="brand" href="/" aria-label="Medicative home">
                    <span className="brand-mark" aria-hidden="true">M</span>
                    <span>medicative<span className="brand-period">.</span></span>
                </Link>

                <nav className="top-nav" aria-label="Main navigation">
                    <Link className={active === 'directory' ? 'nav-active' : ''} href="/">Find care</Link>
                    <Link className={active === 'navigator' ? 'nav-active' : ''} href="/navigator/">AI Navigator</Link>
                    <Link className={active === 'labs' ? 'nav-active' : ''} href="/laboratories/">Laboratories</Link>
                    <Link className={active === 'blood' ? 'nav-active' : ''} href="/blood/">Blood</Link>
                    <Link className={active === 'ambulances' ? 'nav-active' : ''} href="/ambulances/">Ambulances</Link>
                    <Link className={active === 'beds' ? 'nav-active' : ''} href="/beds/">Beds</Link>
                    <Link className={active === 'pharmacy' ? 'nav-active' : ''} href="/pharmacy/">Pharmacy</Link>
                    <Link className={active === 'education' ? 'nav-active' : ''} href="/education/">Health &amp; Safety</Link>
                    <Link className={active === 'feedback' ? 'nav-active' : ''} href="/feedback/">Feedback</Link>
                    <Link className={active === 'staff-login' ? 'nav-active' : ''} href="/staff/login/">For hospitals</Link>
                </nav>

                <div className="topbar-mobile-actions">
                    <Link className={`topbar-pill-action ${active === 'navigator' ? 'is-active' : ''}`} href="/navigator/">AI</Link>
                    <button
                        className="drawer-toggle"
                        type="button"
                        aria-label="Open navigation menu"
                        aria-expanded={drawerOpen}
                        aria-controls="public-app-drawer"
                        onClick={() => setDrawerOpen(true)}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <line x1="4" y1="7" x2="20" y2="7" />
                            <line x1="4" y1="12" x2="20" y2="12" />
                            <line x1="4" y1="17" x2="20" y2="17" />
                        </svg>
                    </button>
                </div>
            </header>

            <div
                className={`app-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
                hidden={!drawerOpen}
                onClick={() => setDrawerOpen(false)}
            />
            <aside
                id="public-app-drawer"
                className={`app-drawer ${drawerOpen ? 'is-open' : ''}`}
                aria-label="Mobile menu"
                aria-hidden={!drawerOpen}
            >
                <div className="drawer-header">
                    <div>
                        <span className="drawer-eyebrow">BANGLADESH CARE NETWORK</span>
                        <strong className="drawer-title">Medicative</strong>
                    </div>
                    <button
                        className="drawer-close"
                        type="button"
                        aria-label="Close navigation menu"
                        onClick={() => setDrawerOpen(false)}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="drawer-scroll">
                    <p className="drawer-group-label">Care Discovery</p>
                    <div className="drawer-group">
                        <Link className={`drawer-item ${active === 'directory' ? 'is-active' : ''}`} href="/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">⌕</span>
                            <span>Find care</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'navigator' ? 'is-active' : ''}`} href="/navigator/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✦</span>
                            <span>AI Navigator</span>
                        </Link>
                    </div>

                    <p className="drawer-group-label">Hospital Services</p>
                    <div className="drawer-group">
                        <Link className={`drawer-item ${active === 'labs' ? 'is-active' : ''}`} href="/laboratories/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">+</span>
                            <span>Laboratories</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'blood' ? 'is-active' : ''}`} href="/blood/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">◉</span>
                            <span>Blood services</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'ambulances' ? 'is-active' : ''}`} href="/ambulances/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✚</span>
                            <span>Ambulances</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'beds' ? 'is-active' : ''}`} href="/beds/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">▤</span>
                            <span>Bed availability</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'pharmacy' ? 'is-active' : ''}`} href="/pharmacy/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">Rx</span>
                            <span>Hospital pharmacy</span>
                        </Link>
                    </div>

                    <p className="drawer-group-label">Safety &amp; Portals</p>
                    <div className="drawer-group">
                        <Link className={`drawer-item ${active === 'education' ? 'is-active' : ''}`} href="/education/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">♡</span>
                            <span>Health &amp; Safety</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'feedback' ? 'is-active' : ''}`} href="/feedback/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✎</span>
                            <span>Feedback &amp; reviews</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'staff-login' ? 'is-active' : ''}`} href="/staff/login/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">⊞</span>
                            <span>For hospitals (Staff)</span>
                        </Link>
                    </div>
                </div>
            </aside>

            <main ref={mainRef} className={`${mainClassName} spa-enter`.trim()}>
                {children}
            </main>

            <nav className="mobile-tabbar" aria-label="Quick mobile navigation">
                <Link className={`tabbar-item ${active === 'directory' ? 'is-active' : ''}`} href="/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>Care</span>
                </Link>
                <Link className={`tabbar-item ${active === 'navigator' ? 'is-active' : ''}`} href="/navigator/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l1.9 4.7L18.5 9.5l-4.6 1.8L12 16l-1.9-4.7L5.5 9.5l4.6-1.8L12 3z" />
                    </svg>
                    <span>AI</span>
                </Link>
                <Link className={`tabbar-item ${active === 'labs' ? 'is-active' : ''}`} href="/laboratories/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
                    </svg>
                    <span>Labs</span>
                </Link>
                <Link className={`tabbar-item ${active === 'beds' ? 'is-active' : ''}`} href="/beds/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 7v11M3 14h18v4M21 14v-3a2 2 0 0 0-2-2h-7v5M7 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    </svg>
                    <span>Beds</span>
                </Link>
                <button className="tabbar-item" type="button" onClick={() => setDrawerOpen(true)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                        <line x1="4" y1="7" x2="20" y2="7" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="17" x2="20" y2="17" />
                    </svg>
                    <span>Menu</span>
                </button>
            </nav>

            <SiteFooter />
        </>
    );
}
