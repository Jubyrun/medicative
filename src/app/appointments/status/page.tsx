'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredAppointment {
    reference: string;
    doctorName: string;
    hospitalName: string;
    district: string;
    specialty: string;
    mode: string;
    requestedTime: string;
    patientEmail: string;
    visitAddress?: string;
    status: 'requested' | 'change_proposed' | 'confirmed' | 'declined';
}

const DEFAULT_RECORD: StoredAppointment = {
    reference: '7a5a2c01-7c42-4d05-9228-e3aed01cdd42',
    doctorName: 'Dr. Nusrat Jahan',
    hospitalName: 'Northfield Community Hospital',
    district: 'Rangpur',
    specialty: 'Cardiology',
    mode: 'video',
    requestedTime: 'Wednesday, 16 December 2026 · 4:00 PM',
    patientEmail: 'farzana@rangpur-mail.org',
    status: 'confirmed',
};

export default function AppointmentStatusPage() {
    const [record, setRecord] = useState<StoredAppointment>(DEFAULT_RECORD);
    const [verified, setVerified] = useState(true);
    const [notice, setNotice] = useState<string | null>(null);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredAppointment>('appointment');
        if (saved) {
            setRecord(saved);
        }
    }, []);

    const respondToProposal = (action: 'accept' | 'decline') => {
        setRecord((prev) => ({
            ...prev,
            status: action === 'accept' ? 'confirmed' : 'declined',
        }));
        setNotice(action === 'accept' ? 'New appointment time accepted and confirmed.' : 'Proposed time declined; slot released.');
    };

    const handleLookup = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setVerified(true);
        setNotice('Verified request record retrieved.');
    };

    return (
        <PublicShell active="directory" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow"><span className="eyebrow-line"></span> APPOINTMENT REQUEST</p>
                <h1>Track your <em>request.</em></h1>
                <p>Hospitals review appointment requests and confirm, propose another time, or decline. Your request is not confirmed until the hospital responds.</p>
            </section>

            {notice && (
                <div className="notice notice-success" role="status">
                    <span>{notice}</span>
                </div>
            )}

            {verified ? (
                <section className="request-record" aria-labelledby="request-title">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">REQUEST {record.reference}</p>
                            <h2 id="request-title">{record.doctorName}</h2>
                            <p>{record.hospitalName} · {record.district}</p>
                        </div>
                        <span className={`status-pill status-${record.status}`}>{record.status.replace('_', ' ').toUpperCase()}</span>
                    </div>

                    <dl className="request-details">
                        <div>
                            <dt>Requested time</dt>
                            <dd>{record.requestedTime}</dd>
                        </div>
                        <div>
                            <dt>Specialty &amp; mode</dt>
                            <dd>{record.specialty} · {record.mode.replace('_', ' ')}</dd>
                        </div>
                    </dl>

                    {record.status === 'requested' && (
                        <p className="workflow-note">Waiting for the hospital to review your request. The slot is held while it is under review.</p>
                    )}

                    {record.status === 'change_proposed' && (
                        <div className="proposal-panel">
                            <strong>The hospital proposed a different time.</strong>
                            <p>Review the time above. Accepting confirms the appointment; declining releases the slot.</p>
                            <div className="proposal-actions">
                                <button className="request-button" type="button" onClick={() => respondToProposal('accept')}>Accept new time</button>
                                <button className="secondary-button" type="button" onClick={() => respondToProposal('decline')}>Decline new time</button>
                            </div>
                        </div>
                    )}

                    {record.status === 'confirmed' && (
                        <p className="workflow-note">
                            The hospital confirmed this appointment. Contact the hospital directly if you need to make a change.
                            {record.mode === 'video' && (
                                <>
                                    <br />Confirmed video consultation link: <a className="text-link" href="#video-room">https://care.medicative.org/visit/{record.reference.slice(0, 8)}</a>
                                </>
                            )}
                            {record.visitAddress && (
                                <>
                                    <br />Confirmed visit address: {record.visitAddress}
                                </>
                            )}
                        </p>
                    )}

                    {record.status === 'declined' && (
                        <p className="workflow-note">The hospital declined this request. You can return to the directory to request another time.</p>
                    )}

                    <div className="status-history">
                        <h3>Request updates</h3>
                        <ol>
                            <li><span className="history-dot"></span><div><strong>{record.status.replace('_', ' ')}</strong><time>2 Dec 2026 · 2:10 PM</time></div></li>
                            <li><span className="history-dot"></span><div><strong>Requested</strong><time>2 Dec 2026 · 10:15 AM</time></div></li>
                        </ol>
                    </div>

                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Check another reference</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div className="lookup-icon" aria-hidden="true">↗</div>
                    <div>
                        <h2>Check an existing request</h2>
                        <p>Enter the private reference shown after submitting your request and the same email address.</p>
                        <form className="lookup-form" onSubmit={handleLookup}>
                            <label>Email address<input name="patient_email" type="email" autoComplete="email" required defaultValue={record.patientEmail} /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/">← Back to care directory</Link>
        </PublicShell>
    );
}
