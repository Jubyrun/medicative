'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

export default function StaffOperationsPage() {
    const [incidents, setIncidents] = useState([
        { id: 1, category: 'Patient Safety', severity: 'MEDIUM', description: 'Waiting area wheelchair brake latch inspected and queued for maintenance.', status: 'open', time: '2 hours ago', correctiveAction: '' },
    ]);
    const [policies, setPolicies] = useState([
        { id: 1, title: 'Blood Cold-Chain & Emergency Transfer Protocol', version: 2, status: 'published', body: 'Temperature logs must be verified every 4 hours with dual clinician countersignature prior to blood unit issue.', acks: 14, acked: false },
    ]);
    const [trainings, setTrainings] = useState([
        { id: 1, provider: 'Bangladesh College of Nursing Extension', title: 'Sepsis Triage & Escalation Drill', date: '18 Dec 2026', enrolled: 12, joined: false },
    ]);
    const [networkPrograms, setNetworkPrograms] = useState([
        { id: 1, title: 'Northern Districts Cross-Hospital Diagnostics Sharing', status: 'Active', startsOn: '1 Dec 2026', hospitalsCount: 5, participating: true },
        { id: 2, title: 'Monsoon Maternal Readiness Corridor', status: 'Open', startsOn: '10 Jan 2027', hospitalsCount: 3, participating: false },
    ]);
    const [agreements, setAgreements] = useState([
        {
            id: 1,
            status: 'signed',
            signedAt: '1 Nov 2026',
            title: 'Medicative Software & Shared Diagnostics Program Agreement',
            monthlyFee: 5000,
            shareNotes: '10% coordination share on eligible cross-hospital diagnostics only',
            termsSummary: 'Platform software subscription billed separately from shared diagnostics coordination settlements.',
            statement: { period: '1 Dec 2026–31 Dec 2026', revenue: 28400, costs: 9200, share: 1920, status: 'draft' },
        },
    ]);
    const [notice, setNotice] = useState<string | null>(null);

    return (
        <StaffShell active="operations">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> HOSPITAL MANAGEMENT</p>
                    <h1>Operations <em>workspace.</em></h1>
                    <p>Safety reports, approved policies, training, network collaboration, health education, and agreement-backed reporting.</p>
                </div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <div className="operations-grid" style={{ width: '100%' }}>
                <section className="feedback-panel">
                    <p className="eyebrow">SAFETY</p>
                    <h2>Report an incident</h2>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            setIncidents((prev) => [
                                {
                                    id: Date.now(),
                                    category: String(fd.get('category') || 'Patient safety'),
                                    severity: String(fd.get('severity') || 'medium').toUpperCase(),
                                    description: String(fd.get('description') || ''),
                                    status: 'open',
                                    time: 'just now',
                                    correctiveAction: '',
                                },
                                ...prev,
                            ]);
                            setNotice('Safety incident logged for corrective review.');
                            e.currentTarget.reset();
                        }}
                    >
                        <label>Category<select name="category"><option>Patient safety</option><option>Staff safety</option><option>Equipment</option><option>Security</option></select></label>
                        <label>Severity<select name="severity" defaultValue="medium"><option value="low">low</option><option value="medium">medium</option><option value="high">high</option><option value="critical">critical</option></select></label>
                        <label>Description<textarea name="description" required maxLength={4000}></textarea></label>
                        <button className="request-button" type="submit">Submit safety report</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">POLICY</p>
                    <h2>Draft a hospital policy</h2>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            setPolicies((prev) => [
                                { id: Date.now(), title: String(fd.get('title') || ''), version: 1, status: 'draft', body: String(fd.get('body') || ''), acks: 0, acked: false },
                                ...prev,
                            ]);
                            setNotice('Policy draft saved.');
                            e.currentTarget.reset();
                        }}
                    >
                        <label>Title<input name="title" required maxLength={255} /></label>
                        <label>Policy text<textarea name="body" required rows={4}></textarea></label>
                        <button className="request-button" type="submit">Save draft</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">TRAINING</p>
                    <h2>Publish training</h2>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            setTrainings((prev) => [
                                { id: Date.now(), provider: String(fd.get('provider') || 'Hospital training'), title: String(fd.get('title') || ''), date: '22 Dec 2026', enrolled: 0, joined: false },
                                ...prev,
                            ]);
                            setNotice('Training program published.');
                            e.currentTarget.reset();
                        }}
                    >
                        <label>Program title<input name="title" required /></label>
                        <label>Training provider<input name="provider" placeholder="University or medical partner" /></label>
                        <label>Capacity<input type="number" min={1} defaultValue={20} /></label>
                        <button className="request-button" type="submit">Publish program</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">COMMERCIAL TERMS</p>
                    <h2>Record an agreement</h2>
                    <p className="form-help">Software subscription fees are tracked separately from revenue/profit sharing.</p>
                    <form
                        className="feedback-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            setAgreements((prev) => [
                                {
                                    id: Date.now(),
                                    status: 'draft',
                                    signedAt: '',
                                    title: String(fd.get('title') || ''),
                                    monthlyFee: Number(fd.get('fee') || 0),
                                    shareNotes: String(fd.get('notes') || ''),
                                    termsSummary: String(fd.get('terms') || ''),
                                    statement: { period: '1 Jan 2027–31 Jan 2027', revenue: 0, costs: 0, share: 0, status: 'draft' },
                                },
                                ...prev,
                            ]);
                            setNotice('Commercial draft agreement saved.');
                            e.currentTarget.reset();
                        }}
                    >
                        <label>Agreement title<input name="title" required /></label>
                        <label>Monthly software fee (BDT)<input name="fee" type="number" defaultValue={5000} /></label>
                        <label>Revenue/profit-share notes<input name="notes" placeholder="Defined share on shared diagnostics only" /></label>
                        <label>Terms summary<textarea name="terms" rows={2} required></textarea></label>
                        <button className="request-button" type="submit">Save draft agreement</button>
                    </form>
                </section>
            </div>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Safety reports</h2></div>
                {incidents.map((incident) => (
                    <article key={incident.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">{incident.category} · {incident.severity}</p>
                                <h3>{incident.description}</h3>
                                <p>Reported {incident.time} · {incident.status.toUpperCase()}</p>
                            </div>
                        </div>
                        {incident.status !== 'resolved' ? (
                            <form
                                className="staff-actions"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const fd = new FormData(e.currentTarget);
                                    const action = String(fd.get('corrective_action') || '');
                                    setIncidents((prev) => prev.map((inc) => (inc.id === incident.id ? { ...inc, status: 'resolved', correctiveAction: action } : inc)));
                                    setNotice('Safety incident resolved.');
                                }}
                            >
                                <input name="corrective_action" placeholder="Corrective action" required />
                                <button className="request-button" type="submit">Resolve</button>
                            </form>
                        ) : (
                            <p className="workflow-note">{incident.correctiveAction}</p>
                        )}
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Policies &amp; training</h2></div>
                {policies.map((policy) => (
                    <article key={policy.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">VERSION {policy.version} · {policy.status.toUpperCase()}</p>
                                <h3>{policy.title}</h3>
                            </div>
                        </div>
                        <p>{policy.body}</p>
                        <div className="staff-actions">
                            {policy.status === 'draft' && (
                                <button
                                    className="request-button"
                                    type="button"
                                    onClick={() => {
                                        setPolicies((prev) => prev.map((p) => (p.id === policy.id ? { ...p, status: 'published' } : p)));
                                        setNotice('Policy published.');
                                    }}
                                >
                                    Publish policy
                                </button>
                            )}
                            {policy.status === 'published' && !policy.acked && (
                                <button
                                    className="secondary-button"
                                    type="button"
                                    onClick={() => {
                                        setPolicies((prev) => prev.map((p) => (p.id === policy.id ? { ...p, acks: p.acks + 1, acked: true } : p)));
                                        setNotice('Policy acknowledgement recorded.');
                                    }}
                                >
                                    Acknowledge
                                </button>
                            )}
                            <span>{policy.acks} acknowledgements</span>
                        </div>
                    </article>
                ))}

                {trainings.map((tr) => (
                    <article key={tr.id} className="nurse-card" style={{ marginBottom: '12px' }}>
                        <div className="nurse-card-head">
                            <div>
                                <p className="eyebrow">{tr.provider}</p>
                                <h3>{tr.title}</h3>
                                <p>{tr.date} · {tr.enrolled} enrolled</p>
                            </div>
                            <button
                                className="secondary-button"
                                type="button"
                                disabled={tr.joined}
                                onClick={() => {
                                    setTrainings((prev) => prev.map((t) => (t.id === tr.id ? { ...t, enrolled: t.enrolled + 1, joined: true } : t)));
                                    setNotice(`Enrolled in ${tr.title}.`);
                                }}
                            >
                                {tr.joined ? 'Enrolled' : 'Enroll'}
                            </button>
                        </div>
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Network programs</h2></div>
                {networkPrograms.map((np) => (
                    <article key={np.id} className="shift-row">
                        <strong>{np.title}</strong>
                        <span>{np.status} · {np.startsOn}</span>
                        <span>{np.hospitalsCount} participating hospitals</span>
                        {np.participating ? (
                            <span className="status-pill status-confirmed">Participating</span>
                        ) : (
                            <button
                                className="secondary-button"
                                type="button"
                                onClick={() => {
                                    setNetworkPrograms((prev) => prev.map((p) => (p.id === np.id ? { ...p, participating: true, hospitalsCount: p.hospitalsCount + 1 } : p)));
                                    setNotice(`Joined ${np.title}.`);
                                }}
                            >
                                Join program
                            </button>
                        )}
                    </article>
                ))}
            </section>

            <section className="results-section" style={{ width: '100%' }}>
                <div className="section-heading"><h2>Agreements and settlement statements</h2></div>
                {agreements.map((agreement) => (
                    <article key={agreement.id} className="staff-request" style={{ marginBottom: '14px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">{agreement.status.toUpperCase()} {agreement.signedAt ? `· SIGNED ${agreement.signedAt}` : ''}</p>
                                <h3>{agreement.title}</h3>
                                <p>Software fee: ৳{agreement.monthlyFee.toFixed(2)}/month · Share model: {agreement.shareNotes}</p>
                            </div>
                        </div>
                        <p>{agreement.termsSummary}</p>
                        <div className="patient-note" style={{ marginTop: '12px' }}>
                            <p>
                                <strong>Statement {agreement.statement.period}</strong> · Revenue ৳{agreement.statement.revenue.toFixed(2)} · Costs ৳{agreement.statement.costs.toFixed(2)} · Share ৳{agreement.statement.share.toFixed(2)} · Status: <strong>{agreement.statement.status.toUpperCase()}</strong>
                            </p>
                        </div>
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
