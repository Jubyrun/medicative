import PublicShell from '@/components/PublicShell';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Medicative',
    description: 'How the Medicative prototype handles privacy, consent, data minimization, and hospital access.',
};

export default function PrivacyPage() {
    return (
        <PublicShell>
            <section className="intro">
                <div className="intro-copy">
                    <p className="eyebrow"><span className="eyebrow-line"></span> PRIVACY INFORMATION</p>
                    <h1>Privacy <em>Policy</em></h1>
                    <p className="intro-text">This notice describes the privacy principles for the Medicative network and the data behavior of this frontend prototype.</p>
                </div>
                <div className="intro-note"><span className="note-dot"></span><span>Last updated<br /><strong>5 December 2026</strong></span></div>
            </section>

            <section className="results-section legal-page" aria-labelledby="privacy-title">
                <article className="staff-request legal-section">
                    <p className="eyebrow">1. PURPOSE</p>
                    <h2 id="privacy-title">Data minimization and respect</h2>
                    <p>Medicative is designed to support care discovery, request coordination, authorized hospital operations, referrals, feedback, and patient safety. This policy explains intended data handling for the competition prototype and the production principles that will govern a live service.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">2. ROUND 1 DATA STORAGE</p>
                    <h2>Browser-only prototype data</h2>
                    <p>There is no backend, database, live AI service, or external submission service in the Round 1 prototype. Demo appointment, laboratory, bed, blood, ambulance, pharmacy, feedback, referral, and staff workflow states are stored locally in your browser session where applicable. They may disappear when browser session state is cleared or the browser session ends.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">3. INFORMATION YOU MAY SUBMIT</p>
                    <h2>Only share what is needed</h2>
                    <p>Depending on a workflow, you may enter a name, email address, phone or transport details, district, selected provider, preferred consultation time, home-visit address, or a short non-urgent note. Feedback forms may collect a hospital, complaint type, message, review rating, and optional anonymity choice.</p>
                    <p>Please do not enter emergency information, diagnoses, prescription details, government identification, or highly sensitive medical records in optional prototype fields. For urgent care, call <strong>999</strong> or visit the nearest emergency department.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">4. USE OF INFORMATION</p>
                    <h2>Limited purposes</h2>
                    <ul>
                        <li>Match user requirements against network hospital and service information.</li>
                        <li>Create and display request states and status references.</li>
                        <li>Support hospital review, moderation, referral, staffing, operations, and feedback workflows.</li>
                        <li>Improve navigation, prototype performance, and the quality of publicly displayed sample listings.</li>
                        <li>Display source attribution and freshness information for availability.</li>
                    </ul>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">5. AI PROCESSING</p>
                    <h2>Structured and bounded assistance</h2>
                    <p>The prototype AI Navigator uses deterministic client-side rules to demonstrate extraction and matching. Production AI features would operate on structured application data and be limited to care navigation, referral organization, and authorized administrative assistance. AI would not diagnose, prescribe, make clinical decisions, or change schedules without human review.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">6. PROVIDER AND TENANT ACCESS</p>
                    <h2>Need-to-know access</h2>
                    <p>In a production deployment, detailed patient and hospital information would be separated using hospital-specific authorization and tenant boundaries. Appointment and referral details should be available only to authorized roles and responsible providers. Clinical and cross-hospital record sharing should require verified authorization and patient consent where applicable.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">7. CONSENT AND CLINICAL RECORDS</p>
                    <h2>Consent-aware sharing</h2>
                    <p>Cross-hospital referrals and patient record sharing require appropriate patient consent and role-based authorization. The platform should retain relevant attribution, access records, and audit history. A referring professional must review and approve referral information before it is transmitted.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">8. PUBLIC REVIEWS AND FEEDBACK</p>
                    <h2>Moderation and privacy protection</h2>
                    <p>Public reviews should be clearly marked and moderated for privacy, accuracy, abuse, and unlawful content. Private safety reports and complaints should remain restricted to authorized hospital and network personnel. Anonymity does not prevent a hospital or service provider from seeing information necessary to investigate and respond.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">9. RETENTION AND DELETION</p>
                    <h2>Prototype and future retention</h2>
                    <p>Prototype records remain in browser session storage until the session ends or the browser state is cleared. Production retention periods, deletion requests, and audit-log retention will be defined according to signed hospital agreements, contractual obligations, and applicable Bangladesh healthcare and data-protection requirements.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">10. SECURITY</p>
                    <h2>Permission and human review</h2>
                    <p>Medicative's intended controls include role-based access, structured output validation, hospital tenant boundaries, consent checks, source attribution, encrypted production communications, private document controls, and auditable changes to consequential workflows. No prototype can guarantee complete security, and users should avoid submitting sensitive personal or clinical information here.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">11. COOKIES AND TRACKING</p>
                    <h2>This prototype is lightweight</h2>
                    <p>This Round 1 frontend is not intended to use advertising trackers or behavioral profiling. Browser storage is used for demonstrating local workflow state. Hosting or deployment services may maintain ordinary technical logs governed by their own privacy terms.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">12. YOUR CHOICES</p>
                    <h2>Control of demo submissions</h2>
                    <p>You may choose not to enter optional personal fields or you may clear your browser session data. Before entering information, verify whether a workflow is appropriate for the non-clinical prototype. For privacy requests in a live deployment, contact <a href="mailto:support@medicative.org">support@medicative.org</a>.</p>
                </article>

                <article className="staff-request legal-section">
                    <p className="eyebrow">13. POLICY UPDATES</p>
                    <h2>Future production changes</h2>
                    <p>Privacy and security practices may evolve before live clinical launch. A live service would review applicable laws and regulations, provide clear notices, and update this policy when practices or features materially change.</p>
                </article>
            </section>
        </PublicShell>
    );
}
