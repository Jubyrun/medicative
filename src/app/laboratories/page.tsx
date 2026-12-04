'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import { DISTRICTS, LAB_TESTS } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

export default function LaboratoriesPage() {
    const router = useRouter();
    const [q, setQ] = useState('');
    const [district, setDistrict] = useState('');
    const [createdRef, setCreatedRef] = useState<string | null>(null);

    const filteredTests = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return LAB_TESTS.filter((test) => {
            if (district && test.district !== district) {
                return false;
            }
            if (needle) {
                const hay = `${test.name} ${test.laboratoryName} ${test.hospitalName} ${test.district}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }, [district, q]);

    const handleRequest = (event: React.FormEvent<HTMLFormElement>, test: (typeof LAB_TESTS)[number]) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const reference = createUuid();
        saveWorkflowRecord('lab_order', {
            reference,
            testName: test.name,
            laboratoryName: test.laboratoryName,
            hospitalName: test.hospitalName,
            price: test.price,
            turnaround: test.turnaround,
            integrationMode: test.integrationMode,
            patientName: String(formData.get('patient_name') || ''),
            patientEmail: String(formData.get('patient_email') || ''),
            status: 'requested',
            resultStatus: 'pending',
        });
        setCreatedRef(reference);
        form.reset();
        const details = form.closest('details');
        if (details) {
            details.open = false;
        }
    };

    return (
        <PublicShell active="labs">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> LABORATORY NETWORK</p>
                    <h1>Testing, <em>connected.</em></h1>
                    <p className="intro-text">Explore provider-listed tests at participating hospital laboratories. The laboratory confirms every request.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Network directory<br /><strong>Provider-listed information</strong></span></div>
            </section>

            {createdRef && (
                <div className="notice notice-success directory-alert" role="status">
                    <strong>Request sent to the laboratory.</strong>
                    <span>Reference: <code>{createdRef}</code></span>
                    <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                        onClick={() => router.push('/laboratories/status/')}
                    >
                        Track test status →
                    </button>
                </div>
            )}

            <section className="search-panel">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="search-field">
                        <span className="field-label">SEARCH TESTS</span>
                        <span className="input-wrap">
                            <span className="search-icon" aria-hidden="true"></span>
                            <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Test or laboratory name" />
                        </span>
                    </label>
                    <label className="select-field">
                        <span className="field-label">DISTRICT</span>
                        <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)}>
                            <option value="">All districts</option>
                            {DISTRICTS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                    <button className="search-button" type="submit">
                        <span className="button-search-icon" aria-hidden="true"></span>
                        <span>Search</span>
                    </button>
                </form>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">AVAILABLE SERVICES</p>
                        <h2>Laboratory tests <span className="result-count">{filteredTests.length}</span></h2>
                    </div>
                    <p className="result-caption">Provider-listed prices and turnaround<br />Confirm details with the laboratory</p>
                </div>

                {filteredTests.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No matching lab tests</h3>
                        <p>Try another search or clear a filter.</p>
                        <button type="button" className="text-link" style={{ background: 'none', border: 0, cursor: 'pointer' }} onClick={() => { setQ(''); setDistrict(''); }}>
                            Clear search <span aria-hidden="true">→</span>
                        </button>
                    </div>
                ) : (
                    filteredTests.map((test) => (
                        <article key={test.id} className="lab-test-row">
                            <div className="lab-test-symbol" aria-hidden="true">+</div>
                            <div className="lab-test-main">
                                <div className="provider-topline">
                                    <p className="provider-specialty">{test.laboratoryName}</p>
                                    <span className="mode-tag">{test.integrationMode === 'live_api' ? 'LIVE INTEGRATION' : 'MANUAL UPDATE'}</span>
                                </div>
                                <h3>{test.name}</h3>
                                <p className="hospital-line">
                                    <span className="pin-icon" aria-hidden="true"></span>
                                    {test.hospitalName} <span className="hospital-divider">/</span> {test.district} <span className="hospital-divider">/</span> {test.operatingHours}
                                </p>
                                <p className="freshness">Source: {test.laboratoryName}<br />Updated {test.updatedLabel}</p>
                            </div>
                            <div className="lab-test-aside">
                                <p className="lab-price">{test.price !== null ? `৳ ${test.price.toFixed(2)}` : 'Price not listed'}</p>
                                <p className="freshness">Turnaround: {test.turnaround}</p>
                                <details className="booking-details">
                                    <summary>Request this test</summary>
                                    <form className="booking-form" onSubmit={(e) => handleRequest(e, test)}>
                                        <label>Your name<input name="patient_name" maxLength={255} required /></label>
                                        <label>Email for status updates<input name="patient_email" type="email" maxLength={255} required /></label>
                                        <label>Note for the laboratory <span>(optional, no urgent or detailed medical information)</span><textarea name="note" maxLength={1000} rows={2}></textarea></label>
                                        <button className="request-button" type="submit">Send test request</button>
                                    </form>
                                </details>
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section className="network-band">
                <div className="network-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
                <div><p className="eyebrow">PROVIDER CONFIRMATION</p><h2>Requests are not<br />confirmed bookings.</h2></div>
                <p>Each laboratory is responsible for confirming test availability, price, preparation requirements, and appointment time before a request becomes confirmed.</p>
            </section>
        </PublicShell>
    );
}
