# Weekend Lab 2: Build the Onboarding Model-Driven App + External Candidate Portal

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Weekend Capstone Lab)  
**Estimated Time:** 4 Hours  
**Goal:** Assemble and test the complete Converged Application (Model-Driven App + Custom Page + BPF + Power Fx Command + JS Validation) alongside your secured Power Pages Candidate Portal.

---

## Lab Architecture Checklist

### 1. Model-Driven App (`Employee Onboarding Hub`)
- [ ] **Site Map:** Two Areas (`HR Onboarding` + `IT & Admin`) with `HR Operations Dashboard` as landing page
- [ ] **Forms:** `New Hire` 3-tab Main Form + `Department Summary Quick View` + `Onboarding Task` Quick Create
- [ ] **Views & Charts:** `Starting This Month`, `My Overdue Tasks`, customized `New Hire` Lookup View, 2 Charts
- [ ] **BPF:** `New Hire Onboarding Process` (`Pre-boarding` → `Day 1 Orientation` → Conditional Branch for `Contractor` vs. `30-Day Check-in`)
- [ ] **Modern Commanding:** `Mark Ready for Day 1` Power Fx button (visible only when `Status = Pre-boarding`)
- [ ] **Custom Page:** `Quick Equipment Wizard` bulk-creating Laptop, Badge, and Headset requests
- [ ] **Client Script:** `obh_newhire_form.js` blocking `@gmail.com` / `@yahoo.com` on save

### 2. Power Pages (`Candidate Pre-Boarding Portal`)
- [ ] Dedicated `Portal Equipment Form` (no internal HR/Salary fields exposed)
- [ ] Page permissions restricted to `Authenticated Users` / `External Candidate`
- [ ] Table Permission scoped to `Contact` (never `Global` Read for `Anonymous Users`)

---

## End-to-End Verification Script (Run All 5 Scenarios)

1. **Client Validation Test:** In the Model-Driven App, try creating a `New Hire` with `candidate@gmail.com`. Confirm `obh_newhire_form.js` blocks the save with a red banner. Save with `candidate@contoso.com` instead.
2. **Quick View & Quick Create Test:** Open the new record, verify `Department` Cost Center displays in the Quick View box, and add 2 `Onboarding Tasks` using Quick Create.
3. **Command Bar & BPF Test:** Click `Mark Ready for Day 1` in the Command Bar → verify Status changes to `Day 1` and button disappears. Advance the BPF stage and switch `Employment Type` to `Contractor` to verify branching.
4. **Custom Page Wizard Test:** Open `Quick Equipment Wizard` in `IT & Admin`, select your New Hire, check Laptop + Badge, click **Provision**, and confirm 2 rows appear in `Equipment Requests`.
5. **External Portal Security Test:** Open your Power Pages URL in an **Incognito** window. Confirm unauthenticated visitors are prompted to sign in rather than seeing internal records.

---

## Ready for Topic 3?
You now have a complete **Converged Enterprise App + External Portal** running on one Dataverse database. Next up: **Topic 3 — Copilot Studio & AI Agents** (grounding an AI Assistant on SharePoint HR policies + Dataverse actions).
