# EDC Integrated Platform (EDC + eTMF + CTMS)

## Overview
This is a modern, integrated platform for Clinical Trials, combining **Electronic Data Capture (EDC)**, **Electronic Trial Master File (eTMF)**, and **Clinical Trial Management System (CTMS)** into a single unified interface.

Built with compliance (FDA 21 CFR Part 11) and innovation (AI/Voice) in mind.

## Key Features

### 1. Integrated Modules
- **EDC (Electronic Data Capture):**
  - Patient/Subject management.
  - eCRFs (Electronic Case Report Forms) with audit trails.
  - Query management.
- **eTMF (Electronic Trial Master File):**
  - Document repository based on DIA Reference Model structure.
  - **Smart Upload (AI):** Automated classification of documents (Simulated).
- **CTMS (Clinical Trial Management System):**
  - Site management and monitoring.
  - **Risk-Based Monitoring (RBM):** AI-driven risk scoring for sites (High/Medium/Low).

### 2. Advanced Innovation
- **Voice Input:** Fill eCRF forms using voice commands (Web Speech API).
- **IoT Integration:** Sync data directly from wearables (Simulated).
- **Audit Trail:** Full history of changes for regulatory compliance.

### 3. Technical Stack
- **Frontend:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS + shadcn/ui
- **Internationalization (i18n):** Native support for English (Base) and Portuguese (BR).

## How to Run

1. **Install Dependencies:**
   ```bash
   cd platform
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```

3. **Access:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
- `/platform/app/[locale]`: Main application routes (i18n enabled).
- `/platform/components`: Reusable UI components.
- `/platform/components/audit-trail-dialog.tsx`: Audit trail implementation.

## Next Steps (Roadmap)
- **Backend Integration:** Connect to a real PostgreSQL database using Prisma.
- **Authentication:** Implement robust Role-Based Access Control (RBAC) with Auth.js or Clerk.
- **Real AI Services:** Replace simulations with actual Python microservices for OCR and RBM.
