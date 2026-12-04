'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import TypingSearchInput from '@/components/TypingSearchInput';
import { DISTRICTS, DOCTORS, HOSPITALS } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

const SEARCH_CARE_PHRASES = [
    'Dr. Nusrat Jahan',
    'Cardiology in Rangpur',
    'Paediatrics in Rajshahi',
    'Northfield Community Hospital',
    'Video consult in Khulna',
];

const SPECIALTIES = [
    { slug: 'cardiology', name: 'Cardiology' },
    { slug: 'paediatrics', name: 'Paediatrics' },
    { slug: 'medicine', name: 'Internal Medicine' },
    { slug: 'orthopedics', name: 'Orthopedics' },
    { slug: 'gynecology', name: 'Gynecology' },
    { slug: 'neurology', name: 'Neurology' },
];

export default function DirectoryPage() {
    const router = useRouter();
    const [q, setQ] = useState('');
    const [district, setDistrict] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [language, setLanguage] = useState('');
    const [mode, setMode] = useState('');
    const [noticeRef, setNoticeRef] = useState<string | null>(null);

    const filteredHospitals = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return HOSPITALS.filter((hospital) => {
            if (district && hospital.district !== district) {
                return false;
            }
            if (mode === 'video' && !hospital.offersVideo) {
                return false;
            }
            if (mode === 'home_visit' && !hospital.offersHomeVisits) {
                return false;
            }
            if (specialty) {
                const target = SPECIALTIES.find((s) => s.slug === specialty)?.name.toLowerCase() ?? specialty;
                const hasDept = hospital.departments.some((d) => d.toLowerCase().includes(target.split(' ')[0]));
                const hasDoctor = DOCTORS.some((doc) => doc.hospitalId === hospital.id && doc.specialtySlug === specialty);
                if (!hasDept && !hasDoctor) {
                    return false;
                }
            }
            if (needle) {
                const hay = `${hospital.name} ${hospital.district} ${hospital.address} ${hospital.departments.join(' ')}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }, [district, mode, q, specialty]);

    const filteredDoctors = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return DOCTORS.filter((doctor) => {
            if (district && doctor.district !== district) {
                return false;
            }
            if (specialty && doctor.specialtySlug !== specialty) {
                return false;
            }
            if (language && !doctor.languages.includes(language as 'bn' | 'en')) {
                return false;
            }
            if (mode === 'video' && !doctor.offersVideo) {
                return false;
            }
            if (mode === 'home_visit' && !doctor.offersHomeVisits) {
                return false;
            }
            if (mode === 'in_person' && !doctor.slots.some((s) => s.mode === 'in_person')) {
                return false;
            }
            if (needle) {
                const hay = `${doctor.name} ${doctor.credentials} ${doctor.specialty} ${doctor.hospitalName} ${doctor.district} ${doctor.bio}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }, [district, language, mode, q, specialty]);

    const clearFilters = () => {
        setQ('');
        setDistrict('');
        setSpecialty('');
        setLanguage('');
        setMode('');
    };

    const handleAppointmentSubmit = (
        event: React.FormEvent<HTMLFormElement>,
        doctor: (typeof DOCTORS)[number],
        slot: (typeof DOCTORS)[number]['slots'][number]
    ) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const reference = createUuid();
        saveWorkflowRecord('appointment', {
            reference,
            doctorName: doctor.name,
            hospitalName: doctor.hospitalName,
            district: doctor.district,
            specialty: doctor.specialty,
            mode: slot.mode,
            requestedTime: slot.startsAtLabel,
            patientName: String(formData.get('patient_name') || ''),
            patientEmail: String(formData.get('patient_email') || ''),
            visitAddress: String(formData.get('visit_address') || ''),
            status: 'requested',
        });
        setNoticeRef(reference);
        form.reset();
        const details = form.closest('details');
        if (details) {
            details.open = false;
        }
    };

    return (
        <PublicShell active="directory">
            <section className="intro" aria-labelledby="page-title">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> BANGLADESH CARE NETWORK</p>
                    <h1 id="page-title">Care, <em>closer.</em></h1>
                    <p className="intro-text">Find a participating hospital or specialist that fits your needs. Every listing comes from the provider network.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Network directory<br /><strong>Provider-listed information</strong></span></div>
            </section>

            {noticeRef && (
                <div className="notice notice-success directory-alert" role="status">
                    <strong>Appointment request sent to the hospital.</strong>
                    <span>Reference: <code>{noticeRef}</code></span>
                    <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }}
                        onClick={() => router.push('/appointments/status/')}
                    >
                        Track request status →
                    </button>
                </div>
            )}

            <section className="search-panel" aria-label="Search providers">
                <form className="search-form search-form-wide" onSubmit={(e) => e.preventDefault()}>
                    <label className="search-field">
                        <span className="field-label">SEARCH CARE</span>
                        <span className="input-wrap">
                            <span className="search-icon" aria-hidden="true"></span>
                            <TypingSearchInput
                                name="q"
                                value={q}
                                onChange={setQ}
                                phrases={SEARCH_CARE_PHRASES}
                                defaultPlaceholder="Doctor, hospital or specialty"
                            />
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
                    <label className="select-field">
                        <span className="field-label">SPECIALTY</span>
                        <select name="specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                            <option value="">All specialties</option>
                            {SPECIALTIES.map((item) => (
                                <option key={item.slug} value={item.slug}>{item.name}</option>
                            ))}
                        </select>
                    </label>
                    <label className="select-field">
                        <span className="field-label">LANGUAGE</span>
                        <select name="language" value={language} onChange={(e) => setLanguage(e.target.value)}>
                            <option value="">Any language</option>
                            <option value="bn">Bangla</option>
                            <option value="en">English</option>
                        </select>
                    </label>
                    <label className="select-field">
                        <span className="field-label">VISIT MODE</span>
                        <select name="mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                            <option value="">All modes</option>
                            <option value="in_person">In-person</option>
                            <option value="video">Video consult</option>
                            <option value="home_visit">Home visit</option>
                        </select>
                    </label>
                    <button className="search-button" type="submit">
                        <span className="button-search-icon" aria-hidden="true"></span>
                        <span>Search</span>
                    </button>
                </form>
            </section>

            <section className="results-section" aria-labelledby="results-title">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">THE NETWORK</p>
                        <h2 id="results-title">Hospitals <span className="result-count">{filteredHospitals.length}</span></h2>
                    </div>
                    <p className="result-caption">Browse verified provider listings<br />Availability is confirmed by each hospital</p>
                </div>

                {filteredHospitals.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No matching hospitals yet</h3>
                        <p>Try a different search or clear a filter to explore the network.</p>
                        <button type="button" className="text-link" style={{ background: 'none', border: 0, cursor: 'pointer' }} onClick={clearFilters}>
                            Clear search <span aria-hidden="true">→</span>
                        </button>
                    </div>
                ) : (
                    <div className="provider-list">
                        {filteredHospitals.map((hospital) => (
                            <article key={hospital.id} className="provider-row hospital-row">
                                <div className="hospital-seal" aria-hidden="true">+</div>
                                <div className="provider-main">
                                    <div className="provider-topline">
                                        <p className="provider-specialty">{hospital.district} district</p>
                                        {hospital.offersVideo && <span className="mode-tag">VIDEO</span>}
                                        {hospital.offersHomeVisits && <span className="mode-tag">HOME VISIT</span>}
                                    </div>
                                    <h3>{hospital.name}</h3>
                                    <p className="hospital-line">
                                        <span className="pin-icon" aria-hidden="true"></span>
                                        {hospital.address} <span className="hospital-divider">/</span> {hospital.doctorsCount} listed specialists
                                    </p>
                                    <p className="provider-description">
                                        Hours: {hospital.operatingHours} · Departments: {hospital.departments.join(', ')}
                                    </p>
                                </div>
                                <div className="provider-aside">
                                    <p className="availability-label"><span className="availability-dot"></span> PARTICIPATING HOSPITAL</p>
                                    <p className="availability-time">Services listed by provider</p>
                                    <p className="freshness">Hospital information is provider-supplied.<br />Confirm services directly with the hospital.</p>
                                    <a className="contact-link" href={`tel:${hospital.phone}`}>Contact hospital <span aria-hidden="true">↗</span></a>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <section className="results-section specialist-section" aria-labelledby="specialists-title">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">DOCTOR DIRECTORY</p>
                        <h2 id="specialists-title">Specialists <span className="result-count">{filteredDoctors.length}</span></h2>
                    </div>
                    <p className="result-caption">Published provider schedules<br />Confirm appointment requests with the hospital</p>
                </div>

                {filteredDoctors.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No matching specialists yet</h3>
                        <p>Try a different search or clear a filter to explore the network.</p>
                    </div>
                ) : (
                    <div className="provider-list">
                        {filteredDoctors.map((doctor) => {
                            const avatarClass = doctor.initialVariant === 'coral'
                                ? 'provider-initial initial-coral'
                                : doctor.initialVariant === 'blue'
                                    ? 'provider-initial initial-blue'
                                    : 'provider-initial';

                            return (
                                <article key={doctor.id} className="provider-row">
                                    <div className={avatarClass} aria-hidden="true">{doctor.initial}</div>
                                    <div className="provider-main">
                                        <div className="provider-topline">
                                            <p className="provider-specialty">{doctor.specialty}</p>
                                            {doctor.offersVideo && <span className="mode-tag">VIDEO</span>}
                                            {doctor.offersHomeVisits && <span className="mode-tag">HOME VISIT</span>}
                                        </div>
                                        <h3>{doctor.name}, <span>{doctor.credentials}</span></h3>
                                        <p className="hospital-line">
                                            <span className="pin-icon" aria-hidden="true"></span>
                                            {doctor.hospitalName} <span className="hospital-divider">/</span> {doctor.district}{' '}
                                            <span className="hospital-divider">/</span> {doctor.languages.map((l) => l.toUpperCase()).join(', ')}
                                        </p>
                                        <p className="provider-description">{doctor.bio}</p>
                                    </div>
                                    <div className="provider-aside">
                                        {doctor.slots.length > 0 ? (
                                            <>
                                                <p className="availability-label"><span className="availability-dot"></span> PUBLISHED SCHEDULE</p>
                                                {doctor.slots.map((slot) => (
                                                    <div key={slot.id} className="slot-option">
                                                        <p className="availability-time">
                                                            {slot.startsAtLabel}{' '}
                                                            <span className="mode-tag">{slot.mode.replace('_', ' ').toUpperCase()}</span>
                                                        </p>
                                                        <p className="freshness">Source: Hospital schedule<br />Updated {slot.updatedLabel}</p>
                                                        <details className="booking-details">
                                                            <summary>Request this time</summary>
                                                            <form className="booking-form" onSubmit={(e) => handleAppointmentSubmit(e, doctor, slot)}>
                                                                <label>Your name<input name="patient_name" maxLength={255} required /></label>
                                                                <label>Email for status updates<input type="email" name="patient_email" maxLength={255} required /></label>
                                                                {slot.mode === 'home_visit' && (
                                                                    <label>Home visit address<input name="visit_address" maxLength={500} required /></label>
                                                                )}
                                                                <label>
                                                                    Note for the hospital <span>(optional, no urgent or detailed medical information)</span>
                                                                    <textarea name="patient_note" maxLength={2000} rows={2}></textarea>
                                                                </label>
                                                                <button className="request-button" type="submit">Send appointment request</button>
                                                            </form>
                                                        </details>
                                                    </div>
                                                ))}
                                            </>
                                        ) : (
                                            <>
                                                <p className="availability-label unavailable-label"><span className="unavailable-dot"></span> SCHEDULE NOT PUBLISHED</p>
                                                <p className="freshness">Contact the hospital to confirm availability.</p>
                                            </>
                                        )}
                                        <a className="contact-link" href={`tel:${doctor.hospitalPhone}`}>Contact hospital <span aria-hidden="true">↗</span></a>
                                        <Link className="contact-link" href="/appointments/status/">Check request status →</Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            <section className="network-band" id="network">
                <div className="network-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
                <div><p className="eyebrow">A CONNECTED NETWORK</p><h2>Independent hospitals.<br />Better connected.</h2></div>
                <p>Medicative helps participating hospitals make their services easier to discover and coordinate, while each provider remains responsible for confirming its information and care.</p>
            </section>
        </PublicShell>
    );
}
