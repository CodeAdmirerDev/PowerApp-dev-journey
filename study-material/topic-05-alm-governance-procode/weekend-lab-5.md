# Weekend Lab 5: Package as Managed Solution & Deploy Dev → Test → Prod

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Weekend Capstone Lab)  
**Estimated Time:** 4 Hours  
**Goal:** Execute a complete, repeatable enterprise ALM release of `EmployeeOnboardingHub`—from Solution Checker & `pac CLI` Git unpack to a **Managed Solution** deployment in a target Test environment.

---

## Lab Architecture Checklist

- [ ] **Solution Checker:** Run Solution Checker in Dev; **0 Critical / High** issues
- [ ] **Parameterization:** All Environment Variables have **Current Values removed** from the solution; all flows use named **Connection References**
- [ ] **Git Source Control:** `EmployeeOnboardingHub` unpacked into `solutions/EmployeeOnboardingHub/` via `pac solution unpack` and committed to Git
- [ ] **Managed Deployment:** Deployed to a separate **Test** environment as a **Managed Solution** (via Power Platform Pipelines or `pac solution import`)
- [ ] **Layer Verification:** Target Test environment shows **Managed** layers only—**zero Active unmanaged layers**
- [ ] **Governance Design:** Strict DLP Policy (`Business` vs. `Blocked`) + CoE Orphaned Flow offboarding runbook documented

---

## End-to-End Verification Script (Run All 5 Checks)

1. **Run Solution Checker:** In Dev → **Solutions → Employee Onboarding Hub → Solution checker → Run**. Fix any flagged High warnings (e.g., missing `ExecutionContext` or unsafe JS).
2. **Verify `pac CLI` Pack/Unpack Round-Trip:**
   ```powershell
   pac solution pack --zipfile tmp-export\TestManaged.zip --folder solutions\EmployeeOnboardingHub --packagetype Managed
   ```
3. **Deploy to Test:** Import `TestManaged.zip` (or run your Power Platform Pipeline) into your **Test** environment, binding Connection References and Environment Variables at import time.
4. **Verify Managed Lock in Test:** Open `New Hire` Main Form in **Test** → confirm it is **read-only / Managed** and **See solution layers** shows NO Active unmanaged layer.
5. **Smoke Test in Test:** Play the `Employee Onboarding Hub` Model-Driven App in **Test**, create a `New Hire`, and verify Business Rules, BPF, and Power Fx Command button work identically to Dev!

---

## Ready for Topic 6 (Final 2 Weeks)?
You have mastered **Enterprise ALM, Governance, DLP, CoE, `pac CLI`, PCF, and SPFx**. Next up: **Topic 6 — PL-400 / PL-600 Certification Drills & Capstone Portfolio Polish (Days 51–60)**!
