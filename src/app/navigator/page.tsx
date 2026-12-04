'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import PublicShell from '@/components/PublicShell';
import TypingSearchInput from '@/components/TypingSearchInput';
import { AMBULANCES, BED_UNITS, BLOOD_INVENTORY, DOCTORS, LAB_TESTS, MEDICINES } from '@/data/networkData';

const NAVIGATOR_TYPING_PHRASES = [
    'রংপুরে হৃদরোগের ডাক্তার দরকার',
    'Need a child specialist in Rajshahi',
    'O+ blood in Khulna',
    'CBC lab test in Rangpur',
    'কুমিল্লায় অ্যাম্বুলেন্স দরকার',
];

const QUICK_CHIPS = [
    'রংপুরে হৃদরোগের ডাক্তার দরকার',
    'Need a child specialist in Rajshahi',
    'O+ blood in Khulna',
    'CBC lab test in Rangpur',
    'ICU bed in Rajshahi',
];

interface NavigatorMatch {
    source: string;
    title: string;
    subtitle: string;
    explanation: string;
    freshness: string;
    href: string;
    actionLabel: string;
}

function evaluateNavigatorQuery(rawQuery: string) {
    const q = rawQuery.trim().toLowerCase();
    const clinicalBlocked = /(diagnos|prescrib|dosage|which medicine|treat my|রোগ নির্ণয়|কি ওষুধ|কোন ওষুধ|মাত্রা)/.test(q);

    const service = /(blood|রক্ত|ব্লাড|o\+|o\-|b\+|a\+|ab\+)/.test(q)
        ? 'blood'
        : /(cbc|glucose|hba1c|lipid|x-ray|xray|thyroid|lab|test|পরীক্ষা|টেস্ট|ল্যাব)/.test(q)
            ? 'lab'
            : /(bed|icu|nicu|cabin|বেড|শয্যা)/.test(q)
                ? 'bed'
                : /(ambulance|অ্যাম্বুলেন্স|এম্বুলেন্স)/.test(q)
                    ? 'ambulance'
                    : /(paracetamol|metformin|amoxicillin|ors|medicine|pharmacy|ওষুধ|ফার্মেসি)/.test(q)
                        ? 'pharmacy'
                        : 'doctor';

    const district = /(rangpur|রংপুর)/.test(q)
        ? 'Rangpur'
        : /(rajshahi|রাজশাহী)/.test(q)
            ? 'Rajshahi'
            : /(khulna|খুলনা)/.test(q)
                ? 'Khulna'
                : /(cumilla|কুমিল্লা)/.test(q)
                    ? 'Cumilla'
                    : /(sylhet|সিলেট)/.test(q)
                        ? 'Sylhet'
                        : null;

    const specialtySlug = /(cardio|heart|হৃদরোগ|হার্ট)/.test(q)
        ? 'cardiology'
        : /(child|paed|ped|শিশু|বাচ্চা)/.test(q)
            ? 'paediatrics'
            : /(medicine|fever|diabet|মেডিসিন|জ্বর)/.test(q)
                ? 'medicine'
                : /(ortho|bone|joint|হাড়)/.test(q)
                    ? 'orthopedics'
                    : /(gyne|matern|প্রসূতি)/.test(q)
                        ? 'gynecology'
                        : /(neuro|brain|migraine|স্নায়ু)/.test(q)
                            ? 'neurology'
                            : null;

    const bloodGroup = /\bo\+\b/i.test(q)
        ? 'O+'
        : /\bo-\b/i.test(q)
            ? 'O-'
            : /\bb\+\b/i.test(q)
                ? 'B+'
                : /\ba\+\b/i.test(q)
                    ? 'A+'
                    : /\bab\+\b/i.test(q)
                        ? 'AB+'
                        : null;

    const preferredLanguage = /[\u0980-\u09FF]/.test(rawQuery) ? 'Bangla' : 'English';

    const clarifications: string[] = [];
    if (!district) {
        clarifications.push('Adding a district (Rangpur, Rajshahi, Khulna, Cumilla, or Sylhet) narrows down nearby providers.');
    }
    if (service === 'doctor' && !specialtySlug) {
        clarifications.push('Specify a department such as Cardiology, Paediatrics, Medicine, Orthopedics, Gynecology, or Neurology.');
    }

    const recommendations: NavigatorMatch[] = [];

    if (!clinicalBlocked) {
        if (service === 'doctor') {
            DOCTORS.filter((d) => (!district || d.district === district) && (!specialtySlug || d.specialtySlug === specialtySlug)).forEach((doc) => {
                recommendations.push({
                    source: 'Hospital doctor directory',
                    title: `${doc.name}, ${doc.credentials}`,
                    subtitle: `${doc.specialty} · ${doc.hospitalName} (${doc.district})`,
                    explanation: `Located in ${doc.district} · Matches ${doc.specialty} · Next slot ${doc.slots[0]?.startsAtLabel ?? 'by hospital confirmation'}`,
                    freshness: `Slot updated ${doc.slots[0]?.updatedLabel ?? 'recently'}`,
                    href: '/',
                    actionLabel: 'View & request in directory',
                });
            });
        } else if (service === 'blood') {
            BLOOD_INVENTORY.filter((b) => (!district || b.district === district) && (!bloodGroup || b.bloodGroup === bloodGroup)).forEach((b) => {
                recommendations.push({
                    source: 'Hospital blood bank inventory',
                    title: `${b.bloodGroup} · ${b.unitsAvailable} reported units`,
                    subtitle: `${b.hospitalName} (${b.district})`,
                    explanation: `${b.address} · Call the hospital directly to confirm units before travelling.`,
                    freshness: `Updated ${b.updatedLabel}`,
                    href: '/blood/',
                    actionLabel: 'View blood directory',
                });
            });
        } else if (service === 'lab') {
            LAB_TESTS.filter((t) => !district || t.district === district).forEach((t) => {
                recommendations.push({
                    source: 'Hospital laboratory catalog',
                    title: t.name,
                    subtitle: `${t.laboratoryName} · ${t.hospitalName} (${t.district})`,
                    explanation: `Listed price ৳ ${t.price?.toFixed(2) ?? 'On request'} · Turnaround: ${t.turnaround}`,
                    freshness: `Updated ${t.updatedLabel}`,
                    href: '/laboratories/',
                    actionLabel: 'Request lab test',
                });
            });
        } else if (service === 'bed') {
            BED_UNITS.filter((bed) => !district || bed.district === district).forEach((bed) => {
                recommendations.push({
                    source: 'Hospital capacity directory',
                    title: `${bed.ward} · ${bed.bedLabel} (${bed.bedType.toUpperCase()})`,
                    subtitle: `${bed.hospitalName} (${bed.district})`,
                    explanation: `Hospital confirmation is required before admission (${bed.status}).`,
                    freshness: `Updated ${bed.updatedLabel}`,
                    href: '/beds/',
                    actionLabel: 'View & request bed',
                });
            });
        } else if (service === 'ambulance') {
            AMBULANCES.filter((a) => !district || a.district === district).forEach((a) => {
                recommendations.push({
                    source: 'Ambulance provider listing',
                    title: `${a.label} (${a.capabilities})`,
                    subtitle: `${a.hospitalName} (${a.district}) · ${a.phone}`,
                    explanation: 'Provider-reported listing. Sending a request does not indicate active vehicle dispatch.',
                    freshness: `Updated ${a.updatedLabel}`,
                    href: '/ambulances/',
                    actionLabel: 'View ambulance providers',
                });
            });
        } else if (service === 'pharmacy') {
            MEDICINES.filter((m) => !district || m.district === district).forEach((m) => {
                recommendations.push({
                    source: 'Licensed hospital pharmacy',
                    title: `${m.name} (${m.strength})`,
                    subtitle: `${m.sellerName} · ${m.hospitalName} (${m.district})`,
                    explanation: `৳ ${m.price.toFixed(2)} · ${m.stock} listed units · ${m.requiresPrescription ? 'Prescription review required' : 'Over-the-counter'}`,
                    freshness: `Updated ${m.updatedLabel}`,
                    href: '/pharmacy/',
                    actionLabel: 'View in pharmacy',
                });
            });
        }
    }

    return {
        clinicalBlocked,
        service,
        district,
        specialtySlug,
        bloodGroup,
        preferredLanguage,
        clarifications,
        recommendations,
    };
}

