'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import SiteFooter from './SiteFooter';

export type StaffNavKey =
    | 'appointments'
    | 'referrals'
    | 'nurses'
    | 'resources'
    | 'lab-orders'
    | 'ambulances'
    | 'beds'
    | 'pharmacy'
    | 'feedback'
    | 'case-records'
    | 'operations'
    | 'assistant';

interface StaffShellProps {
    active: StaffNavKey;
    children: React.ReactNode;
}

export default function StaffShell({ active, children }: StaffShellProps) {
    const [drawerOpen, setDrawerOpen] = useState(false);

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

    return (
        <>
            <header className="topbar">
                <Link className="brand" href="/" aria-label="Medicative home">
                    <span className="brand-mark" aria-hidden="true">M</span>
                    <span>medicative<span className="brand-period">.</span></span>
                </Link>

                <nav className="top-nav staff-nav" aria-label="Hospital navigation">
                    <Link className={active === 'appointments' ? 'nav-active' : ''} href="/staff/appointments/">Appointments</Link>
                    <Link className={active === 'referrals' ? 'nav-active' : ''} href="/staff/referrals/">Referrals</Link>
                    <Link className={active === 'nurses' ? 'nav-active' : ''} href="/staff/nurses/">Nurses</Link>
                    <Link className={active === 'resources' ? 'nav-active' : ''} href="/staff/resources/">Resources &amp; Schedules</Link>
                    <Link className={active === 'lab-orders' ? 'nav-active' : ''} href="/staff/lab-orders/">Labs</Link>
                    <Link className={active === 'ambulances' ? 'nav-active' : ''} href="/staff/ambulance-requests/">Ambulances</Link>
                    <Link className={active === 'beds' ? 'nav-active' : ''} href="/staff/beds/">Beds</Link>
                    <Link className={active === 'pharmacy' ? 'nav-active' : ''} href="/staff/medicine-orders/">Pharmacy</Link>
                    <Link className={active === 'feedback' ? 'nav-active' : ''} href="/staff/feedback/">Feedback</Link>
                    <Link className={active === 'case-records' ? 'nav-active' : ''} href="/staff/case-records/">Case records</Link>
                    <Link className={active === 'operations' ? 'nav-active' : ''} href="/staff/operations/">Operations</Link>
                    <Link className={active === 'assistant' ? 'nav-active' : ''} href="/staff/assistant/">AI Assistant</Link>
                    <span className="staff-hospital-name">Northfield Community Hospital (Hospital Admin)</span>
                    <Link className="logout-button" href="/staff/login/">Sign out</Link>
                </nav>

                <div className="topbar-mobile-actions">
                    <Link className={`topbar-pill-action ${active === 'assistant' ? 'is-active' : ''}`} href="/staff/assistant/">AI</Link>
                    <button
                        className="drawer-toggle"
                        type="button"
                        aria-label="Open hospital workspace menu"
                        aria-expanded={drawerOpen}
                        aria-controls="staff-app-drawer"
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
                id="staff-app-drawer"
                className={`app-drawer ${drawerOpen ? 'is-open' : ''}`}
                aria-label="Hospital workspace menu"
                aria-hidden={!drawerOpen}
            >
                <div className="drawer-header">
                    <div>
                        <span className="drawer-eyebrow">HOSPITAL WORKSPACE</span>
                        <strong className="drawer-title">Northfield Community Hospital</strong>
                        <span className="drawer-subtitle">Hospital Admin</span>
                    </div>
                    <button
                        className="drawer-close"
                        type="button"
                        aria-label="Close hospital workspace menu"
                        onClick={() => setDrawerOpen(false)}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="drawer-scroll">
                    <p className="drawer-group-label">Patient Queues</p>
                    <div className="drawer-group">
                        <Link className={`drawer-item ${active === 'appointments' ? 'is-active' : ''}`} href="/staff/appointments/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">◷</span>
                            <span>Appointments</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'referrals' ? 'is-active' : ''}`} href="/staff/referrals/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">⇄</span>
                            <span>Referrals</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'lab-orders' ? 'is-active' : ''}`} href="/staff/lab-orders/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">+</span>
                            <span>Lab requests</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'ambulances' ? 'is-active' : ''}`} href="/staff/ambulance-requests/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✚</span>
                            <span>Ambulances</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'beds' ? 'is-active' : ''}`} href="/staff/beds/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">▤</span>
                            <span>Beds</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'pharmacy' ? 'is-active' : ''}`} href="/staff/medicine-orders/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">Rx</span>
                            <span>Pharmacy orders</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'feedback' ? 'is-active' : ''}`} href="/staff/feedback/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✎</span>
                            <span>Feedback &amp; reviews</span>
                        </Link>
                    </div>

                    <p className="drawer-group-label">Operations &amp; Clinical</p>
                    <div className="drawer-group">
                        <Link className={`drawer-item ${active === 'nurses' ? 'is-active' : ''}`} href="/staff/nurses/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">☺</span>
                            <span>Nurse roster</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'resources' ? 'is-active' : ''}`} href="/staff/resources/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">⚙</span>
                            <span>Resources &amp; Schedules</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'case-records' ? 'is-active' : ''}`} href="/staff/case-records/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">❐</span>
                            <span>Case records</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'operations' ? 'is-active' : ''}`} href="/staff/operations/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">◈</span>
                            <span>Operations</span>
                        </Link>
                        <Link className={`drawer-item ${active === 'assistant' ? 'is-active' : ''}`} href="/staff/assistant/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">✦</span>
                            <span>AI Assistant</span>
                        </Link>
                    </div>

                    <div className="drawer-footer">
                        <Link className="drawer-item" href="/" onClick={() => setDrawerOpen(false)}>
                            <span className="drawer-icon" aria-hidden="true">←</span>
                            <span>Public directory</span>
                        </Link>
                        <Link className="drawer-logout-btn" href="/staff/login/" onClick={() => setDrawerOpen(false)}>
                            Sign out
                        </Link>
                    </div>
                </div>
            </aside>

            <main className="staff-main spa-enter">{children}</main>

            <nav className="mobile-tabbar" aria-label="Quick hospital navigation">
                <Link className={`tabbar-item ${active === 'appointments' ? 'is-active' : ''}`} href="/staff/appointments/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>Queue</span>
                </Link>
                <Link className={`tabbar-item ${active === 'referrals' ? 'is-active' : ''}`} href="/staff/referrals/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="17 1 21 5 17 9" />
                        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                        <polyline points="7 23 3 19 7 15" />
                        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                    </svg>
                    <span>Referrals</span>
                </Link>
                <Link className={`tabbar-item ${active === 'resources' ? 'is-active' : ''}`} href="/staff/resources/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    <span>Resources</span>
                </Link>
                <Link className={`tabbar-item ${active === 'assistant' ? 'is-active' : ''}`} href="/staff/assistant/">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3l1.9 4.7L18.5 9.5l-4.6 1.8L12 16l-1.9-4.7L5.5 9.5l4.6-1.8L12 3z" />
                    </svg>
                    <span>AI</span>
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
