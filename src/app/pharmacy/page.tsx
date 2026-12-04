'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import { DISTRICTS, MEDICINES } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

export default function PharmacyPage() {
    const router = useRouter();
    const [q, setQ] = useState('');
    const [district, setDistrict] = useState('');
    const [createdRef, setCreatedRef] = useState<string | null>(null);

    const filteredProducts = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return MEDICINES.filter((item) => {
            if (district && item.district !== district) {
                return false;
            }
            if (needle) {
                const hay = `${item.name} ${item.genericName} ${item.hospitalName} ${item.sellerName}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }, [district, q]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>, product: (typeof MEDICINES)[number]) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const qty = Number(formData.get('quantity') || 1);
        const reference = createUuid();
        saveWorkflowRecord('pharmacy_order', {
            reference,
            productName: `${product.name} ${product.strength}`,
            hospitalName: product.hospitalName,
            sellerName: product.sellerName,
            quantity: qty,
            totalPrice: (product.price * qty).toFixed(2),
            fulfillmentMethod: String(formData.get('fulfillment_method') || 'delivery'),
            deliveryAddress: String(formData.get('delivery_address') || 'Outpatient pharmacy counter pickup'),
            status: 'requested',
        });
        setCreatedRef(reference);
        form.reset();
        const details = form.closest('details');
        if (details) {
            details.open = false;
        }
    };

    return (
        <PublicShell active="pharmacy">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow">HOSPITAL PHARMACIES</p>
                    <h1>Medicine, <em>verified.</em></h1>
                    <p className="intro-text">Listings identify the responsible hospital pharmacy. Stock and prices are provider-reported and may change; pharmacy review is required before orders are confirmed.</p>
                </div>
            </section>

            {createdRef && (
                <div className="notice notice-success directory-alert" role="status">
                    <strong>Order request sent to the pharmacy.</strong>
                    <span>Reference: <code>{createdRef}</code></span>
                    <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                        onClick={() => router.push('/pharmacy/status/')}
                    >
                        Track order status →
                    </button>
                </div>
            )}

            <section className="search-panel">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="search-field">
                        <span className="field-label">SEARCH MEDICINES</span>
                        <span className="input-wrap">
                            <span className="search-icon"></span>
                            <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or generic" />
                        </span>
                    </label>
                    <label className="select-field">
                        <span className="field-label">DISTRICT</span>
                        <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)}>
                            <option value="">All districts</option>
                            {DISTRICTS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                    <button className="search-button" type="submit">Search</button>
                </form>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow">PROVIDER LISTINGS</p>
                        <h2>Medicines <span className="result-count">{filteredProducts.length}</span></h2>
                    </div>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="empty-state">
                        <h3>No matching in-stock listings</h3>
                        <p>Contact a participating hospital pharmacy directly.</p>
                    </div>
                ) : (
                    filteredProducts.map((product) => (
                        <article key={product.id} className="medicine-row">
                            <div className="medicine-symbol" aria-hidden="true">Rx</div>
                            <div className="provider-main">
                                <div className="provider-topline">
                                    <p className="provider-specialty">{product.genericName}</p>
                                    <span className="status-pill status-confirmed">Provider listed</span>
                                </div>
                                <h3>{product.name} <span>{product.strength}</span></h3>
                                <p className="hospital-line">{product.hospitalName} · {product.district} · {product.sellerName}</p>
                                <p className="freshness">Stock and price updated {product.updatedLabel} · {product.stock} listed units</p>
                            </div>
                            <div className="medicine-aside">
                                <strong>৳ {product.price.toFixed(2)}</strong>
                                {product.requiresPrescription && (
                                    <span className="availability-label unavailable-label">
                                        <span className="unavailable-dot"></span> PRESCRIPTION REQUIRED
                                    </span>
                                )}
                                <details className="booking-details">
                                    <summary>Request order</summary>
                                    <form className="booking-form" onSubmit={(e) => handleSubmit(e, product)}>
                                        <label>Your name<input name="patient_name" required /></label>
                                        <label>Email for status updates<input name="patient_email" type="email" required /></label>
                                        <label>Quantity<input name="quantity" type="number" min={1} max={20} defaultValue={1} required /></label>
                                        <label>
                                            Fulfillment option
                                            <select name="fulfillment_method">
                                                <option value="delivery">Delivery</option>
                                                <option value="pickup">Hospital pharmacy pickup</option>
                                            </select>
                                        </label>
                                        <label>
                                            Delivery address <span>(or pickup note)</span>
                                            <input name="delivery_address" placeholder="Address for delivery or pickup note" />
                                        </label>
                                        {product.requiresPrescription && (
                                            <label>
                                                Prescription reference
                                                <input name="prescription_reference" required />
                                                <span>Pharmacist review is required.</span>
                                            </label>
                                        )}
                                        <button className="request-button" type="submit">Send to pharmacy</button>
                                    </form>
                                </details>
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section className="network-band">
                <div><p className="eyebrow">PHARMACIST REVIEW</p><h2>Orders need<br />seller confirmation.</h2></div>
                <p>Medicative does not prescribe or substitute medicines. The responsible licensed hospital pharmacy reviews stock, prescriptions, price, and fulfilment before confirming.</p>
            </section>
        </PublicShell>
    );
}
