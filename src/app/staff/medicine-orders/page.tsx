'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface MedicineOrderItem {
    id: number;
    reference: string;
    patientName: string;
    patientEmail: string;
    productTitle: string;
    sellerName: string;
    quantity: number;
    unitPrice: number;
    rxReference: string;
    deliveryAddress: string;
    status: 'requested' | 'confirmed' | 'declined';
}

const INITIAL_ORDERS: MedicineOrderItem[] = [
    {
        id: 1,
        reference: 'c90a8832-119b-4f7c-8cd1-77a28c9c1001',
        patientName: 'Salma Khatun',
        patientEmail: 'salma@rangpur-mail.org',
        productTitle: 'Paracetamol 500 mg (Strip of 10)',
        sellerName: 'Northfield Licensed Pharmacy',
        quantity: 2,
        unitPrice: 15,
        rxReference: 'Not required (OTC)',
        deliveryAddress: 'Station Road, Rangpur',
        status: 'requested',
    },
    {
        id: 2,
        reference: 'f410d228-9c33-4a12-8b90-4410ce99021b',
        patientName: 'Tareq Aziz',
        patientEmail: 'tareq.aziz@mail.org',
        productTitle: 'Metformin XR 500 mg',
        sellerName: 'Northfield Licensed Pharmacy',
        quantity: 3,
        unitPrice: 45,
        rxReference: 'RX-RGP-2026-8841',
        deliveryAddress: 'Dhap Chikli Vata, Rangpur',
        status: 'requested',
    },
];

export default function StaffMedicineOrdersPage() {
    const [orders, setOrders] = useState<MedicineOrderItem[]>(INITIAL_ORDERS);
    const [notice, setNotice] = useState<string | null>(null);

    const pendingCount = orders.filter((o) => o.status === 'requested').length;

    const decide = (id: number, status: 'confirmed' | 'declined') => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
        setNotice(`Medicine order marked ${status}.`);
    };

    return (
        <StaffShell active="pharmacy">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow">HOSPITAL PHARMACY</p>
                    <h1>Medicine <em>orders.</em></h1>
                    <p>Review stock and prescription requirements before confirming an order.</p>
                </div>
                <div className="queue-count"><strong>{pendingCount}</strong><span>pending<br />orders</span></div>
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
                        <div><span>PRODUCT</span><strong>{order.productTitle}</strong><small>Seller: {order.sellerName}</small></div>
                        <div><span>ORDER</span><strong>{order.quantity} × ৳ {order.unitPrice.toFixed(2)}</strong><small>Rx reference: {order.rxReference}</small></div>
                    </div>
                    <p>Delivery: {order.deliveryAddress}</p>
                    {order.status === 'requested' && (
                        <div className="staff-actions">
                            <button className="request-button" type="button" onClick={() => decide(order.id, 'confirmed')}>Confirm after review</button>
                            <button className="secondary-button" type="button" onClick={() => decide(order.id, 'declined')}>Decline</button>
                        </div>
                    )}
                </article>
            ))}
        </StaffShell>
    );
}
