'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PublicShell from '@/components/PublicShell';
import { HOSPITALS, PUBLISHED_REVIEWS } from '@/data/networkData';
import { createUuid, saveWorkflowRecord } from '@/lib/workflowState';

export default function FeedbackPage() {
    const router = useRouter();
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [feedbackRef, setFeedbackRef] = useState<string | null>(null);
    const [reviews] = useState(PUBLISHED_REVIEWS);

    const handlePrivateSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const hospitalId = String(formData.get('hospital_id') || '');
        const hospitalName = HOSPITALS.find((h) => String(h.id) === hospitalId)?.name || 'Medicative network';
        const reference = createUuid();
        saveWorkflowRecord('feedback', {
            reference,
            type: String(formData.get('type') || 'complaint'),
            hospitalName,
            message: String(formData.get('message') || ''),
            status: 'open',
        });
        setFeedbackRef(reference);
        setStatusMessage(`Private feedback recorded with reference ${reference}.`);
        form.reset();
    };

    const handleReviewSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFeedbackRef(null);
        setStatusMessage('Thank you! Your review has been queued for hospital moderation before publication.');
        event.currentTarget.reset();
    };

    const handleLookupSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const ref = String(formData.get('reference') || '').trim();
        if (ref) {
            router.push('/feedback/status/');
        }
    };

    return (
        <PublicShell active="feedback">
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow">PATIENT VOICE</p>
                    <h1>Tell us, <em>honestly.</em></h1>
                    <p className="intro-text">Send a complaint, suggestion, or safety concern to a participating hospital, or leave a review for moderation.</p>
                </div>
            </section>

            {statusMessage && (
                <div className="notice notice-success directory-alert" role="status">
                    <span>{statusMessage}</span>
                    {feedbackRef && (
                        <Link className="text-link" href="/feedback/status/">Track message status →</Link>
                    )}
                </div>
            )}

            <div className="feedback-layout">
                <section className="feedback-panel">
                    <p className="eyebrow">PRIVATE CHANNEL</p>
                    <h2>Feedback and safety</h2>
                    <form className="feedback-form" onSubmit={handlePrivateSubmit}>
                        <label>
                            Hospital
                            <select name="hospital_id">
                                <option value="">Network-wide</option>
                                {HOSPITALS.map((hospital) => (
                                    <option key={hospital.id} value={hospital.id}>
                                        {hospital.name} · {hospital.district}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Type
                            <select name="type" required>
                                <option value="complaint">Complaint</option>
                                <option value="suggestion">Suggestion</option>
                                <option value="safety">Safety concern</option>
                            </select>
                        </label>
                        <label>Name <span>(optional)</span><input name="patient_name" maxLength={255} /></label>
                        <label>Email for status lookup <span>(optional)</span><input name="patient_email" type="email" maxLength={255} /></label>
                        <label>Message<textarea name="message" rows={5} maxLength={4000} required></textarea></label>
                        <button className="request-button" type="submit">Submit privately</button>
                    </form>
                </section>

                <section className="feedback-panel">
                    <p className="eyebrow">PUBLIC REVIEWS</p>
                    <h2>Hospital reviews</h2>
                    <form className="feedback-form review-form" onSubmit={handleReviewSubmit}>
                        <label>
                            Hospital
                            <select name="hospital_id" required>
                                <option value="">Choose hospital</option>
                                {HOSPITALS.map((hospital) => (
                                    <option key={hospital.id} value={hospital.id}>
                                        {hospital.name} · {hospital.district}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Rating
                            <select name="rating" required>
                                <option value="">Choose rating</option>
                                {[5, 4, 3, 2, 1].map((rating) => (
                                    <option key={rating} value={rating}>{rating} / 5</option>
                                ))}
                            </select>
                        </label>
                        <label>Comment<textarea name="comment" rows={3} maxLength={2000}></textarea></label>
                        <label className="consent-check">
                            <input type="checkbox" name="is_anonymous" value="1" defaultChecked />
                            <span>Post anonymously</span>
                        </label>
                        <button className="request-button" type="submit">Submit for moderation</button>
                    </form>
                </section>
            </div>

            <section className="results-section">
                <div className="lookup-panel">
                    <div className="lookup-icon" aria-hidden="true">↗</div>
                    <div>
                        <h2>Check existing complaint or safety report</h2>
                        <p>
                            Enter your private reference and email address. Read{' '}
                            <Link className="text-link" href="/education/">patient safety guidance →</Link>
                        </p>
                        <form className="lookup-form" onSubmit={handleLookupSubmit}>
                            <label>Reference ID<input name="reference" required placeholder="UUID reference" /></label>
                            <label>Email address<input name="patient_email" type="email" required /></label>
                            <button className="request-button" type="submit">Track feedback status</button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="results-section">
                <div className="results-heading">
                    <div>
                        <p className="eyebrow">MODERATED REVIEWS</p>
                        <h2>Published feedback <span className="result-count">{reviews.length}</span></h2>
                    </div>
                </div>
                {reviews.map((review) => (
                    <article key={review.id} className="review-row">
                        <div className="review-rating">{review.rating}<small>/5</small></div>
                        <div>
                            <h3>{review.hospitalName}</h3>
                            <p>{review.comment}</p>
                            <small>{review.author} · {review.createdDate}</small>
                        </div>
                    </article>
                ))}
            </section>
        </PublicShell>
    );
}
