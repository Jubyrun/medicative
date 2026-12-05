# Medicative

**AI-Powered Healthcare Coordination Network connecting small and medium-sized hospitals outside Dhaka into a unified care discovery, referral, and operations platform.**

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)
![Category](https://img.shields.io/badge/Category-Medical%20%26%20Healthcare-15745d)
![UN SDG](https://img.shields.io/badge/UN%20SDG-3.8%20Universal%20Health%20Coverage-4C9F38)
![License](https://img.shields.io/badge/License-MIT-blue)

> **Competition:** Aethermind 2026: The National Innovation Challenge (BUCC) — **Round 1 Submission**  
> **Team Name:** `Team Arcturus`

---

## Submission Quick-Links

| Deliverable | Status / Platform | Link |
|---|---|---|
| **Live Frontend Prototype** | Static Next.js UI (Vercel) | [medicative-health.vercel.app](https://medicative-health.vercel.app/) |
| **Lean Canvas / Pitch Deck** | Google Drive PDF | [drive.google.com/file/d/1fj6oTf8V3aIzKGQrpuc4W7q1Fh33Ujw8/view](https://drive.google.com/file/d/1fj6oTf8V3aIzKGQrpuc4W7q1Fh33Ujw8/view) |
| **3-Minute Video Pitch** | YouTube | [youtu.be/YCebZopF7wY](https://youtu.be/YCebZopF7wY) |
| **Project Specification** | Repository Documentation | [PROJECT.md](./PROJECT.md) |

---

## 1. Problem Statement & Solution Fit (Bangladesh Context)

### The Problem
Healthcare capacity outside Dhaka is fragmented across independent small and medium-sized hospitals:
- **Patient discovery friction:** Patients and caregivers in regional districts struggle to verify which nearby facility has an available specialist, diagnostic lab test, blood unit, hospital bed, or ambulance without making repeated phone calls or traveling in person.
- **Disconnected hospital operations:** Smaller hospitals lack affordable, integrated digital tools to coordinate doctor/nurse schedules, internal resources, laboratory queues, safety protocols, and policy updates—relying instead on paper logs, phone calls, and ad-hoc spreadsheets.
- **Manual inter-hospital referrals:** Referrals and patient handoffs between district facilities happen informally without structured tracking, consent records, or standardized availability visibility.

### How Medicative Solves the Root Cause
Medicative connects independent regional hospitals into a shared digital network (**the Medicative hospital chain**) using two linked layers:
1. **B2C Care Discovery & Request Coordination:** Patients discover participating hospitals, specialists, consultation modes (`In-person`, `Video consult`, `Home visit`), labs, blood banks, beds, ambulances, and hospital pharmacies with source labels and freshness timestamps—and submit requests that responsible hospital staff confirm.
2. **B2B Hospital Operations Workspace:** Participating hospitals get a modular portal to manage appointments, referrals, nurse rosters, doctor schedules, beds, equipment, clinical case records, safety incidents, policies, training, and chain agreements under strict hospital-level data boundaries.
3. **Planned Hybrid AI Layer:** Natural-language bilingual (`Bangla` / `English`) care navigation, terminology normalization, structured referral drafting, and bounded operational briefings—all grounded in structured database records with human confirmation required before any clinical or operational action.

> **Safety & Clinical Boundary:** Medicative is a coordination platform, not an emergency dispatch or medical diagnostic tool. Urgent medical emergencies are explicitly directed to dial **999** or contact the nearest emergency department. AI features do not diagnose patients, prescribe medication, or modify schedules autonomously.

---

## 2. Target Audience & Market Opportunity

### User Segments

| Segment | Who They Are | Core Pain Points Addressed |
|---|---|---|
| **Primary Customers (B2B)** | Small and medium-sized hospitals outside major metro hubs; independent clinics seeking shared chain services | High cost of custom HMS software, low patient discoverability, manual referral and shift coordination |
| **End Users (B2C)** | Patients and caregivers in district towns; patients needing remote video/home consultations or cross-district referrals | Unclear specialist schedules, wasted travel for unavailable beds/blood/labs, lack of appointment confirmation tracking |
| **Network & Partner Users** | Doctors, nurses, lab techs, pharmacists, hospital admins, finance/HR teams, universities, and training partners | Disconnected schedules, unlogged handoffs, manual policy acknowledgement and training tracking |

### Market Entry & Validation Strategy
- **Initial Regional Rollout:** Launch with a connected cluster of **3–5 participating hospitals** across key districts outside Dhaka (**Rangpur, Rajshahi, Khulna, Cumilla, and Sylhet**) to validate B2B workflows, schedule freshness habits, and B2C booking conversion before expanding nationwide.
- **Round 1 Prototype Data Disclosure:** All hospitals, doctors, schedules, lab tests, blood stock, beds, ambulances, medicines, and support contacts in this Round 1 frontend are **illustrative regional sample data** demonstrating end-to-end provider attribution, freshness timestamps, and request flows.

---

## 3. UN SDG Alignment & Impact Metrics

- **Competition Category:** Medical & Healthcare
- **Primary UN SDG:** **SDG 3 — Good Health and Well-being**
- **Specific Target ID:** **SDG Target 3.8** — *Achieve universal health coverage, including financial risk protection, access to quality essential health-care services and access to safe, effective, quality and affordable essential medicines and vaccines for all.*

### Measurable Impact Indicators (Planned Pilot KPIs)

| Indicator | What It Measures |
|---|---|
| **Participating Hospitals** | Growth of the connected regional hospital network outside Dhaka |
| **Connected Specialists & Staff** | Number of active doctors, nurses, and departments discoverable per district |
| **Schedule & Capacity Freshness** | Recency of hospital-updated slots, blood stock, beds, and ambulance availability |
| **Hospital-Confirmed Appointments** | Volume of patient requests confirmed and completed via in-person, video, or home visits |
| **Completed Inter-Hospital Referrals** | Referrals structured, consented, accepted, and tracked between facilities |
| **Specialist Discovery Time** | Reduction in time required for a patient to locate a matching available provider |
| **AI Matching Precision** | Accuracy of facilities/services surfaced for bilingual natural-language queries |
| **Feedback Resolution Rate** | Responsiveness to patient safety reports and service feedback |

---

## 4. Round 1 Static Frontend Prototype (Currently Implemented)

> **Round 1 Compliance Note:** Per Aethermind 2026 Round 1 rules, this repository contains **only the static frontend prototype and documentation**. There is no backend server, database, live API integration, or live LLM inference. Interactive submissions persist locally in browser `sessionStorage` (`src/lib/workflowState.ts`) using seed data (`src/data/networkData.ts`), and AI views demonstrate the intended UX using deterministic client-side rules and sample states.

### Implemented Routes & Interactive Flows (29 App Router Pages)

#### A. Patient & Public Portal (`PublicShell`)
- **`/` — Find Care Directory:** Filter participating hospitals and doctors across 5 districts (`Rangpur`, `Rajshahi`, `Khulna`, `Cumilla`, `Sylhet`) by keyword, district, specialty, spoken language (`BN`/`EN`), and visit mode (`In-person`, `Video consult`, `Home visit`), and submit appointment slot requests with generated tracking references.
- **`/navigator/` — AI Healthcare Navigator (Prototype Demo):** Bilingual (`Bangla` / `English`) natural-language query bar with animated sample prompts, quick chips, keyword-based entity extraction (service, district, specialty, blood group), clinical-advice guardrail blocking (refuses diagnosis/prescribing queries), and direct deep-links to matching services.
- **`/appointments/status/` — Appointment Tracker:** Lookup submitted or sample appointment requests, confirmation status, proposed alternative slots, and video visit links.
- **`/laboratories/` & `/laboratories/status/` — Laboratories:** Search diagnostic tests with `Live LIS feed` vs. `Manual hospital update` attribution badges, submit test requests, and track sample/report status.
- **`/blood/` — Blood Services:** Filter reported blood group availability (`O+`, `O-`, `B+`, `A+`, `AB+`) by district with freshness timestamps and direct hospital contact links.
- **`/ambulances/` & `/ambulances/status/` — Ambulances:** Browse hospital ambulance listings with explicit non-dispatch disclaimers, request transport coordination, and track request status.
- **`/beds/` & `/beds/status/` — Bed Availability:** Filter ward beds (`General`, `Cabin`, `ICU`, `NICU`, `Isolation`), request bed reservation, and track hospital review status.
- **`/pharmacy/` & `/pharmacy/status/` — Hospital Pharmacy:** Search verified hospital pharmacy stock with prescription requirement badges, submit medicine orders, and track pharmacist review.
- **`/education/` — Health & Safety:** Clinician-reviewed preventive care and patient safety guides (`EN`/`BN`), pre-travel/medication checklists, and emergency **999** guidance.
- **`/feedback/` & `/feedback/status/` — Feedback & Reviews:** Submit hospital reviews, complaints, or patient safety reports and look up message resolution status.
- **`/terms-and-conditions/` — Terms & Conditions:** View the terms and conditions for using the Medicative platform.
- **`/privacy-policy/` — Privacy Policy:** View the privacy policy regarding user data and information security.

#### B. Hospital Staff Workspace (`StaffShell`)
- **`/staff/login/` — Staff Sign-In:** Prototype entry point into the Northfield Community Hospital administrator workspace.
- **`/staff/appointments/` — Appointment Queue:** Confirm, decline, or propose alternative time slots for incoming patient requests.
- **`/staff/referrals/` — Inter-Hospital Referrals:** Draft structured AI referral summaries from clinician notes, verify patient consent, send referrals to receiving network hospitals, and accept/decline/request info on incoming referrals.
- **`/staff/nurses/` — Nurse Roster:** Add nurses, manage leave status, configure preferred working days, and assign ward shifts.
- **`/staff/resources/` — Resources & Doctor Schedules:** Publish/withdraw doctor consultation slots, update lab/ambulance capacity, and manage hospital equipment/consumables and internal resource requests.
- **`/staff/lab-orders/`, `/staff/ambulance-requests/`, `/staff/beds/`, `/staff/medicine-orders/`:** Dedicated hospital queues to review and update incoming patient service requests and ward bed statuses.
- **`/staff/feedback/` — Feedback Moderation:** Review patient safety reports and moderate published hospital reviews.
- **`/staff/case-records/` & `/staff/case-record/` — Clinical Case Records:** Create consent-verified patient case records, review private document attachments, and inspect immutable-style access audit logs.
- **`/staff/operations/` — Operations Workspace:** Log safety incidents, draft and acknowledge hospital policies, publish staff training programs, join chain collaboration programs, and track software subscription / shared-diagnostics settlement agreements.
- **`/staff/assistant/` — Hospital Operations Assistant (Prototype Demo):** Displays hospital workload counters, stale availability alerts, policy search, human-approved administrative suggestions (no autonomous changes), and an assistant audit log.

### Directory Structure

```text
nextjs-frontend-demo/
├── LICENSE                         # MIT License
├── PROJECT.md                      # Full product specification, SDG alignment, and roadmap
├── README.md                       # Aethermind Round 1 documentation
├── next.config.mjs                 # Next.js config (optional STATIC_EXPORT=1 static export)
├── package.json                    # Project dependencies and scripts
├── package-lock.json               # npm lockfile
├── tsconfig.json                   # TypeScript configuration (@/* -> ./src/*)
├── next-env.d.ts                   # Generated Next.js TypeScript declarations
└── src/
    ├── app/                        # Next.js App Router
    │   ├── layout.tsx              # Root HTML layout and metadata
    │   ├── page.tsx                # Public Care Directory (/)
    │   ├── navigator/              # AI Healthcare Navigator (/navigator)
    │   ├── appointments/status/    # Appointment request status tracker
    │   ├── laboratories/           # Lab directory and request status
    │   │   └── status/             # Laboratory request tracker
    │   ├── blood/                  # Blood bank availability directory
    │   ├── ambulances/             # Ambulance directory and request status
    │   │   └── status/
    │   ├── beds/                   # Bed availability and reservation status
    │   │   └── status/
    │   ├── pharmacy/               # Hospital pharmacy catalog and order status
    │   │   └── status/
    │   ├── education/              # Health and safety guidance
    │   ├── feedback/               # Patient feedback and review status
    │   │   └── status/
    │   ├── terms-and-conditions/   # Terms & Conditions (/terms-and-conditions)
    │   ├── privacy-policy/         # Privacy Policy (/privacy-policy)
    │   └── staff/                  # Hospital Staff Portal
    │       ├── login/              # Staff sign-in prototype
    │       ├── appointments/       # Patient appointment queue
    │       ├── referrals/          # Cross-hospital referral coordination
    │       ├── nurses/             # Nurse roster and shift management
    │       ├── resources/          # Doctor schedules and hospital resources
    │       ├── lab-orders/         # Laboratory request queue
    │       ├── ambulance-requests/ # Ambulance request queue
    │       ├── beds/               # Bed operations and ward inventory
    │       ├── medicine-orders/    # Pharmacy order verification queue
    │       ├── feedback/           # Patient safety and review moderation
    │       ├── case-records/       # Consent-gated case record list
    │       ├── case-record/        # Case record detail and access audit
    │       ├── operations/         # Incidents, policies, training and settlements
    │       └── assistant/          # Bounded staff AI prototype
    ├── components/
    │   ├── PublicShell.tsx         # Public navigation, drawer, tab bar and footer
    │   ├── StaffShell.tsx          # Hospital staff navigation shell
    │   ├── SiteFooter.tsx          # Shared network footer and legal links
    │   └── TypingSearchInput.tsx   # Animated search placeholder input
    ├── data/
    │   └── networkData.ts          # Illustrative regional seed data
    ├── lib/
    │   └── workflowState.ts        # Browser sessionStorage workflow helpers
    └── styles/
        └── app.css                 # Shared responsive CSS design system
```

*(Note: Static assets are not required in `public/` at this stage; UI icons use lightweight inline SVGs for fast loading on low-bandwidth regional connections.)*

### Local Setup Instructions

**Prerequisites:**
- Node.js `>= 20.x` (LTS recommended)
- `npm` (matching `package-lock.json`)

**Install and Run Locally:**
```bash
# 1. Install dependencies
npm install

# 2. Run TypeScript verification
npm run typecheck

# 3. Start the development server (http://localhost:3000)
npm run dev
```

**Production / Static Build Commands:**
```bash
# Standard Next.js production build & server
npm run build
npm run start

# Static HTML export to ./out (for GitHub Pages / static hosts)
npm run export
```

**Environment Variables:**
No API keys or `.env` files are required to run the Round 1 prototype. Only one optional build-time flag exists in `next.config.mjs`:

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `STATIC_EXPORT` | No | `undefined` | Set to `1` (used by `npm run export`) to enable `output: 'export'` for static hosting. |

---

## 5. System Architecture & 10-Day Build Plan (Planned for Round 3: Dec 11–20)

> **Planned Architecture (Not Yet Implemented per Round 1 Rules):** The backend APIs, multi-tenant database, authentication, and live AI/ML orchestration described below are **not** present in this Round 1 repository. They define our implementation plan for the 10-day Round 3 build window.

### Planned End-to-End Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend Layer (Built in Round 1)"]
        FE["Next.js App Router (Public & Staff UI)"]
    end

    subgraph API["Backend & Auth Layer (Planned Round 3)"]
        GW["API Gateway & RBAC / Tenant Guard"]
        WF["Booking, Referral & Settlement Services"]
    end

    subgraph Data["Persistence Layer (Planned Round 3)"]
        DB[("PostgreSQL (Tenant-Isolated Hospital Data)")]
        OBJ["Private Document Storage & Audit Log"]
    end

    subgraph AI["Hybrid AI Pipeline (Planned Round 3)"]
        EXT["Bilingual NLU Extractor (BN/EN + Guardrails)"]
        NORM["Medical Terminology Normalizer"]
        RANK["Deterministic Availability & Ranking Engine"]
        OPS["Bounded Staff Briefing & Referral Summarizer"]
    end

    FE -->|"HTTPS / JSON"| GW
    GW --> WF
    WF --> DB
    WF --> OBJ
    GW -->|"Patient Query"| EXT
    EXT --> NORM
    NORM -->|"Validated Schema"| RANK
    RANK -->|"Verified Slot & Capacity Query"| DB
    WF -->|"Authorized Staff Context"| OPS
    OPS -->|"Drafts Requiring Human Approval"| GW
```

### Why the Planned AI Layer Is More Than a Basic API Wrapper
1. **Strict Schema Extraction + Clinical Guardrails:** The AI Navigator never returns raw, unverified LLM text as medical availability. It extracts structured intent (`district`, `specialty`, `service_type`, `language`, `visit_mode`), blocks diagnostic or prescription requests via policy guardrails, and triggers clarifying follow-up prompts when parameters are missing.
2. **Bilingual Colloquial Normalization:** Colloquial Bangla and English terms (e.g., *"বাচ্চাদের ডাক্তার"*, *"হার্টের ডাক্তার"*, *"রক্ত লাগবে"*) are normalized into canonical network taxonomy slugs before querying structured hospital records.
3. **Database-Grounded Deterministic Ranking:** Candidate hospitals, doctors, labs, beds, and blood units are fetched from PostgreSQL and ranked deterministically by specialty match, real-time slot availability, district proximity, consultation mode, and data freshness timestamps—with automatic fallback to standard filtered directory search if the LLM service is unreachable.
4. **Human-in-the-Loop Operations & Auditability:** Staff AI tools (referral summarization, staffing gap detection, stale capacity alerts) produce **draft suggestions only**; every state change requires explicit clinician or admin approval and writes to an immutable audit log.

### 10-Day Build Plan (Dec 11–20)
- **Days 1–3:** Provision PostgreSQL schema with hospital tenant isolation, RBAC authentication (Admin, Doctor, Nurse, Pharmacist, Lab Tech), and REST/RPC endpoints replacing `sessionStorage` and `networkData.ts`.
- **Days 4–6:** Implement end-to-end booking confirmation, cross-hospital referral state machine with consent logging, and live hospital capacity updates (beds, blood, labs, ambulances).
- **Days 7–8:** Integrate the bilingual AI Healthcare Navigator pipeline (structured JSON extraction + deterministic ranking + fallback) and Staff AI referral/briefing drafts with audit logging.
- **Days 9–10:** End-to-end testing across patient and staff personas, low-bandwidth mobile optimization, security/tenant-boundary audit, and production deployment.

---

## 6. Business Model & Scalability

**Primary Model:** B2B SaaS + Managed Healthcare Network (Patients use discovery and request coordination **free of charge**).

### Revenue Streams
1. **Hospital Software Subscriptions:** Monthly or annual SaaS tiers scaled by hospital bed count and enabled modules (e.g., sample pilot tier of **BDT 5,000/month** shown in the operations agreement prototype).
2. **Onboarding, Training & LIS Integration:** One-time setup, staff onboarding, and optional automated Laboratory Information System (LIS) integration fees.
3. **Premium Operational & AI Modules:** Advanced workforce rostering, demand forecasting, and administrative briefing workflows.
4. **Agreement-Backed Chain Revenue Share:** Transparent, contractually defined revenue/profit sharing on eligible cross-hospital shared programs (e.g., shared diagnostics coordination settlements).

### Go-to-Market Scalability Across Bangladesh
1. **Phase 1 — Regional Anchor Cluster (3–5 Hospitals):** Onboard small/medium hospitals across Rangpur, Rajshahi, Khulna, Cumilla, and Sylhet to prove cross-facility referrals and specialist discovery.
2. **Phase 2 — District Density & Ancillary Partners:** Add standalone diagnostic labs, blood banks, ambulance operators, and nursing training institutes around each anchor cluster.
3. **Phase 3 — Nationwide Chain Network:** Expand division by division using standardized onboarding playbooks and low-bandwidth mobile-first interfaces suitable for semi-urban and rural connectivity.

---

## 7. AI Tools, Assets & Third-Party Disclosures (Mandatory)

### Open-Source Libraries & Stack (`package.json`)
- **Framework & Runtime:** `next` (`^16.5.0`), `react` (`^19.3.1`), `react-dom` (`^19.3.1`)
- **Language & Tooling:** `typescript` (`^7.0.2`), `@types/node` (`^26.6.11`), `@types/react` (`^19.3.3`), `@types/react-dom` (`^19.3.0`)
- **UI & Assets:** Custom CSS (`src/styles/app.css`) and hand-authored inline SVG icons (no external UI component libraries, icon packs, or stock media assets installed).

### Planned External Services & APIs (Round 3 Only — Not Integrated Yet)
- Managed LLM API (for bilingual `BN`/`EN` intent extraction and staff summary drafting)
- Relational Database & Object Storage (PostgreSQL + encrypted private document bucket for case records)
- Transactional Email / SMS Gateway (for hospital confirmation alerts and appointment reference notifications)
- Optional Hospital LIS (Laboratory Information System) webhooks for automated test availability and turnaround updates

### AI Tools Disclosure (Prototype & Pitch Assets)

| Category | Tool Used | Purpose / Scope |
|---|---|---|
| **Code Assistance** | Antigravity, GitHub Copilot | Scaffolding Next.js App Router pages, CSS layout, and README generation |
| **Mock Data & Copy** | LLM-assisted | Illustrative regional hospital, doctor, and clinical scenario sample data in networkData.ts |
| **Visuals & Pitch Deck** | Canva | Lean Canvas slides and architecture diagrams |
| **Audio / Video** | Capcut | 3-minute  pitch voiceover or screen walkthrough |

---

## 8. License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for full details.

Copyright (c) 2026 **Sadiq Ahmed** & **Team Arcturus**.
