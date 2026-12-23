# Implementation Plan: Booking Flow Integration

> **Target:** Integrate Cal.com booking flow into the new React-based site.

**Goal:** Provide a seamless way for leads to book 30-minute discovery calls directly from the website.

**Architecture:**
- Call-to-action buttons in `Hero` and `Contact` sections.
- Primary Link: `https://cal.com/graphicguru-india-h7j0tt/30min`
- Optional: Message on WhatsApp for quick inquiries.

**Tasks:**
- [ ] **Task 1: Component Creation**
    - Create a reusable `BookingButton` component or update existing buttons to be consistent.
- [ ] **Task 2: Hero Section Integration**
    - Update Hero CTA to point to the booking link.
- [ ] **Task 3: Contact Section Integration**
    - Update Contact section to include the direct booking panel/button.
- [ ] **Task 4: Verification**
    - Add tests to ensure buttons have correct `href` and `target="_blank"`.
    - Run `npm run build` to ensure no regressions.

---
**Verification Criteria:**
- Buttons labeled "Book a Call" or "View Our Work" (or similar) point to the correct Cal.com URL.
- All links open in a new tab with `rel="noopener"`.
- Responsive design remains intact.
