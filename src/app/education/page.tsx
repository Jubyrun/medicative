'use client';

import React, { useMemo, useState } from 'react';
import PublicShell from '@/components/PublicShell';
import { EDUCATION_ARTICLES } from '@/data/networkData';

const CATEGORIES = [
    { value: 'preventive_care', label: 'Preventive Care' },
    { value: 'patient_safety', label: 'Patient Safety' },
    { value: 'maternal_child', label: 'Maternal Child' },
    { value: 'chronic_care', label: 'Chronic Care' },
    { value: 'diagnostics', label: 'Diagnostics' },
];

export default function EducationPage() {
    const [category, setCategory] = useState('');
    const [language, setLanguage] = useState('');

    const filteredArticles = useMemo(() => {
        return EDUCATION_ARTICLES.filter((article) => {
            if (category && article.category !== category) {
                return false;
            }
            if (language && article.language !== language) {
                return false;
            }
            return true;
        });
    }, [category, language]);

    return (
        <PublicShell active="education">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> PATIENT SAFETY &amp; EDUCATION</p>
                    <h1>Informed, <em>safer care.</em></h1>
                    <p className="intro-text">Practical safety guidance for using network services and general health articles reviewed by qualified clinicians.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Clinician reviewed<br /><strong>Educational use only</strong></span></div>
            </section>

            <section className="search-panel" aria-label="Filter health articles">
                <form className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <label className="select-field">
                        <span className="field-label">TOPIC</span>
                        <select name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="">All topics</option>
                            {CATEGORIES.map((item) => (
                                <option key={item.value} value={item.value}>{item.label}</option>
                            ))}
                        </select>
                    </label>
                    <label className="select-field">
                        <span className="field-label">LANGUAGE</span>
                        <select name="language" value={language} onChange={(e) => setLanguage(e.target.value)}>
                            <option value="">All languages</option>
                            <option value="en">English</option>
                            <option value="bn">Bangla (বাংলা)</option>
                        </select>
                    </label>
                    <div></div>
                    <button className="search-button" type="submit">Filter</button>
                </form>
            </section>

            <section className="results-section" aria-labelledby="safety-title">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">PATIENT SAFETY ESSENTIALS</p>
                        <h2 id="safety-title">Before you travel or take medication</h2>
                    </div>
                    <p className="result-caption">Important network safety checks</p>
                </div>
                <div className="education-grid">
                    <article className="info-card">
                        <p className="eyebrow">CONFIRMATION &amp; EMERGENCIES</p>
                        <h3>Wait for provider confirmation</h3>
                        <p>Appointment, bed, laboratory, pharmacy, and ambulance requests remain pending until confirmed by the responsible hospital. For life-threatening emergencies, call 999 or visit the nearest emergency unit immediately.</p>
                    </article>
                    <article className="info-card">
                        <p className="eyebrow">MEDICINE &amp; PRESCRIPTION SAFETY</p>
                        <h3>Verify pharmacist review</h3>
                        <p>Prescription medicines require a valid prescription reference and licensed pharmacist review. Never adjust doses or substitute medicines without speaking to your doctor or pharmacist.</p>
                    </article>
                </div>
            </section>

            <section className="results-section" aria-labelledby="articles-title">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow results-kicker">REVIEWED HEALTH TIPS</p>
                        <h2 id="articles-title">Health education <span className="result-count">{filteredArticles.length}</span></h2>
                    </div>
                    <p className="result-caption">Reviewed by healthcare professionals<br />Does not replace a consultation</p>
                </div>

                {filteredArticles.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-symbol" aria-hidden="true">+</span>
                        <h3>No published articles match those filters</h3>
                        <p>Clear filters to view all clinician-reviewed guides.</p>
                    </div>
                ) : (
                    filteredArticles.map((article) => (
                        <article key={article.id} className="staff-request" style={{ marginBottom: '16px' }}>
                            <div className="staff-request-head">
                                <div>
                                    <p className="eyebrow">{article.category.replace('_', ' ').toUpperCase()} · {article.language === 'bn' ? 'BANGLA' : 'ENGLISH'}</p>
                                    <h2>{article.title}</h2>
                                    <p>{article.hospitalName} · Reviewed by {article.reviewerName} ({article.reviewerCredentials}) on {article.reviewedDate}</p>
                                </div>
                                <span className="status-pill status-confirmed">Clinician reviewed</span>
                            </div>
                            <p className="provider-description" style={{ color: '#364941', fontSize: '12px' }}>{article.summary}</p>
                            <div className="article-body">{article.body}</div>
                        </article>
                    ))
                )}
            </section>
        </PublicShell>
    );
}
