'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredLabOrder {
    reference: string;
    testName: string;
    laboratoryName: string;
    hospitalName: string;
    price: number | null;
    turnaround: string;
    integrationMode: string;
    status: string;
    resultStatus: string;
}

const DEFAULT_LAB: StoredLabOrder = {
    reference: '6e42b109-3f88-4c11-9b7a-1180bc22df05',
    testName: 'Complete Blood Count (CBC)',
    laboratoryName: 'North Star Diagnostics',
    hospitalName: 'Northfield Community Hospital',
    price: 450,
    turnaround: 'Same day (4 hours)',
    integrationMode: 'live_api',
    status: 'confirmed',
    resultStatus: 'result_ready',
};

export default function LaboratoryStatusPage() {
    const [order, setOrder] = useState<StoredLabOrder>(DEFAULT_LAB);
    const [verified, setVerified] = useState(true);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredLabOrder>('lab_order');
        if (saved) {
            setOrder(saved);
        }
    }, []);

    return (
        <PublicShell active="labs" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow"><span className="eyebrow-line"></span> LABORATORY REQUEST</p>
                <h1>Track your <em>request.</em></h1>
                <p>The laboratory reviews each request and confirms or declines it. Do not attend until the laboratory confirms the service.</p>
            </section>

            {verified ? (
                <section className="request-record">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">REQUEST {order.reference}</p>
                            <h2>{order.testName}</h2>
                            <p>{order.laboratoryName} · {order.hospitalName}</p>
                        </div>
                        <span className={`status-pill status-${order.status.replace('_', '-')}`}>{order.status.toUpperCase()}</span>
                    </div>

                    <dl className="request-details">
                        <div><dt>Provider-listed price</dt><dd>{order.price !== null ? `৳ ${order.price.toFixed(2)}` : 'Confirm with laboratory'}</dd></div>
                        <div><dt>Turnaround</dt><dd>{order.turnaround}</dd></div>
                        <div><dt>Result status</dt><dd>{order.resultStatus.replace('_', ' ').toUpperCase()}</dd></div>
                        <div><dt>Data source</dt><dd>{order.integrationMode === 'live_api' ? 'Live laboratory system' : 'Manually maintained by lab'}</dd></div>
                    </dl>

                    {order.resultStatus === 'result_ready' && (
                        <div className="patient-note">
                            <span>LABORATORY RESULT SUMMARY</span>
                            <p>Hemoglobin 13.4 g/dL, WBC 6,900 /µL — all core indices within reference bounds. Official signed report ready at counter 1.</p>
                        </div>
                    )}

                    <p className="workflow-note">The laboratory must confirm availability, preparation requirements, and timing. This request is not a confirmed booking.</p>

                    <div className="status-history">
                        <h3>Request updates</h3>
                        <ol>
                            <li><span className="history-dot"></span><div><strong>{order.resultStatus.replace('_', ' ')}</strong><time>2 Dec 2026 · 3:45 PM</time></div></li>
                            <li><span className="history-dot"></span><div><strong>{order.status}</strong><time>2 Dec 2026 · 10:30 AM</time></div></li>
                        </ol>
                    </div>

                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Lookup another reference</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div className="lookup-icon" aria-hidden="true">↗</div>
                    <div>
                        <h2>Check an existing request</h2>
                        <p>Enter the private reference and the same email address used on the request.</p>
                        <form className="lookup-form" onSubmit={(e) => { e.preventDefault(); setVerified(true); }}>
                            <label>Email address<input name="patient_email" type="email" autoComplete="email" required /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/laboratories/">← Back to laboratory tests</Link>
        </PublicShell>
    );
}
