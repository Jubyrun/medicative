'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';
import { HOSPITALS } from '@/data/networkData';

interface ReferralHistoryEntry {
    toStatus: string;
    timestamp: string;
    note?: string;
}

interface ReferralItem {
    id: number;
    status: 'sent' | 'accepted' | 'declined' | 'more_information';
    patientName: string;
    hospitalLine: string;
    createdDate: string;
    specialty: string;
    reason: string;
    aiSummary?: string;
    consentAt?: string;
    history: ReferralHistoryEntry[];
}

const SPECIALTIES = ['Cardiology', 'Paediatrics', 'Internal Medicine', 'Orthopedics', 'Gynecology', 'Neurology'];

const INITIAL_INCOMING: ReferralItem[] = [
    {
        id: 1,
        status: 'sent',
        patientName: 'Abdul Karim',
        hospitalLine: 'From Shapla District Hospital · Rajshahi',
        createdDate: '3 Dec 2026',
        specialty: 'Cardiology',
        reason: 'Requires resting echocardiogram and specialist cardiology follow-up after hypertensive urgency episode.',
        aiSummary: '62M stable following OPD antihypertensive initiation; referred for Doppler echo and med titration review.',
        consentAt: 'Consent recorded 3 Dec 2026 · 9:15 AM',
        history: [{ toStatus: 'Sent', timestamp: '3 Dec 2026 · 9:15 AM', note: 'Consent verified by Dr. Tariqul' }],
    },
    {
        id: 2,
        status: 'sent',
        patientName: 'Sultana Razia',
        hospitalLine: 'From Meghna Community Hospital · Cumilla',
        createdDate: '2 Dec 2026',
        specialty: 'Internal Medicine',
        reason: 'Persistent post-viral fatigue with elevated HbA1c requiring specialist review and dietary stabilization.',
        consentAt: 'Consent recorded 2 Dec 2026 · 2:40 PM',
        history: [{ toStatus: 'Sent', timestamp: '2 Dec 2026 · 2:40 PM' }],
    },
];

const INITIAL_OUTGOING: ReferralItem[] = [
    {
        id: 11,
        status: 'more_information',
        patientName: 'Nazrul Islam',
        hospitalLine: 'To Sundarban Regional Medical Centre · Khulna',
        createdDate: '1 Dec 2026',
        specialty: 'Neurology',
        reason: 'Recurrent unilateral aura migraine with visual disturbance; transferred from Rangpur to family residence district.',
        history: [
            { toStatus: 'More Information', timestamp: '2 Dec 2026 · 11:00 AM', note: 'Please upload recent baseline CBC and BP chart before scheduling.' },
            { toStatus: 'Sent', timestamp: '1 Dec 2026 · 4:10 PM' },
        ],
    },
];

