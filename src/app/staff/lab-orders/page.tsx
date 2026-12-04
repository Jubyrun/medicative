'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface LabOrderQueueItem {
    id: number;
    reference: string;
    patientName: string;
    patientEmail: string;
    testName: string;
    labName: string;
    receivedAt: string;
    resultStatus: 'pending' | 'sample_collected' | 'result_ready';
    resultSummary: string;
    note?: string;
    status: 'requested' | 'confirmed' | 'declined';
}

const INITIAL_ORDERS: LabOrderQueueItem[] = [
    {
        id: 1,
        reference: '7a5a2c01-7c42-4d05-9228-e3aed01cdd42',
        patientName: 'Farzana Begum',
        patientEmail: 'farzana@rangpur-mail.org',
        testName: 'Complete Blood Count (CBC)',
        labName: 'North Star Diagnostics',
        receivedAt: 'Thu, 3 Dec 2026 · 10:30 AM',
        resultStatus: 'pending',
        resultSummary: '',
        note: 'Ordered prior to Sunday cardiology follow-up with Dr. Nusrat Jahan.',
        status: 'requested',
    },
    {
        id: 2,
        reference: '6e42b109-3f88-4c11-9b7a-1180bc22df05',
        patientName: 'Rafiqul Islam',
        patientEmail: 'rafiq.islam@mail.org',
        testName: 'HbA1c & Lipid Profile',
        labName: 'Northfield Diagnostic Wing',
        receivedAt: 'Thu, 3 Dec 2026 · 11:15 AM',
        resultStatus: 'sample_collected',
        resultSummary: 'Morning fasting draw logged at reception counter 2.',
        status: 'confirmed',
    },
];

export default function StaffLabOrdersPage() {
    const [orders, setOrders] = useState<LabOrderQueueItem[]>(INITIAL_ORDERS);
    const [notice, setNotice] = useState<string | null>(null);

    const pendingCount = orders.filter((o) => o.status === 'requested').length;

    const decide = (id: number, status: 'confirmed' | 'declined') => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
        setNotice(`Laboratory request ${status}.`);
    };

    const updateResult = (id: number, resultStatus: LabOrderQueueItem['resultStatus'], resultSummary: string) => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, resultStatus, resultSummary } : o)));
        setNotice('Diagnostic result status updated.');
    };

    return (
        <StaffShell active="lab-orders">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow"><span className="eyebrow-line"></span> LABORATORY WORKSPACE</p>
                    <h1>Test <em>requests.</em></h1>
                    <p>Review patient requests for tests listed by laboratories at your hospital and update result progress.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>pending<br />requests</span></div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            {orders.map((order) => (
                <article key={order.id} className="staff-request" style={{ marginBottom: '14px' }}>
                    <div className="staff-request-head">
                        <div>
                            <p className="eyebrow">{order.reference}</p>
                            <h2>{order.patientName}</h2>
                            <p>{order.patientEmail}</p>
                        </div>
                        <span className={`status-pill status-${order.status}`}>{order.status.toUpperCase()}</span>
                    </div>
                    <div className="staff-request-meta">
                        <div><span>TEST</span><strong>{order.testName}</strong><small>{order.labName}</small></div>
                        <div><span>REQUEST RECEIVED</span><strong>{order.receivedAt}</strong><small>Result status: {order.resultStatus.replace('_', ' ')}</small></div>
                    </div>
                    {order.note && <div className="patient-note"><span>PATIENT NOTE</span><p>{order.note}</p></div>}

                    {order.status === 'requested' && (
                        <div className="staff-actions">
                            <button className="request-button" type="button" onClick={() => decide(order.id, 'confirmed')}>Confirm request</button>
                            <button className="secondary-button" type="button" onClick={() => decide(order.id, 'declined')}>Decline</button>
                        </div>
                    )}

                    {order.status === 'confirmed' && (
                        <form
                            className="staff-actions"
                            onSubmit={(e) => {
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                updateResult(
                                    order.id,
                                    fd.get('result_status') as LabOrderQueueItem['resultStatus'],
                                    String(fd.get('result_summary') || '')
                                );
                            }}
                        >
                            <select name="result_status" defaultValue={order.resultStatus}>
                                <option value="pending">Pending</option>
                                <option value="sample_collected">Collected</option>
                                <option value="result_ready">Result ready</option>
                            </select>
                            <input name="result_summary" defaultValue={order.resultSummary} placeholder="Result summary or pickup note" />
                            <button className="request-button" type="submit">Update result</button>
                        </form>
                    )}
                </article>
            ))}
        </StaffShell>
    );
}
