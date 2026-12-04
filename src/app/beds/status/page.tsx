'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredBedReq {
    reference: string;
    hospitalName: string;
    ward: string;
    bedType: string;
    bedLabel: string;
    admissionDate: string;
    status: string;
}

const DEFAULT_BED: StoredBedReq = {
    reference: '8b20c114-2190-4a8e-8122-0e4b11f8a221',
    hospitalName: 'Northfield Community Hospital',
    ward: 'General Medicine',
    bedType: 'general',
    bedLabel: 'W1-B04',
    admissionDate: '15 Dec 2026',
    status: 'requested',
};

export default function BedStatusPage() {
    const [req, setReq] = useState<StoredBedReq>(DEFAULT_BED);
    const [verified, setVerified] = useState(true);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredBedReq>('bed_request');
        if (saved) {
            setReq(saved);
        }
    }, []);

    return (
        <PublicShell active="beds" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow">BED REQUEST</p>
                <h1>Track your <em>request.</em></h1>
                <p>The hospital must confirm your request. A submitted request is not a reservation.</p>
            </section>

            {verified ? (
                <section className="request-record">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">{req.reference}</p>
                            <h2>{req.hospitalName}</h2>
                            <p>{req.ward} · {req.bedType}</p>
                        </div>
                        <span className={`status-pill status-${req.status}`}>{req.status.toUpperCase()}</span>
                    </div>
                    <dl className="request-details">
                        <div><dt>Admission date</dt><dd>{req.admissionDate}</dd></div>
                        <div><dt>Bed label</dt><dd>{req.bedLabel}</dd></div>
                    </dl>
                    <p className="workflow-note">The hospital is responsible for confirming this bed request.</p>
                    <div className="status-history">
                        <h3>Request updates</h3>
                        <ol>
                            <li><strong>{req.status}</strong> · 20 mins ago</li>
                        </ol>
                    </div>
                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Check another email</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div>
                        <h2>Check an existing request</h2>
                        <p>Enter your private reference and the same email address.</p>
                        <form className="lookup-form" onSubmit={(e) => { e.preventDefault(); setVerified(true); }}>
                            <label>Email address<input name="patient_email" type="email" required /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/beds/">← Back to beds</Link>
        </PublicShell>
    );
}
