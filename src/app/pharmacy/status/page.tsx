'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import { loadWorkflowRecord } from '@/lib/workflowState';

interface StoredPharmacyOrder {
    reference: string;
    productName: string;
    hospitalName: string;
    sellerName: string;
    quantity: number;
    totalPrice: string;
    fulfillmentMethod: string;
    deliveryAddress: string;
    status: string;
}

const DEFAULT_ORDER: StoredPharmacyOrder = {
    reference: 'c90a8832-119b-4f7c-8cd1-77a28c9c1001',
    productName: 'Paracetamol 500 mg (Strip of 10)',
    hospitalName: 'Northfield Community Hospital',
    sellerName: 'Northfield Licensed Pharmacy',
    quantity: 2,
    totalPrice: '30.00',
    fulfillmentMethod: 'delivery',
    deliveryAddress: 'Station Road, Rangpur',
    status: 'confirmed',
};

export default function PharmacyStatusPage() {
    const [order, setOrder] = useState<StoredPharmacyOrder>(DEFAULT_ORDER);
    const [verified, setVerified] = useState(true);

    useEffect(() => {
        const saved = loadWorkflowRecord<StoredPharmacyOrder>('pharmacy_order');
        if (saved) {
            setOrder(saved);
        }
    }, []);

    return (
        <PublicShell active="pharmacy" mainClassName="workflow-main">
            <section className="workflow-heading">
                <p className="eyebrow">PHARMACY ORDER</p>
                <h1>Track your <em>order.</em></h1>
                <p>The responsible pharmacy reviews stock and any prescription requirement. A request is not an order confirmation.</p>
            </section>

            {verified ? (
                <section className="request-record">
                    <div className="request-record-heading">
                        <div>
                            <p className="eyebrow">{order.reference}</p>
                            <h2>{order.productName}</h2>
                            <p>{order.hospitalName} · {order.sellerName}</p>
                        </div>
                        <span className={`status-pill status-${order.status}`}>{order.status.toUpperCase()}</span>
                    </div>
                    <dl className="request-details">
                        <div><dt>Quantity</dt><dd>{order.quantity}</dd></div>
                        <div><dt>Provider-listed total</dt><dd>৳ {order.totalPrice}</dd></div>
                        <div><dt>Fulfillment</dt><dd>{order.fulfillmentMethod}</dd></div>
                        <div><dt>Address / Pickup</dt><dd>{order.deliveryAddress}</dd></div>
                    </dl>
                    <p className="workflow-note">The pharmacy must confirm stock, price, prescription review, and fulfilment.</p>
                    <div className="staff-actions" style={{ marginTop: '14px' }}>
                        <button className="secondary-button" type="button" onClick={() => setVerified(false)}>Check another email</button>
                    </div>
                </section>
            ) : (
                <section className="lookup-panel">
                    <div>
                        <h2>Check an existing order</h2>
                        <form className="lookup-form" onSubmit={(e) => { e.preventDefault(); setVerified(true); }}>
                            <label>Email address<input name="patient_email" type="email" required /></label>
                            <button className="request-button" type="submit">View status</button>
                        </form>
                    </div>
                </section>
            )}

            <Link className="back-link" href="/pharmacy/">← Back to pharmacy</Link>
        </PublicShell>
    );
}
