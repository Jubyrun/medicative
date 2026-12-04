'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import StaffShell from '@/components/StaffShell';

interface CaseRecord {
    id: number;
    status: string;
    patientName: string;
    clinicianName: string;
    summary: string;
}

const INITIAL_RECORDS: CaseRecord[] = [
    {
        id: 101,
        status: 'active',
        patientName: 'Farzana Begum',
        clinicianName: 'Dr. Nusrat Jahan',
        summary: 'Follow-up ECG review and ambulatory blood pressure monitoring plan; lipid panel scheduled for Sunday.',
    },
    {
        id: 104,
        status: 'active',
        patientName: 'Rafiqul Islam',
        clinicianName: 'Dr. Rashedul Karim',
        summary: 'Type 2 diabetes glycemic review; Metformin ER titrated and dietary counseling provided.',
    },
    {
        id: 108,
        status: 'active',
        patientName: 'Mahmudul Haque',
        clinicianName: 'Dr. Tariqul Islam',
        summary: 'Acute respiratory distress stabilized; follow-up pulmonary function and imaging planned.',
    },
];

export default function StaffCaseRecordsPage() {
    const [records, setRecords] = useState<CaseRecord[]>(INITIAL_RECORDS);
    const [notice, setNotice] = useState<string | null>(null);

    const handleCreate = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const fd = new FormData(form);
        const nextRecord: CaseRecord = {
            id: Math.floor(110 + Math.random() * 90),
            status: 'active',
            patientName: String(fd.get('patient_name') || ''),
            clinicianName: 'Dr. Nusrat Jahan',
            summary: String(fd.get('summary') || ''),
        };
        setRecords((prev) => [nextRecord, ...prev]);
        setNotice(`Clinical record #${nextRecord.id} created with documented patient consent.`);
        form.reset();
    };

    return (
        <StaffShell active="case-records">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow">AUTHORIZED CLINICAL WORKSPACE</p>
                    <h1>Case <em>records.</em></h1>
                    <p>Records are restricted to your hospital. Patient consent is recorded at creation; access to each record is audited.</p>
                </div>
                <div className="queue-count"><strong>{records.length}</strong><span>records</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <section className="feedback-panel clinical-compose">
                <p className="eyebrow">NEW CLINICAL RECORD</p>
                <h2>Create a record</h2>
                <form className="feedback-form" onSubmit={handleCreate}>
                    <label>Patient name<input name="patient_name" required /></label>
                    <label>Patient email <span>(optional)</span><input name="patient_email" type="email" /></label>
                    <label>Case summary<textarea name="summary" rows={3} maxLength={4000} required></textarea></label>
                    <label>Clinical notes<textarea name="clinical_notes" rows={5} maxLength={12000}></textarea></label>
                    <label>Documents <span>(PDF, JPG, PNG; up to 5 files, 10 MB each; stored privately)</span><input type="file" multiple accept="application/pdf,image/jpeg,image/png" /></label>
                    <label className="consent-check">
                        <input type="checkbox" name="patient_consent" value="1" required defaultChecked />
                        <span>I confirm patient consent for this record to be created within this hospital’s authorized care workflow.</span>
                    </label>
                    <button className="request-button" type="submit">Save record</button>
                </form>
            </section>

            <section className="results-section">
                <div className="section-heading"><h2>Hospital records</h2></div>
                {records.map((record) => (
                    <article key={record.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">RECORD #{record.id} · {record.status}</p>
                                <h2>{record.patientName}</h2>
                                <p>{record.clinicianName}</p>
                            </div>
                            <span className="status-pill status-confirmed">Consent recorded</span>
                        </div>
                        <p>{record.summary}</p>
                        <Link className="contact-link" href="/staff/case-record/">Open record and access history →</Link>
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
