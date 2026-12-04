'use client';

import React, { useMemo, useState } from 'react';
import StaffShell from '@/components/StaffShell';

const POLICIES = [
    { title: 'Blood Cold-Chain & Emergency Transfer Protocol', version: 2, summary: 'Temperature logs must be verified every 4 hours with dual clinician countersignature prior to blood unit issue.' },
    { title: 'Outpatient Appointment Proposal & Confirmation SLA', version: 1, summary: 'All pending appointment requests must be confirmed, declined, or proposed with an alternative slot within 4 working hours.' },
    { title: 'Hospital Pharmacy Prescription Verification Guideline', version: 3, summary: 'Licensed pharmacist validation of patient prescription reference is mandatory before dispatch approval.' },
];

const INITIAL_SUGGESTIONS = [
    { id: 1, title: 'Send staff queue reminder for 3 pending appointment requests', detail: 'Creates an audited reminder entry for Cardiology & Medicine coordinators without altering bookings.', actioned: false },
    { id: 2, title: 'Reassign Maternity Ward evening nurse coverage due to approved leave', detail: 'Flags coverage gap on Thu evening and invites roster coordinator assignment.', actioned: false },
    { id: 3, title: 'Verify O-negative blood bank stock timestamp prior to 6:00 PM', detail: 'Prompts transfusion lab verification so network directory freshness stays current.', actioned: false },
];

export default function StaffAssistantPage() {
    const [policyQuery, setPolicyQuery] = useState('');
    const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);
    const [auditLogs, setAuditLogs] = useState([
        { workflow: 'Queue Reminder', summary: 'Checked morning outpatient consultation slots for overdue pending confirmations.', by: 'Confirmed by Dr. Tariqul', time: '2 hours ago' },
    ]);
    const [notice, setNotice] = useState<string | null>(null);

    const matchingPolicies = useMemo(() => {
        const needle = policyQuery.trim().toLowerCase();
        if (!needle) {
            return POLICIES;
        }
        return POLICIES.filter((p) => `${p.title} ${p.summary}`.toLowerCase().includes(needle));
    }, [policyQuery]);

    const approveSuggestion = (id: number) => {
        const target = suggestions.find((s) => s.id === id);
        if (!target) {
            return;
        }
        setSuggestions((prev) => prev.map((s) => (s.id === id ? { ...s, actioned: true } : s)));
        setAuditLogs((prev) => [
            { workflow: 'Administrative Reminder', summary: target.title, by: 'Confirmed by Hospital Admin', time: 'just now' },
            ...prev,
        ]);
        setNotice(`Approved and logged: "${target.title}".`);
    };

    return (
        <StaffShell active="assistant">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> HOSPITAL OPERATIONS ASSISTANT</p>
                    <h1>Operational <em>briefing.</em></h1>
                    <p>Hospital-scoped summaries, staffing/capacity gap detection, policy search, and human-approved administrative suggestions. No schedule or record changes automatically.</p>
                </div>
                <div className="queue-count"><strong>5</strong><span>priority<br />items</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <section className="stat-strip" aria-label="Hospital workload summary">
                <div className="stat-box"><strong>3</strong><span>PENDING APPOINTMENTS</span></div>
                <div className="stat-box"><strong>2</strong><span>INCOMING REFERRALS</span></div>
                <div className="stat-box"><strong>1</strong><span>PENDING LAB ORDERS</span></div>
                <div className="stat-box"><strong>2</strong><span>PENDING BED REQUESTS</span></div>
                <div className="stat-box"><strong>2</strong><span>PHARMACY ORDERS</span></div>
                <div className="stat-box"><strong>1</strong><span>OPEN SAFETY INCIDENTS</span></div>
            </section>

            <div className="assistant-grid">
                <section className="info-card">
                    <p className="eyebrow">FRESHNESS &amp; CAPACITY GAPS</p>
                    <h3>Stale availability &amp; workload outlook</h3>
                    <p>Advisory summary based on recorded hospital data for the next 7 days (7 confirmed appointments scheduled). Confirm staffing and supplies directly.</p>
                    <p>• Stale beds (&gt;6h): <strong>1</strong> · Stale blood groups: <strong>0</strong> · Stale ambulances: <strong>0</strong></p>
                    <p>• Unacknowledged published policies for your account: <strong>1</strong></p>
                    <p>• Active doctors with no published slots in next 7 days: <strong>0</strong></p>
                    <p>• Active nurses (not on leave) with no shifts in next 7 days: <strong>0</strong></p>
                </section>

                <section className="info-card">
                    <p className="eyebrow">POLICY SEARCH</p>
                    <h3>Search approved hospital &amp; chain policies</h3>
                    <form className="staff-actions" style={{ marginBottom: '12px' }} onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="search"
                            value={policyQuery}
                            onChange={(e) => setPolicyQuery(e.target.value)}
                            placeholder="Search policy title or text"
                        />
                        <button className="request-button" type="submit">Search</button>
                    </form>
                    {matchingPolicies.length === 0 ? (
                        <p>No published policies matched your search.</p>
                    ) : (
                        matchingPolicies.map((policy) => (
                            <p key={policy.title}>
                                <strong>{policy.title}</strong> (v{policy.version}) — {policy.summary}
                            </p>
                        ))
                    )}
                </section>
            </div>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">BOUNDED ADMINISTRATIVE SUGGESTIONS</p>
                        <h2>Human approval required before any action</h2>
                    </div>
                </div>
                {suggestions.map((suggestion) => (
                    <article key={suggestion.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">{suggestion.actioned ? 'LOGGED ACTION' : 'DRAFT SUGGESTION · NOT APPLIED'}</p>
                                <h2>{suggestion.title}</h2>
                                <p>{suggestion.detail}</p>
                            </div>
                            <span className={`status-pill ${suggestion.actioned ? 'status-confirmed' : ''}`}>
                                {suggestion.actioned ? 'Approved' : 'Awaiting approval'}
                            </span>
                        </div>
                        {!suggestion.actioned && (
                            <div className="staff-actions" style={{ marginTop: '12px' }}>
                                <button className="request-button" type="button" onClick={() => approveSuggestion(suggestion.id)}>
                                    Approve &amp; log action
                                </button>
                            </div>
                        )}
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Assistant audit log</h2></div>
                {auditLogs.map((log, idx) => (
                    <article key={idx} className="shift-row">
                        <strong>{log.workflow}</strong>
                        <span>{log.summary}</span>
                        <span>{log.by}</span>
                        <span className="shift-updated">{log.time}</span>
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
