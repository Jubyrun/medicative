'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface AmbulanceQueueItem {
    id: number;
    reference: string;
    patientName: string;
    patientPhone: string;
    providerLabel: string;
    district: string;
    pickup: string;
    destination: string;
    status: 'requested' | 'confirmed' | 'declined';
}

const INITIAL_REQUESTS: AmbulanceQueueItem[] = [
    {
        id: 1,
        reference: '7a5a2c01-7c42-4d05-9228-e3aed01cdd42',
        patientName: 'Farzana Begum',
        patientPhone: '+880 1711 204 812',
        providerLabel: 'Northfield ALS Ambulance 01',
        district: 'Rangpur',
        pickup: 'Jahaj Company More, Rangpur',
        destination: 'Northfield Emergency Unit',
        status: 'requested',
    },
    {
        id: 2,
        reference: '1b90f441-5521-4e82-9a10-3c44b89a012d',
        patientName: 'Mahmudul Haque',
        patientPhone: '+880 1755 812 904',
        providerLabel: 'Meghna Community Ambulance 02',
        district: 'Cumilla',
        pickup: 'Kandirpar, Cumilla',
        destination: 'Cumilla Medical College',
        status: 'confirmed',
    },
];

export default function StaffAmbulanceRequestsPage() {
    const [requests, setRequests] = useState(INITIAL_REQUESTS);
    const [notice, setNotice] = useState<string | null>(null);

    const pendingCount = requests.filter((r) => r.status === 'requested').length;

    const decide = (id: number, status: 'confirmed' | 'declined') => {
        setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
        setNotice(`Ambulance request marked ${status}.`);
    };

    return (
        <StaffShell active="ambulances">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> PROVIDER WORKSPACE</p>
                    <h1>Ambulance <em>requests.</em></h1>
                    <p>Review and respond to requests for your hospital provider. Confirmation is not a dispatch status.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>pending<br />requests</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            {requests.map((req) => (
                <article key={req.id} className="staff-request" style={{ marginBottom: '14px' }}>
                    <div className="staff-request-head">
                        <div>
                            <p className="eyebrow">{req.reference}</p>
                            <h2>{req.patientName}</h2>
                            <p>{req.patientPhone}</p>
                        </div>
                        <span className={`status-pill status-${req.status}`}>{req.status.toUpperCase()}</span>
                    </div>
                    <div className="staff-request-meta">
                        <div><span>PROVIDER</span><strong>{req.providerLabel}</strong><small>{req.district}</small></div>
                        <div><span>PICKUP</span><strong>{req.pickup}</strong><small>Destination: {req.destination}</small></div>
                    </div>
                    {req.status === 'requested' && (
                        <div className="staff-actions">
                            <button className="request-button" type="button" onClick={() => decide(req.id, 'confirmed')}>Confirm request</button>
                            <button className="secondary-button" type="button" onClick={() => decide(req.id, 'declined')}>Decline</button>
                        </div>
                    )}
                    <p className="freshness">Confirmation notifies the patient of provider acceptance; dispatch is coordinated directly with the patient.</p>
                </article>
            ))}
        </StaffShell>
    );
}
