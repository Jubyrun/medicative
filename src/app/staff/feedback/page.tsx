'use client';

import React, { useState } from 'react';
import StaffShell from '@/components/StaffShell';

interface FeedbackItem {
    id: number;
    reference: string;
    type: string;
    author: string;
    dateLabel: string;
    status: string;
    message: string;
}

interface ReviewModerationItem {
    id: number;
    author: string;
    rating: number;
    dateLabel: string;
    comment: string;
    status: 'pending' | 'approved' | 'rejected';
}

const INITIAL_FEEDBACK: FeedbackItem[] = [
    {
        id: 1,
        reference: 'a35e9c11-4092',
        type: 'Suggestion',
        author: 'Anonymous',
        dateLabel: '1 Dec 2026 · 10:30 AM',
        status: 'open',
        message: 'Adding larger Bangla directional signage near diagnostics reception would help elderly patients.',
    },
    {
        id: 2,
        reference: 'b19a4412-8c01',
        type: 'Service timing',
        author: 'Nusrat Sultana',
        dateLabel: '29 Nov 2026 · 3:15 PM',
        status: 'in_review',
        message: 'Morning blood collection counter opened at 8:20 AM instead of 8:00 AM on Tuesday.',
    },
];

const INITIAL_REVIEWS: ReviewModerationItem[] = [
    {
        id: 1,
        author: 'Shamim Ahmed',
        rating: 5,
        dateLabel: '1 Dec 2026',
        comment: 'Helpful reception desk, punctual ECG screening, and clear bilingual discharge instructions.',
        status: 'pending',
    },
    {
        id: 2,
        author: 'Anonymous review',
        rating: 4,
        dateLabel: '30 Nov 2026',
        comment: 'Clean waiting room and SMS alert when reports were ready.',
        status: 'pending',
    },
];

export default function StaffFeedbackPage() {
    const [feedbackItems, setFeedbackItems] = useState(INITIAL_FEEDBACK);
    const [reviews, setReviews] = useState(INITIAL_REVIEWS);
    const [notice, setNotice] = useState<string | null>(null);

    return (
        <StaffShell active="feedback">
            <section className="staff-page-heading">
                <div>
                    <p className="eyebrow">HOSPITAL WORKSPACE</p>
                    <h1>Patient <em>feedback.</em></h1>
                    <p>Review reports for your hospital and moderate submitted reviews.</p>
                </div>
            </section>

            {notice && <div className="notice notice-success" role="status">{notice}</div>}

            <section className="results-section">
                <div className="section-heading"><h2>Feedback and safety reports</h2></div>
                {feedbackItems.map((item) => (
                    <article key={item.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <p className="eyebrow">{item.reference} · {item.type}</p>
                                <h2>{item.author}</h2>
                                <p>{item.dateLabel}</p>
                            </div>
                            <span className="status-pill">{item.status.replace('_', ' ').toUpperCase()}</span>
                        </div>
                        <p>{item.message}</p>
                        <form
                            className="staff-actions"
                            onSubmit={(e) => {
                                e.preventDefault();
                                const fd = new FormData(e.currentTarget);
                                const nextStatus = String(fd.get('status') || 'in_review');
                                setFeedbackItems((prev) => prev.map((f) => (f.id === item.id ? { ...f, status: nextStatus } : f)));
                                setNotice(`Feedback ${item.reference} updated to ${nextStatus.replace('_', ' ')}.`);
                            }}
                        >
                            <select name="status" defaultValue={item.status}>
                                <option value="in_review">In review</option>
                                <option value="resolved">Resolved</option>
                                <option value="closed">Closed</option>
                            </select>
                            <input name="note" placeholder="Optional update" />
                            <button className="request-button" type="submit">Update status</button>
                        </form>
                    </article>
                ))}
            </section>

            <section className="results-section">
                <div className="section-heading"><h2>Reviews for moderation</h2></div>
                {reviews.map((review) => (
                    <article key={review.id} className="staff-request" style={{ marginBottom: '12px' }}>
                        <div className="staff-request-head">
                            <div>
                                <h2>{review.author}</h2>
                                <p>Rating {review.rating} / 5 · {review.dateLabel}</p>
                            </div>
                            <span className={`status-pill status-${review.status === 'approved' ? 'confirmed' : review.status === 'rejected' ? 'declined' : 'requested'}`}>
                                {review.status.toUpperCase()}
                            </span>
                        </div>
                        <p>{review.comment}</p>
                        {review.status === 'pending' && (
                            <div className="staff-actions">
                                <button
                                    className="request-button"
                                    type="button"
                                    onClick={() => {
                                        setReviews((prev) => prev.map((r) => (r.id === review.id ? { ...r, status: 'approved' } : r)));
                                        setNotice('Review approved for public listing.');
                                    }}
                                >
                                    Approve
                                </button>
                                <button
                                    className="secondary-button"
                                    type="button"
                                    onClick={() => {
                                        setReviews((prev) => prev.map((r) => (r.id === review.id ? { ...r, status: 'rejected' } : r)));
                                        setNotice('Review rejected and hidden from public listing.');
                                    }}
                                >
                                    Reject
                                </button>
                            </div>
                        )}
                    </article>
                ))}
            </section>
        </StaffShell>
    );
}
