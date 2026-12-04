'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import { AMBULANCES, DISTRICTS } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

export default function AmbulancesPage() {
    const router = useRouter();
    const [q, setQ] = useState('');
    const [district, setDistrict] = useState('');
    const [createdRef, setCreatedRef] = useState<string | null>(null);

    const filteredAmbulances = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return AMBULANCES.filter((item) => {
            if (district && item.district !== district) {
                return false;
            }
            if (needle) {
                const hay = `${item.label} ${item.hospitalName} ${item.district} ${item.capabilities}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }, [district, q]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>, ambulance: (typeof AMBULANCES)[number]) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const reference = createUuid();
        saveWorkflowRecord('ambulance_request', {
            reference,
            ambulanceLabel: ambulance.label,
            hospitalName: ambulance.hospitalName,
            district: ambulance.district,
            pickupLocation: String(formData.get('pickup_location') || ''),
            destination: String(formData.get('destination') || 'Not provided'),
            patientPhone: String(formData.get('patient_phone') || ''),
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
        <PublicShell active="ambulances">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> AMBULANCE PROVIDERS</p>
                    <h1>Help, <em>nearby.</em></h1>
                    <p className="intro-text">Find hospital-linked ambulance providers by district. For urgent situations, contact local emergency services and the provider directly.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Provider listing<br /><strong>Not dispatch tracking</strong></span></div>
            </section>

            {createdRef && (
                <div className="notice notice-success directory-alert" role="status">
                    <strong>Request sent to the provider.</strong>
                    <span>Reference: <code>{createdRef}</code></span>
                    <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                        onClick={() => router.push('/ambulances/status/')}
                    >
                        Track request status →
                    </button>
                </div>
            )}

            <section className="search-panel">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="search-field">
                        <span className="field-label">SEARCH AREA OR PROVIDER</span>
                        <span className="input-wrap">
                            <span className="search-icon" aria-hidden="true"></span>
                            <input type="search" name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="District or provider" />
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
                    <button className="search-button" type="submit">
                        <span className="button-search-icon" aria-hidden="true"></span>
                        <span>Search</span>
                    </button>
                </form>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">PARTICIPATING PROVIDERS</p>
                        <h2>Ambulance listings <span className="result-count">{filteredAmbulances.length}</span></h2>
                    </div>
                    <p className="result-caption">Provider updates can change at any time<br />Request is not a dispatch confirmation</p>
                </div>

                {filteredAmbulances.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No matching provider listings</h3>
                        <p>Try a different search or contact a local hospital directly.</p>
                    </div>
                ) : (
                    filteredAmbulances.map((ambulance) => (
                        <article key={ambulance.id} className="ambulance-row">
                            <div className="ambulance-symbol" aria-hidden="true">+</div>
                            <div className="ambulance-provider">
                                <div className="provider-topline">
                                    <p className="provider-specialty">{ambulance.district} district</p>
                                    <span className="mode-tag">{ambulance.capabilities}</span>
                                </div>
                                <h3>{ambulance.label}</h3>
                                <p className="hospital-line">
                                    <span className="pin-icon" aria-hidden="true"></span>
                                    {ambulance.hospitalName} <span className="hospital-divider">/</span> {ambulance.district}
                                </p>
                                <p className="freshness">Source: {ambulance.hospitalName}<br />Updated {ambulance.updatedLabel}</p>
                            </div>
                            <div className="ambulance-aside">
                                <span className={`availability-label ${ambulance.isRecent ? '' : 'unavailable-label'}`}>
                                    <span className={ambulance.isRecent ? 'availability-dot' : 'unavailable-dot'}></span>
                                    {ambulance.isRecent ? 'RECENT PROVIDER UPDATE' : 'CALL TO CONFIRM'}
                                </span>
                                <a className="contact-link" href={`tel:${ambulance.phone}`}>Call provider <span aria-hidden="true">↗</span></a>
                                {ambulance.isRecent ? (
                                    <details className="booking-details">
                                        <summary>Request provider contact</summary>
                                        <form className="booking-form" onSubmit={(e) => handleSubmit(e, ambulance)}>
                                            <label>Your name<input name="patient_name" maxLength={255} required /></label>
                                            <label>Phone number<input name="patient_phone" type="tel" maxLength={40} required /></label>
                                            <label>Pickup location<input name="pickup_location" maxLength={255} required /></label>
                                            <label>Destination <span>(optional)</span><input name="destination" maxLength={255} /></label>
                                            <button className="request-button" type="submit">Send request to provider</button>
                                        </form>
                                    </details>
                                ) : (
                                    <p className="freshness">Online requests are unavailable because this listing is not recently verified.</p>
                                )}
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section className="network-band">
                <div className="network-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
                <div><p className="eyebrow">PROVIDER CONFIRMATION</p><h2>A request is not<br />a dispatch.</h2></div>
                <p>Medicative does not track or dispatch vehicles. A provider must confirm a request, and the patient should call the provider directly for urgent help.</p>
            </section>
        </PublicShell>
    );
}
