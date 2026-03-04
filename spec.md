# AI Triage System (Arogya Sahayi)

## Current State

- Registration page: collects name, age, gender, and existing conditions (no blood group, no login, no profile photo)
- Dashboard/Home page: basic triage start screen, no profile icon or summary card
- Nearby Hospitals: button to open Google Maps search, no curated hospital list or specialist info
- Results page: shows risk score, recommendation, brief profile card
- No photo upload for skin/allergy assessment
- No login system; all data stored in localStorage only
- Backend: minimal Motoko actor with authorization mixin and a `UserProfile` with only `name` field

## Requested Changes (Diff)

### Add

- **Blood Group field** in registration: dropdown with A+, A-, B+, B-, AB+, AB-, O+, O- options
- **Login page**: email + password form (stored in localStorage, no real auth backend needed); existing users land here, new users go to registration
- **Profile icon** in top-right of Dashboard/Home navbar: shows user's initials in a colored circle; tapping opens a profile dropdown/sheet with name, age, gender, blood group, conditions
- **Dashboard page** (replace HomePage): shows profile summary card at top (name, blood group, profile icon/initials), quick stats (last assessment, risk level), shortcut buttons (Start Assessment, View History, Nearby Hospitals, Upload Photo)
- **Hospitals page**: dedicated page in bottom nav; shows a curated static list of hospitals with specialist doctor specialties (Cardiology, Pulmonology, General Medicine, Dermatology, Orthopedics); each card shows hospital name, address, phone, list of specialties; "Get Directions" opens Google Maps
- **Photo Upload page**: dedicated page accessible from Dashboard; allows user to upload 1–3 photos of skin condition (allergy, rash, swelling); photos stored in localStorage as base64; brief disclaimer shown; photos displayed in a gallery; option to delete uploaded photos
- Update `UserProfile` type to include `bloodGroup` field
- Backend `UserProfile` type updated to include `bloodGroup`

### Modify

- **Registration page**: add Blood Group dropdown field between Gender and Conditions
- **App routing**: add `login`, `dashboard`, `hospitals`, `photo-upload` pages to `Page` type; redirect unauthenticated users to `login`; after login go to `dashboard`; after registration go to `login` or directly to `dashboard`
- **Bottom navigation**: replace "home" with "dashboard"; add "hospitals" tab; keep "history" and "help"
- **Nearby Hospitals component** (used in Results page): keep Google Maps button; also show a mini static list of 3 recommended specialists based on risk level (e.g. Critical -> Cardiologist, High -> General Physician)

### Remove

- Nothing removed; `HomePage` is repurposed as the new `DashboardPage`

## Implementation Plan

1. Update `types.ts`: add `bloodGroup` to `UserProfile`; add new page names to `Page` type
2. Update backend `UserProfile` Motoko type to include `bloodGroup`
3. Create `LoginPage.tsx`: email + password form with localStorage-based auth; links to registration
4. Update `RegistrationPage.tsx`: add Blood Group dropdown between Gender and Conditions; save bloodGroup in profile
5. Create `DashboardPage.tsx`: profile summary card with initials avatar + blood group badge; quick action buttons; last assessment summary
6. Update `App.tsx`: add login/dashboard/hospitals/photo-upload page states; initial route logic (no profile -> registration, profile but not logged in -> login, logged in -> dashboard)
7. Update `BottomNav.tsx`: replace Home with Dashboard; add Hospitals tab
8. Create `HospitalsPage.tsx`: static list of 8 hospitals with specialties, address, phone, directions link
9. Create `PhotoUploadPage.tsx`: multi-photo upload (up to 3), base64 localStorage storage, gallery view, delete, disclaimer
10. Update `NearbyHospitals` component: add specialist chips alongside the existing maps button
11. Add profile icon/avatar in navbar across all pages (Dashboard, Results) showing initials
