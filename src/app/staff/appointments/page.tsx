'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface AppointmentQueueItem {
    id: number;
    reference: string;
    patientName: string;
    patientEmail: string;
    doctorName: string;
    specialty: string;
    requestedTime: string;
    slotUpdated: string;
    patientNote?: string;
    status: 'requested' | 'confirmed' | 'declined' | 'change_proposed';
    alternatives: string[];
}

const INITIAL_QUEUE: AppointmentQueueItem[] = [
    {
        id: 1,
        reference: '7a5a2c01-7c42-4d05-9228-e3aed01cdd42',
        patientName: 'Farzana Begum',
        patientEmail: 'farzana@rangpur-mail.org',
        doctorName: 'Dr. Nusrat Jahan',
        specialty: 'Cardiology · In-person',
        requestedTime: 'Sat, 19 Dec 2026 · 11:30 AM',
        slotUpdated: '30 mins ago',
        patientNote: 'Would prefer a morning consultation if possible.',
        status: 'requested',
        alternatives: ['Mon, 21 Dec · 10:30 AM', 'Wed, 23 Dec · 4:00 PM'],
    },
    {
        id: 2,
        reference: '2b81f019-9e12-4c77-a201-88aa4090bc12',
        patientName: 'Kamrul Hasan',
        patientEmail: 'kamrul.hasan@mail.org',
        doctorName: 'Dr. Nusrat Jahan',
        specialty: 'Cardiology · Video consultation',
        requestedTime: 'Wed, 16 Dec 2026 · 4:00 PM',
        slotUpdated: '45 mins ago',
        patientNote: 'Follow-up ECG review from last month.',
        status: 'requested',
        alternatives: ['Thu, 17 Dec · 4:30 PM', 'Sat, 19 Dec · 3:00 PM'],
    },
    {
        id: 3,
        reference: '4c90e112-1a44-4d88-b310-55cc1182ef44',
        patientName: 'Mizanur Rahman',
        patientEmail: 'mizanur@mail.org',
        doctorName: 'Dr. Rashedul Karim',
        specialty: 'Internal Medicine · In-person',
        requestedTime: 'Thu, 17 Dec 2026 · 10:00 AM',
        slotUpdated: '1 hour ago',
        status: 'requested',
        alternatives: ['Sun, 20 Dec · 11:00 AM'],
    },
];

export default function StaffAppointmentsPage() {
    const [items, setItems] = useState<AppointmentQueueItem[]>(INITIAL_QUEUE);
    const [selectedAlt, setSelectedAlt] = useState<Record<number, string>>({});
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const pendingCount = items.filter((item) => item.status === 'requested').length;

    const decide = (id: number, action: 'confirm' | 'decline' | 'propose') => {
        if (action === 'propose' && !selectedAlt[id]) {
            return;
        }
        setItems((prev) =>
            prev.map((item) => {
                if (item.id !== id) {
                    return item;
                }
                if (action === 'confirm') {
                    return { ...item, status: 'confirmed' };
                }
                if (action === 'decline') {
                    return { ...item, status: 'declined' };
                }
                return {
                    ...item,
                    status: 'change_proposed',
                    requestedTime: selectedAlt[id],
                };
            })
        );
        setStatusMessage(
            action === 'confirm'
                ? 'Appointment confirmed and patient notified.'
                : action === 'decline'
                    ? 'Appointment declined and slot released.'
                    : `Alternative slot (${selectedAlt[id]}) proposed to patient.`
        );
    };

    return (
        <StaffShell active="appointments">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> HOSPITAL WORKSPACE</p>
                    <h1>Appointment <em>requests.</em></h1>
                    <p>Review and respond to requests for your hospital. A confirmation reserves the selected time.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>pending<br />requests</span></div>
            </section>

            {statusMessage && <div className="notice notice-success" role="status">{statusMessage}</div>}

            {items.length === 0 ? (
                <section className="empty-state staff-empty">
                    <span className="empty-symbol" aria-hidden="true">✓</span>
                    <h2>Queue is clear</h2>
                    <p>New appointment requests for your hospital will appear here.</p>
                </section>
            ) : (
                <section className="staff-request-list" aria-label="Pending appointment requests">
                    {items.map((appointment) => (
                        <article key={appointment.id} className="staff-request">
                            <div className="staff-request-head">
                                <div>
                                    <p className="eyebrow">{appointment.reference}</p>
                                    <h2>{appointment.patientName}</h2>
                                    <p>{appointment.patientEmail}</p>
                                </div>
                                <span className={`status-pill status-${appointment.status.replace('_', '-')}`}>
                                    {appointment.status.replace('_', ' ').toUpperCase()}
                                </span>
                            </div>
                            <div className="staff-request-meta">
                                <div>
                                    <span>DOCTOR</span>
                                    <strong>{appointment.doctorName}</strong>
                                    <small>{appointment.specialty}</small>
                                </div>
                                <div>
                                    <span>REQUESTED TIME</span>
                                    <strong>{appointment.requestedTime}</strong>
                                    <small>Slot updated {appointment.slotUpdated}</small>
                                </div>
                            </div>
                            {appointment.patientNote && (
                                <div className="patient-note">
                                    <span>PATIENT NOTE</span>
                                    <p>{appointment.patientNote}</p>
                                </div>
                            )}
                            {appointment.status === 'requested' && (
                                <div className="staff-actions">
                                    <button className="request-button" type="button" onClick={() => decide(appointment.id, 'confirm')}>Confirm appointment</button>
                                    <button className="secondary-button" type="button" onClick={() => decide(appointment.id, 'decline')}>Decline</button>
                                    <div className="propose-form">
                                        <label className="visually-hidden" htmlFor={`slot-${appointment.id}`}>Alternative appointment time</label>
                                        <select
                                            id={`slot-${appointment.id}`}
                                            value={selectedAlt[appointment.id] || ''}
                                            onChange={(e) => setSelectedAlt((prev) => ({ ...prev, [appointment.id]: e.target.value }))}
                                        >
                                            <option value="">Propose another time</option>
                                            {appointment.alternatives.map((alt) => (
                                                <option key={alt} value={alt}>{alt}</option>
                                            ))}
                                        </select>
                                        <button className="secondary-button" type="button" onClick={() => decide(appointment.id, 'propose')}>Send proposal</button>
                                    </div>
                                </div>
                            )}
                        </article>
                    ))}
                </section>
            )}
        </StaffShell>
    );
}
