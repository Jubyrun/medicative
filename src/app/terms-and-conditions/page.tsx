import PublicShell from '@/components/PublicShell';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms & Conditions | Medicative',
    description: 'Terms for using the Medicative healthcare coordination prototype and network services.',
};

export default function TermsPage() {
    return (
        <PublicShell>
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> LEGAL INFORMATION</p>
                    <h1>Terms &amp; <em>Conditions</em></h1>
                    <p className="intro-text">These terms explain the intended use of Medicative and the limited role of this Round 1 frontend prototype.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Last updated<br /><strong>5 December 2026</strong></span></div>
            </section>

            <section className="results-section legal-page" aria-labelledby="terms-title">
                <article className="staff-request legal-section">
                    <p className="eyebrow">1. ACCEPTANCE OF TERMS</p>
                    <h2 id="terms-title">Using Medicative</h2>
                    <p>By accessing or using Medicative, you agree to these Terms &amp; Conditions. Medicative is a healthcare coordination platform that connects participating hospitals, clinicians, patients, laboratories, pharmacies, blood services, ambulance providers, and other authorized partners.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">2. PLATFORM ROLE</p>
                    <h2>Coordination, not medical care</h2>
                    <p>Medicative assists with service discovery and request coordination. It does not provide medical diagnosis, emergency dispatch, prescription services, or emergency transport. Participating hospitals and licensed professionals remain responsible for confirming listings, availability, clinical decisions, and care.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">3. APPOINTMENTS AND SERVICE REQUESTS</p>
                    <h2>Human confirmation is required</h2>
                    <p>Submitting an appointment, laboratory, bed, blood, ambulance, pharmacy, or referral request creates a request for review. It does not guarantee or confirm availability. The responsible hospital or provider must confirm, decline, or propose an alternative before a service is treated as scheduled.</p>
                    <p>Do not use this prototype for life-threatening emergencies. Call <strong>999</strong> or contact the nearest emergency department directly.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">4. AI HEALTHCARE NAVIGATOR</p>
                    <h2>Assistance with navigation only</h2>
                    <p>The AI Navigator and staff assistants may extract care requirements, normalize terminology, search structured sample listings, draft summaries, or prepare administrative suggestions. They do not diagnose, prescribe, change schedules autonomously, or make clinical decisions. AI recommendations must be checked against published provider information and reviewed by authorized people.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">5. ROUND 1 PROTOTYPE</p>
                    <h2>Sample data and local demonstration</h2>
                    <p>This competition prototype uses illustrative hospitals, clinicians, schedules, service listings, support details, and locally stored request states. It has no live clinical, laboratory, pharmacy, ambulance, referral, payment, or AI service integration. A submission is a demonstration and must not be relied upon for actual clinical or operational decisions.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">6. ACCOUNTABLE PROVIDER INFORMATION</p>
                    <h2>Verify before using a service</h2>
                    <p>Published listings are attributed to the responsible hospital or network data source and display availability timestamps where available. Providers are responsible for keeping their listings accurate. Pharmacies and other licensed providers must maintain applicable accountability and compliance requirements.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">7. USER RESPONSIBILITIES</p>
                    <h2>Accurate and lawful use</h2>
                    <ul>
                        <li>Provide accurate contact and request information and avoid urgent or sensitive medical details in optional notes.</li>
                        <li>Use the platform only for lawful healthcare discovery and coordination.</li>
                        <li>Do not impersonate a patient, clinician, administrator, or provider.</li>
                        <li>Do not attempt to bypass permissions, alter another user's requests, or misuse feedback channels.</li>
                    </ul>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">8. REFERRALS AND CONSENT</p>
                    <h2>Authorization required</h2>
                    <p>Clinical referrals may be created only by authorized professionals. Patient information must be shared only with authorized participants and where required patient consent has been obtained. The referring professional remains responsible for reviewing and approving referral details before transmission.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">9. FEEDBACK AND CONTENT</p>
                    <h2>Respectful, moderated contributions</h2>
                    <p>Private complaints and public reviews may be submitted for moderation or hospital follow-up. Do not include information you are not authorized to share. Medicative may remove content that is unlawful, abusive, misleading, or privacy-invasive.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">10. AGREEMENTS AND LIMITATIONS</p>
                    <h2>Hospital independence</h2>
                    <p>Hospitals operate independently unless a signed agreement defines additional shared responsibilities. Software subscriptions, setup support, integrations, revenue-share or profit-share arrangements, and chain settlement terms apply only under specific written agreements; these pages do not promise a fixed fee or financial return.</p>
                    <p>To the extent permitted by law, the prototype is provided for demonstration on an “as is” and “as available” basis. Medicative may update or discontinue prototype features without prior notice.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">11. CONTACT</p>
                    <h2>Questions or concerns</h2>
                    <p>For platform questions, support inquiries, or policy concerns, contact <a href="mailto:support@medicative.org">support@medicative.org</a>.</p>
                </article>
            </section>
        </PublicShell>
    );
}
