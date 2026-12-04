'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredFeedback {
    reference: string;
    type: string;
    hospitalName: string;
    message: string;
    status: string;
}

const DEFAULT_FEEDBACK: StoredFeedback = {
    reference: 'a35e9c11-4092-48b0-9f11-1823c9002a14',
    type: 'suggestion',
    hospitalName: 'Northfield Community Hospital',
    message: 'Adding larger Bangla directional signage near the diagnostics reception counter would help elderly patients navigate faster.',
    status: 'in_review',
};

export default function FeedbackStatusPage() {
    const [feedback, setFeedback] = useState<StoredFeedback>(DEFAULT_FEEDBACK);
    const [verified, setVerified] = useState(true);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredFeedback>('feedback');
        if (saved) {
            setFeedback(saved);
        }
    }, []);

    return (
        <PublicShell active="feedback" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow">PRIVATE FEEDBACK</p>
                <h1>Track your <em>message.</em></h1>
                <p>Your reference and email are required to view a response status.</p>
            </section>

            {verified ? (
                <section className="request-record">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">{feedback.reference}</p>
                            <h2>{feedback.type.toUpperCase()}</h2>
                            <p>{feedback.hospitalName}</p>
                        </div>
                        <span className={`status-pill status-${feedback.status.replace('_', '-')}`}>{feedback.status.replace('_', ' ').toUpperCase()}</span>
                    </div>
                    <p>{feedback.message}</p>
                    <div className="status-history">
                        <h3>Updates</h3>
                        <ol>
                            <li><strong>In Review</strong> · 2 hours ago · Assigned to Patient Relations desk</li>
                            <li><strong>Submitted</strong> · 1 day ago</li>
                        </ol>
                    </div>
                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Lookup another reference</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div>
                        <h2>Check an existing message</h2>
                        <form className="lookup-form" onSubmit={(e) => { e.preventDefault(); setVerified(true); }}>
                            <label>Email address<input name="patient_email" type="email" required /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/feedback/">← Back to patient feedback</Link>
        </PublicShell>
    );
}
