# EDC Integrated Platform - Project Plan

## 1. Overview
This project aims to build a comprehensive **Electronic Data Capture (EDC)** system natively integrated with **Electronic Trial Master File (eTMF)** and **Clinical Trial Management System (CTMS)** capabilities.

**Core Goal:** Unify data capture, document management, and trial operations into a single, compliant platform.

## 2. Technical Stack
- **Frontend/Framework:** Next.js 14+ (React)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Internationalization (i18n):** Native support (English base, Portuguese/Multi-language support)
- **Database:** PostgreSQL (Planned)
- **AI/ML:** Python Services (Planned for Phase 2 - RBM/OCR)

## 3. Roadmap (Based on Proposal)

### Phase 1: Planning & Foundation (Current)
- Requirements gathering (Done)
- Architecture definition
- Initial Setup (Repo, CI/CD, Base UI)
- Compliance Strategy (FDA 21 CFR Part 11)

### Phase 2: MVP Development (3-9 Months)
- **EDC Module:**
  - Patient/Participant Dashboard
  - eCRFs (Case Report Forms)
  - Query Management (Auto-queries)
  - Audit Trail
- **eTMF Module:**
  - Document Upload & Classification
  - Folder Structure (DIA Reference Model)

### Phase 3: Validation & Pilots (9-15 Months)
- Validation (IQ/OQ/PQ)
- Pilot Studies
- Security Audits

### Phase 4: Launch & Expansion (15-24 Months)
- Global Rollout
- Advanced AI Features

## 4. Key Requirements
- **Multi-language:** The code and database schema must support multiple languages.
- **Compliance:** Full audit trails for every action (who, what, when, why).
- **Role-Based Access Control (RBAC):** Investigators, CRAs, Data Managers, Auditors.

## 5. Extracted Features (from Docs)
- **Dashboard:** Counters for open queries, form status.
- **Participant List:** Filterable by Site (Center).
- **Search:** Global search for participants.
- **Visual Indicators:** "Eye" icon for open queries.