export default function StaffReferralsPage() {
    const [incoming, setIncoming] = useState<ReferralItem[]>(INITIAL_INCOMING);
    const [outgoing, setOutgoing] = useState<ReferralItem[]>(INITIAL_OUTGOING);
    const [aiSummaryDraft, setAiSummaryDraft] = useState('');
    const [rawNotes, setRawNotes] = useState('');
    const [draftSpecialty, setDraftSpecialty] = useState('');
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [infoNotes, setInfoNotes] = useState<Record<number, string>>({});

    const pendingCount = incoming.filter((r) => r.status === 'sent').length;

    const handlePrepareDraft = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!rawNotes.trim()) {
            return;
        }
        const specLabel = draftSpecialty || 'Specialist team';
        setAiSummaryDraft(
            `Organized handoff summary (${specLabel}): ${rawNotes.trim()} · Clinician review required before sending.`
        );
        setStatusMessage('AI summary draft prepared below. Review and verify clinical accuracy before sending.');
    };

    const handleCreateReferral = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const receiving = String(fd.get('receiving_hospital') || 'Receiving hospital');
        const newRef: ReferralItem = {
            id: Date.now(),
            status: 'sent',
            patientName: String(fd.get('patient_name') || ''),
            hospitalLine: `To ${receiving}`,
            createdDate: 'Today',
            specialty: String(fd.get('specialty') || 'Specialty not specified'),
            reason: String(fd.get('reason') || ''),
            aiSummary: String(fd.get('ai_summary') || ''),
            consentAt: 'Consent verified just now',
            history: [{ toStatus: 'Sent', timestamp: 'Just now' }],
        };
        setOutgoing((prev) => [newRef, ...prev]);
        setStatusMessage(`Consented referral for ${newRef.patientName} sent.`);
        form.reset();
        setAiSummaryDraft('');
    };

    const decideIncoming = (id: number, decision: 'accepted' | 'declined' | 'more_information', note?: string) => {
        setIncoming((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status: decision,
                          history: [{ toStatus: decision.replace('_', ' '), timestamp: 'Just now', note }, ...item.history],
                      }
                    : item
            )
        );
        setStatusMessage(`Referral updated to ${decision.replace('_', ' ')}.`);
    };

    const sendAdditionalInfo = (id: number, note: string) => {
        if (!note.trim()) {
            return;
        }
        setOutgoing((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status: 'sent',
                          history: [{ toStatus: 'Information provided', timestamp: 'Just now', note }, ...item.history],
                      }
                    : item
            )
        );
        setStatusMessage('Additional referral details sent to receiving hospital.');
    };

    return (
        <StaffShell active="referrals">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> CLINICAL COORDINATION</p>
                    <h1>Hospital <em>referrals.</em></h1>
                    <p>Share referral details only after recording patient consent. Clinical decisions remain with the receiving care team.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>received<br />referrals</span></div>
            </section>

            {statusMessage && <div className="notice notice-success" role="status">{statusMessage}</div>}

            <section className="referral-compose" aria-labelledby="ai-draft-title">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">AI REFERRAL ASSISTANT</p>
                        <h2 id="ai-draft-title">Organize notes &amp; match receiving hospitals</h2>
                    </div>
                </div>
                <form className="referral-form" onSubmit={handlePrepareDraft}>
                    <div className="referral-form-grid">
                        <label>
                            Target specialty
                            <select value={draftSpecialty} onChange={(e) => setDraftSpecialty(e.target.value)}>
                                <option value="">Not specified</option>
                                {SPECIALTIES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Clinical / handoff notes
                            <input
                                value={rawNotes}
                                onChange={(e) => setRawNotes(e.target.value)}
                                maxLength={4000}
                                required
                                placeholder="Brief supplied referral notes for AI organization"
                            />
                        </label>
                    </div>
                    <button className="secondary-button" type="submit" style={{ justifySelf: 'start' }}>Prepare draft summary for review</button>
                </form>
            </section>

            <section className="referral-compose" aria-labelledby="new-referral-title">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">NEW COORDINATION</p>
                        <h2 id="new-referral-title">Create a referral</h2>
                    </div>
                </div>
                <form className="referral-form" onSubmit={handleCreateReferral}>
                    <div className="referral-form-grid">
                        <label>
                            Receiving hospital
                            <select name="receiving_hospital" required>
                                <option value="">Choose a participating hospital</option>
                                {HOSPITALS.filter((h) => h.id !== 1).map((hospital) => (
                                    <option key={hospital.id} value={`${hospital.name} · ${hospital.district}`}>
                                        {hospital.name} · {hospital.district}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Requested specialty
                            <select name="specialty">
                                <option value="">Not specified</option>
                                {SPECIALTIES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </label>
                        <label>Patient name<input name="patient_name" maxLength={255} required /></label>
                        <label>Patient email <span>(optional)</span><input name="patient_email" type="email" maxLength={255} /></label>
                    </div>
                    <label>
                        Referral reason
                        <textarea name="reason" rows={3} maxLength={4000} required></textarea>
                        <span className="form-help">Share only information relevant to this referral. Do not include emergency details.</span>
                    </label>
                    <label>
                        Reviewed referral summary <span>(optional AI-organized draft; clinician must verify before sending)</span>
                        <textarea
                            name="ai_summary"
                            rows={3}
                            maxLength={4000}
                            value={aiSummaryDraft}
                            onChange={(e) => setAiSummaryDraft(e.target.value)}
                        ></textarea>
                    </label>
                    <label className="consent-check">
                        <input type="checkbox" required />
                        <span>I confirm that the patient has consented to sharing these referral details with the receiving hospital.</span>
                    </label>
                    <button className="request-button" type="submit">Send consented referral</button>
                </form>
            </section>

            <section className="referral-columns" aria-label="Referral records">
                <div className="referral-column">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">INCOMING</p>
                            <h2>Received referrals <span className="result-count">{incoming.length}</span></h2>
                        </div>
                    </div>
                    {incoming.map((referral) => (
                        <article key={referral.id} className="referral-card">
                            <div className="referral-card-heading">
                                <div>
                                    <span className={`status-pill status-${referral.status.replace('_', '-')}`}>
                                        {referral.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                    <h3>{referral.patientName}</h3>
                                    <p>{referral.hospitalLine}</p>
                                </div>
                                <small>{referral.createdDate}</small>
                            </div>
                            <p className="referral-specialty">{referral.specialty}</p>
                            <div className="referral-reason">{referral.reason}</div>
                            {referral.aiSummary && (
                                <div className="patient-note">
                                    <span>CLINICIAN-REVIEWED SUMMARY</span>
                                    <p>{referral.aiSummary}</p>
                                </div>
                            )}
                            {referral.consentAt && <p className="consent-record">{referral.consentAt}</p>}
                            {referral.status === 'sent' && (
                                <div className="staff-actions">
                                    <button className="request-button" type="button" onClick={() => decideIncoming(referral.id, 'accepted')}>Accept referral</button>
                                    <button className="secondary-button" type="button" onClick={() => decideIncoming(referral.id, 'declined')}>Decline</button>
                                    <details className="referral-more">
                                        <summary>Request more information</summary>
                                        <form
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                decideIncoming(referral.id, 'more_information', infoNotes[referral.id]);
                                            }}
                                        >
                                            <label>
                                                What information is needed?
                                                <textarea
                                                    rows={2}
                                                    required
                                                    value={infoNotes[referral.id] || ''}
                                                    onChange={(e) => setInfoNotes((prev) => ({ ...prev, [referral.id]: e.target.value }))}
                                                ></textarea>
                                            </label>
                                            <button className="secondary-button" type="submit">Send request</button>
                                        </form>
                                    </details>
                                </div>
                            )}
                            <details className="referral-history">
                                <summary>Referral activity</summary>
                                <ol>
                                    {referral.history.map((h, idx) => (
                                        <li key={idx}>
                                            <span className="history-dot"></span>
                                            <div>
                                                <strong>{h.toStatus}</strong>
                                                <time>{h.timestamp}</time>
                                                {h.note && <p>{h.note}</p>}
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        </article>
                    ))}
                </div>

                <div className="referral-column">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">OUTGOING</p>
                            <h2>Sent referrals <span className="result-count">{outgoing.length}</span></h2>
                        </div>
                    </div>
                    {outgoing.map((referral) => (
                        <article key={referral.id} className="referral-card">
                            <div className="referral-card-heading">
                                <div>
                                    <span className={`status-pill status-${referral.status.replace('_', '-')}`}>
                                        {referral.status.replace('_', ' ').toUpperCase()}
                                    </span>
                                    <h3>{referral.patientName}</h3>
                                    <p>{referral.hospitalLine}</p>
                                </div>
                                <small>{referral.createdDate}</small>
                            </div>
                            <p className="referral-specialty">{referral.specialty}</p>
                            <div className="referral-reason">{referral.reason}</div>
                            {referral.status === 'more_information' && (
                                <details className="referral-more" open>
                                    <summary>Receiving hospital requested information</summary>
                                    <form
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            sendAdditionalInfo(referral.id, infoNotes[referral.id] || '');
                                        }}
                                    >
                                        <label>
                                            Additional referral information
                                            <textarea
                                                rows={2}
                                                required
                                                value={infoNotes[referral.id] || ''}
                                                onChange={(e) => setInfoNotes((prev) => ({ ...prev, [referral.id]: e.target.value }))}
                                            ></textarea>
                                        </label>
                                        <button className="request-button" type="submit">Send information</button>
                                    </form>
                                </details>
                            )}
                            <details className="referral-history">
                                <summary>Referral activity</summary>
                                <ol>
                                    {referral.history.map((h, idx) => (
                                        <li key={idx}>
                                            <span className="history-dot"></span>
                                            <div>
                                                <strong>{h.toStatus}</strong>
                                                <time>{h.timestamp}</time>
                                                {h.note && <p>{h.note}</p>}
                                            </div>
                                        </li>
                                    ))}
                                </ol>
                            </details>
                        </article>
                    ))}
                </div>
            </section>
        </StaffShell>
    );
}