export default function NavigatorPage() {
    const [queryText, setQueryText] = useState('');
    const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

    const evaluation = useMemo(() => {
        if (!submittedQuery) {
            return null;
        }
        return evaluateNavigatorQuery(submittedQuery);
    }, [submittedQuery]);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (queryText.trim()) {
            setSubmittedQuery(queryText.trim());
        }
    };

    const runQuickQuery = (chipText: string) => {
        setQueryText(chipText);
        setSubmittedQuery(chipText);
    };

    return (
        <PublicShell active="navigator">
            <section className="intro" aria-labelledby="page-title">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> BANGLA &amp; ENGLISH CARE NAVIGATOR</p>
                    <h1 id="page-title">Ask in <em>your words.</em></h1>
                    <p className="intro-text">Describe the doctor, lab test, blood group, bed, medicine, or ambulance you need in Bangla or English. Results come strictly from verified hospital network records.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Database-grounded<br /><strong>Does not diagnose or prescribe</strong></span></div>
            </section>

            <section className="navigator-box" aria-label="AI care request">
                <form className="navigator-form" onSubmit={handleSubmit}>
                    <label className="field-label" htmlFor="navigator-query">DESCRIBE WHAT YOU ARE LOOKING FOR (BANGLA OR ENGLISH)</label>
                    <TypingSearchInput
                        as="textarea"
                        id="navigator-query"
                        name="query"
                        rows={3}
                        maxLength={500}
                        required
                        value={queryText}
                        onChange={setQueryText}
                        phrases={NAVIGATOR_TYPING_PHRASES}
                        defaultPlaceholder="e.g. রংপুরে হৃদরোগের ডাক্তার দরকার / Need a child specialist in Rajshahi / O+ blood in Khulna"
                    />
                    <div className="staff-actions">
                        <button className="request-button" type="submit">Find matching services</button>
                        <Link className="secondary-button" href="/">Browse full directory</Link>
                    </div>
                </form>

                <div className="navigator-examples" aria-label="Quick care queries">
                    {QUICK_CHIPS.map((chip) => (
                        <button key={chip} className="example-chip" type="button" onClick={() => runQuickQuery(chip)}>
                            {chip}
                        </button>
                    ))}
                </div>
            </section>

            {evaluation && (
                <section className="results-section" aria-labelledby="navigator-results-title">
                    <div className="results-heading">
                        <div>
                            <p className="eyebrow results-kicker">MATCHING SUMMARY · VERIFIED NETWORK ENGINE</p>
                            <h2 id="navigator-results-title">
                                Grounded network matches <span className="result-count">{evaluation.recommendations.length}</span>
                            </h2>
                        </div>
                        <p className="result-caption">Providers confirm availability<br />No invented schedules or clinical advice</p>
                    </div>

                    {evaluation.clinicalBlocked && (
                        <div className="notice notice-error" role="alert">
                            <strong>Safety boundary:</strong>
                            <span>Medicative AI Navigator only helps you discover verified hospitals, doctors, labs, and services. It cannot diagnose symptoms, recommend dosages, or prescribe medicines. Please consult a qualified physician.</span>
                        </div>
                    )}

                    <div className="info-card" style={{ marginBottom: '18px' }}>
                        <p className="eyebrow">UNDERSTOOD CRITERIA</p>
                        <div className="criteria-list">
                            <span className="criteria-pill">Service: {evaluation.service.toUpperCase()}</span>
                            {evaluation.specialtySlug && <span className="criteria-pill">Specialty: {evaluation.specialtySlug}</span>}
                            {evaluation.district && <span className="criteria-pill">District: {evaluation.district}</span>}
                            {evaluation.bloodGroup && <span className="criteria-pill">Blood group: {evaluation.bloodGroup}</span>}
                            <span className="criteria-pill">Language: {evaluation.preferredLanguage}</span>
                        </div>
                    </div>

                    {evaluation.clarifications.length > 0 && !evaluation.clinicalBlocked && (
                        <div className="notice" role="status">
                            <strong>Helpful follow-up details to narrow your search:</strong>
                            {evaluation.clarifications.map((qText) => (
                                <span key={qText}>• {qText}</span>
                            ))}
                        </div>
                    )}

                    {!evaluation.clinicalBlocked && (
                        evaluation.recommendations.length === 0 ? (
                            <div className="empty-state">
                                <span className="empty-symbol" aria-hidden="true">+</span>
                                <h3>No verified network records matched those exact filters</h3>
                                <p>Try widening the district or browsing the full hospital directory.</p>
                                <Link className="text-link" href="/">Open full directory →</Link>
                            </div>
                        ) : (
                            <div className="provider-list">
                                {evaluation.recommendations.map((match, idx) => (
                                    <article key={`${match.title}-${idx}`} className="provider-row">
                                        <div className="hospital-seal" aria-hidden="true">+</div>
                                        <div className="provider-main">
                                            <div className="provider-topline">
                                                <p className="provider-specialty">{match.source}</p>
                                                <span className="mode-tag">PROVIDER LISTED</span>
                                            </div>
                                            <h3>{match.title}</h3>
                                            <p className="hospital-line">{match.subtitle}</p>
                                            <p className="provider-description">{match.explanation}</p>
                                        </div>
                                        <div className="provider-aside">
                                            <p className="availability-label"><span className="availability-dot"></span> VERIFIED RECORD</p>
                                            <p className="freshness">{match.freshness}</p>
                                            <Link className="contact-link" href={match.href}>{match.actionLabel} <span aria-hidden="true">→</span></Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )
                    )}
                </section>
            )}

            <section className="network-band">
                <div className="network-symbol" aria-hidden="true"><span></span><span></span><span></span></div>
                <div><p className="eyebrow">RESPONSIBLE AI</p><h2>Discovery assistance.<br />Not medical advice.</h2></div>
                <p>The navigator normalizes Bangla and English requests against actual hospital records and shows update times. Every appointment, bed, lab, pharmacy, or ambulance request still requires confirmation from the provider.</p>
            </section>
        </PublicShell>
    );
}
