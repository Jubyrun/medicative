'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';
import { BED_UNITS } from '@/data/networkData';

interface BedQueueItem {
    id: number;
    patientName: string;
    patientEmail: string;
    ward: string;
    bedLabel: string;
    admissionDate: string;
    status: 'requested' | 'confirmed' | 'declined';
}

const INITIAL_RESERVATIONS: BedQueueItem[] = [
    {
        id: 1,
        patientName: 'Hasan Mahmud',
        patientEmail: 'hasan@rangpur-mail.org',
        ward: 'General Medicine',
        bedLabel: 'W1-B04',
        admissionDate: '15 Dec 2026',
        status: 'requested',
    },
    {
        id: 2,
        patientName: 'Anwara Khatun',
        patientEmail: 'anwara@mail.org',
        ward: 'Critical Care',
        bedLabel: 'ICU-02',
        admissionDate: '14 Dec 2026',
        status: 'requested',
    },
];

export default function StaffBedsPage() {
    const [reservations, setReservations] = useState<BedQueueItem[]>(INITIAL_RESERVATIONS);
    const [notice, setNotice] = useState<string | null>(null);

    const pendingCount = reservations.filter((r) => r.status === 'requested').length;

    const decide = (id: number, status: 'confirmed' | 'declined') => {
        setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
        setNotice(`Admission request marked ${status}.`);
    };

    return (
        <StaffShell active="beds">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow">HOSPITAL OPERATIONS</p>
                    <h1>Bed <em>operations.</em></h1>
                    <p>Review admission requests and keep provider-reported capacity current.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>pending<br />requests</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <section className="results-section">
                <div className="section-heading"><h2>Pending requests</h2></div>
                {reservations.map((reservation) => (
                    <article key={reservation.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <h2>{reservation.patientName}</h2>
                                <p>{reservation.patientEmail}</p>
                            </div>
                            <span className={`status-pill status-${reservation.status}`}>{reservation.status.toUpperCase()}</span>
                        </div>
                        <p>{reservation.ward} · {reservation.bedLabel} · {reservation.admissionDate}</p>
                        {reservation.status === 'requested' && (
                            <div className="staff-actions">
                                <button className="request-button" type="button" onClick={() => decide(reservation.id, 'confirmed')}>Confirm admission</button>
                                <button className="secondary-button" type="button" onClick={() => decide(reservation.id, 'declined')}>Decline</button>
                            </div>
                        )}
                    </article>
                ))}
            </section>

            <section className="results-section">
                <div className="section-heading"><h2>Bed inventory</h2></div>
                {BED_UNITS.map((bed) => (
                    <article key={bed.id} className="shift-row">
                        <strong>{bed.ward} / {bed.bedLabel}</strong>
                        <span>{bed.bedType.toUpperCase()}</span>
                        <span>{bed.status.toUpperCase()}</span>
                        <span>Updated {bed.updatedLabel}</span>
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
