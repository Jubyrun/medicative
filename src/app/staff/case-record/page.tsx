'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import StaffShell from '@/components/StaffShell';

const INITIAL_LOGS = [
    { user: 'Dr. Nusrat Jahan', action: 'Document Added', purpose: 'Attached 12-lead ECG summary PDF and lipid panel follow-up.', time: '2 Dec 2026 · 11:40 AM' },
    { user: 'Nurse Shirin Akter', action: 'Viewed', purpose: 'Recorded morning pre-consultation vitals.', time: '2 Dec 2026 · 9:15 AM' },
    { user: 'Dr. Nusrat Jahan', action: 'Created', purpose: 'Authorized clinical record creation after documented patient consent.', time: '1 Dec 2026 · 10:00 AM' },
];

export default function StaffCaseRecordDetailPage() {
    const [summary, setSummary] = useState('Follow-up ECG review and blood pressure monitoring plan for mild hypertension.');
    const [notes, setNotes] = useState('Blood pressure 132/84 mmHg on morning visit; resting ECG sinus rhythm. Repeat CBC requested.');
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [notice, setNotice] = useState<string | null>(null);

    const handleUpdate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLogs((prev) => [
            { user: 'Hospital Admin', action: 'Updated', purpose: 'Updated clinical summary and progress notes.', time: 'Just now' },
            ...prev,
        ]);
        setNotice('Clinical record saved and access log appended.');
    };

    return (
        <StaffShell active="case-records">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow">PRIVATE CLINICAL RECORD · #101</p>
                    <h1>Farzana <em>Begum</em></h1>
                    <p>Hospital-scoped access · consent recorded 1 Dec 2026 · 10:00 AM</p>
                </div>
                <span className="status-pill status-confirmed">Active</span>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <article className="request-record">
                <h2>Update clinical record</h2>
                <form className="feedback-form" onSubmit={handleUpdate}>
                    <label>Case summary<textarea rows={3} required value={summary} onChange={(e) => setSummary(e.target.value)}></textarea></label>
                    <label>Clinical notes<textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)}></textarea></label>
                    <label>Attach documents <span>(PDF/JPG/PNG; private storage)</span><input type="file" multiple accept="application/pdf,image/jpeg,image/png" /></label>
                    <button className="request-button" type="submit">Save record update</button>
                </form>

                <h2>Private documents</h2>
                <ul className="case-document-list">
                    <li><a href="#ecg-download">ecg-12lead-summary-dec2026.pdf · secure download</a></li>
                    <li><a href="#cbc-download">northstar-cbc-panel-report.pdf · secure download</a></li>
                </ul>
            </article>

            <section className="results-section">
                <div className="section-heading"><h2>Access history</h2></div>
                {logs.map((log, idx) => (
                    <article key={idx} className="shift-row">
                        <strong>{log.user}</strong>
                        <span>{log.action}</span>
                        <span>{log.purpose}</span>
                        <time>{log.time}</time>
                    </article>
                ))}
            </section>

            <Link className="back-link" href="/staff/case-records/">← Back to records</Link>
        </StaffShell>
    );
}
