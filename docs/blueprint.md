# **App Name**: Sovereign EHR

## Core Features:

- FHIR R4 API: Provides a RESTful FHIR R4 API for core resources like Patient, Practitioner, Observation, etc.
- Whoop Integration: Integrates with Whoop via OAuth to map wearable metrics into FHIR Observations.
- Admin Dashboard: A simple UI for viewing and managing patients, encounters, observations, and audit logs.
- RBAC and Consent: Role-based access control and consent recording to ensure privacy and compliance.
- Audit Logging: Immutable audit logging for read/write events, with exportable logs for compliance.
- Data De-identification Tool: LLM analyzes the provided text fields in the export, and then either uses its tool to de-identify PHI data or flags the export if it is found to have risks that it can't de-identify.
- Extensibility: Engine-style mount points and event hooks for adding new FHIR resources and custom endpoints.

## Style Guidelines:

- Primary color: A muted teal (#73A7A3), conveying a sense of clinical trustworthiness.
- Background color: Very light gray (#F2F4F4), offering a clean and professional backdrop.
- Accent color: Soft blue (#8CBED6), to indicate interactive elements without overpowering the interface.
- Body and headline font: 'Inter' sans-serif font to convey a modern and machined, yet readable design.
- Simple, clear icons for navigation and data representation, in a monoline style.
- Clean, tabluar layouts for efficient data presentation and navigation
- Subtle transitions and animations to enhance user experience without distracting from critical information.