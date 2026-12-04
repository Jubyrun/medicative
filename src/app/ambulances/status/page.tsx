'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredAmbulanceReq {
    reference: string;
    ambulanceLabel: string;
    hospitalName: string;
    district: string;
    pickupLocation: string;
    destination: string;
    status: 'requested' | 'confirmed' | 'declined';
}

const DEFAULT_AMB: StoredAmbulanceReq = {
    reference: '3f71d002-7a89-4410-b122-9100fa89ee23',
    ambulanceLabel: 'Meghna Community Ambulance 02',
    hospitalName: 'Meghna Community Hospital',
    district: 'Cumilla',
    pickupLocation: 'Kandirpar, Cumilla',
    destination: 'Meghna Emergency Unit',
    status: 'confirmed',
};

export default function AmbulanceStatusPage() {
    const [req, setReq] = useState<StoredAmbulanceReq>(DEFAULT_AMB);
    const [verified, setVerified] = useState(true);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredAmbulanceReq>('ambulance_request');
        if (saved) {
            setReq(saved);
        }
    }, []);

    return (
        <PublicShell active="ambulances" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow"><span className="eyebrow-line"></span> PROVIDER REQUEST</p>
                <h1>Track your <em>request.</em></h1>
                <p>A provider confirmation does not indicate that a vehicle has been dispatched. Contact the provider directly for urgent help.</p>
            </section>

            {verified ? (
                <section className="request-record">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">REQUEST {req.reference}</p>
                            <h2>{req.ambulanceLabel}</h2>
                            <p>{req.hospitalName} · {req.district}</p>
                        </div>
                        <span className={`status-pill status-${req.status}`}>{req.status.toUpperCase()}</span>
                    </div>

                    <dl className="request-details">
                        <div><dt>Pickup</dt><dd>{req.pickupLocation}</dd></div>
                        <div><dt>Destination</dt><dd>{req.destination || 'Not provided'}</dd></div>
                    </dl>

                    {req.status === 'requested' && (
                        <p className="workflow-note">Waiting for the hospital provider to confirm or decline this request. This is not a dispatch notice.</p>
                    )}
                    {req.status === 'confirmed' && (
                        <p className="workflow-note">The provider confirmed the request. Medicative does not receive dispatch status; call the provider directly to coordinate.</p>
                    )}
                    {req.status === 'declined' && (
                        <p className="workflow-note">The provider declined this request. Contact the provider or local emergency services directly.</p>
                    )}

                    <div className="status-history">
                        <h3>Request updates</h3>
                        <ol>
                            <li><span className="history-dot"></span><div><strong>{req.status}</strong><time>2 Dec 2026 · 1:20 PM</time></div></li>
                            <li><span className="history-dot"></span><div><strong>Requested</strong><time>2 Dec 2026 · 1:12 PM</time></div></li>
                        </ol>
                    </div>

                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Check another phone number</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div className="lookup-icon" aria-hidden="true">↗</div>
                    <div>
                        <h2>Check an existing request</h2>
                        <p>Enter the private reference and the same phone number used on the request.</p>
                        <form className="lookup-form" onSubmit={(e) => { e.preventDefault(); setVerified(true); }}>
                            <label>Phone number<input name="patient_phone" type="tel" autoComplete="tel" required /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/ambulances/">← Back to ambulance providers</Link>
        </PublicShell>
    );
}
