'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import { BED_UNITS, DISTRICTS } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

const BED_TYPES = ['general', 'cabin', 'icu', 'nicu', 'isolation'];

export default function BedsPage() {
    const router = useRouter();
    const [district, setDistrict] = useState('');
    const [bedType, setBedType] = useState('');
    const [createdRef, setCreatedRef] = useState<string | null>(null);

    const filteredBeds = useMemo(() => {
        return BED_UNITS.filter((bed) => {
            if (district && bed.district !== district) {
                return false;
            }
            if (bedType && bed.bedType !== bedType) {
                return false;
            }
            return true;
        });
    }, [bedType, district]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>, bed: (typeof BED_UNITS)[number]) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const reference = createUuid();
        saveWorkflowRecord('bed_request', {
            reference,
            hospitalName: bed.hospitalName,
            ward: bed.ward,
            bedType: bed.bedType,
            bedLabel: bed.bedLabel,
            admissionDate: String(formData.get('admission_date') || ''),
            patientEmail: String(formData.get('patient_email') || ''),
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
        <PublicShell active="beds">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow">PROVIDER-REPORTED CAPACITY</p>
                    <h1>Beds, <em>nearby.</em></h1>
                    <p className="intro-text">Review hospital-reported bed capacity. A request is not a reservation until the hospital confirms it.</p>
                </div>
            </section>

            {createdRef && (
                <div className="notice notice-success directory-alert" role="status">
                    <strong>Request sent to the hospital.</strong>
                    <span>Reference: <code>{createdRef}</code></span>
                    <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                        onClick={() => router.push('/beds/status/')}
                    >
                        Track bed status →
                    </button>
                </div>
            )}

            <section className="search-panel">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="select-field">
                        <span className="field-label">DISTRICT</span>
                        <select name="district" value={district} onChange={(e) => setDistrict(e.target.value)}>
                            <option value="">All districts</option>
                            {DISTRICTS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                    <label className="select-field">
                        <span className="field-label">BED TYPE</span>
                        <select name="bed_type" value={bedType} onChange={(e) => setBedType(e.target.value)}>
                            <option value="">All types</option>
                            {BED_TYPES.map((type) => (
                                <option key={type} value={type}>{type.toUpperCase()}</option>
                            ))}
                        </select>
                    </label>
                    <button className="search-button" type="submit">Filter</button>
                </form>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow">HOSPITAL CAPACITY</p>
                        <h2>Reported beds <span className="result-count">{filteredBeds.length}</span></h2>
                    </div>
                </div>

                {filteredBeds.length === 0 ? (
                    <div className="empty-state">
                        <h3>No matching bed records</h3>
                        <p>Contact a participating hospital directly to confirm capacity.</p>
                    </div>
                ) : (
                    filteredBeds.map((bed) => (
                        <article key={bed.id} className="bed-row">
                            <div className="bed-symbol">{bed.bedType.slice(0, 1).toUpperCase()}</div>
                            <div className="provider-main">
                                <div className="provider-topline">
                                    <p className="provider-specialty">{bed.ward} · {bed.bedType.toUpperCase()}</p>
                                </div>
                                <h3>{bed.hospitalName} · {bed.bedLabel}</h3>
                                <p className="hospital-line">
                                    {bed.district} · {bed.status === 'available' ? 'Provider reports available' : 'Provider reports occupied'}
                                </p>
                                <p className="freshness">Source: Hospital bed inventory · Updated {bed.updatedLabel}</p>
                            </div>
                            <div className="bed-aside">
                                <span className={`availability-label ${bed.isFresh ? '' : 'unavailable-label'}`}>
                                    <span className={bed.isFresh ? 'availability-dot' : 'unavailable-dot'}></span>
                                    {bed.isFresh ? 'RECENT UPDATE' : 'CALL TO CONFIRM'}
                                </span>
                                {bed.isFresh && bed.status === 'available' ? (
                                    <details className="booking-details">
                                        <summary>Request this bed</summary>
                                        <form className="booking-form" onSubmit={(e) => handleSubmit(e, bed)}>
                                            <label>Your name<input name="patient_name" required /></label>
                                            <label>Email for status updates<input name="patient_email" type="email" required /></label>
                                            <label>Requested admission date<input name="admission_date" type="date" min="2026-12-04" required /></label>
                                            <button className="request-button" type="submit">Send request</button>
                                        </form>
                                    </details>
                                ) : (
                                    <a className="contact-link" href={`tel:${bed.phone}`}>Call hospital ↗</a>
                                )}
                            </div>
                        </article>
                    ))
                )}
            </section>

            <section className="network-band">
                <div><p className="eyebrow">PROVIDER CONFIRMATION</p><h2>A listing is not<br />a reservation.</h2></div>
                <p>Bed capacity changes quickly. Call the hospital directly for urgent admission needs and wait for provider confirmation before travelling.</p>
            </section>
        </PublicShell>
    );
}
