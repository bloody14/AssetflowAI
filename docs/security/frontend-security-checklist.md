# Frontend Security Checklist (AssetFlow Phase 1 & 2)

This document tracks the security controls implemented in the frontend prototype (Phase 1) and the requirements for the server-side integration (Phase 2).

## Phase 1: Prototype-Only Controls (Current - Gate 1)

The following controls have been verified in the frontend source code:

- [x] **No eval() or Function() usage:** Verified absence across the `src/` directory.
- [x] **Safe DOM Manipulation:** No unsafe HTML injection (`dangerouslySetInnerHTML` is not used with untrusted data).
- [x] **No Hardcoded Secrets:** No API keys, JWTs, or backend credentials exist in the source code.
- [x] **No Debug Logging in UI:** Console logs are reserved for fatal errors in `catch` blocks only.
- [x] **Safe URL Construction:** React Router handles routing natively.
- [x] **No Unnecessary localStorage:** Sensitive asset data is kept in memory during the prototype phase.
- [x] **No Dead Imports or 'any':** `npm run build` and `tsc --noEmit` pass with strict typing. 

*Note: In Phase 1, data validation (e.g. file uploads on the Import page) is simulated purely in the client. This is a visual prototype mechanism.*

## Phase 2: Server-Side Security Requirements (Future FastAPI)

When integrating the Python FastAPI backend, the following controls MUST be enforced on the server, as frontend controls are inherently bypassable:

- [ ] **Data Validation & Sanitization:** The backend must independently validate all fields (types, lengths, formats) before database insertion.
- [ ] **MIME Type Verification:** The Import service must verify CSV/XLSX file contents via magic bytes, not just file extensions.
- [ ] **Authentication & Authorization:**
  - Implement HTTP-only, secure cookies for JWT storage.
  - Apply RBAC (Role-Based Access Control) to all sensitive endpoints (e.g., Audit logs, Maintenance scheduling).
- [ ] **XSS Prevention:** Ensure all API responses properly escape content (FastAPI/Pydantic default behavior) before returning to the React client.
- [ ] **Rate Limiting:** Protect the AI Assistant and Import endpoints against abuse.
- [ ] **Secure Headers:** The backend and static file host should return standard secure headers (CSP, HSTS, X-Content-Type-Options).
