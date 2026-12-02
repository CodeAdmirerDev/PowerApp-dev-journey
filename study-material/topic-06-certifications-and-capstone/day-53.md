# Day 53: PL-600 Drill 1 — Solution Architect Discovery, Fit-Gap & NFRs

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 11)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 52 completed

---

## 1. Concept Guide (Exam & Architect Essentials)

### Thinking Like a PL-600 Solution Architect
PL-600 is **not** a "where do I click?" exam—it tests **architectural judgment**:
1. **Envisioning & Non-Functional Requirements (NFRs):** Before picking Canvas vs. Model-Driven or Power Automate vs. Logic Apps, always clarify:
   - **Data Volume & Growth** (5,000 rows vs. 5,000,000 rows)
   - **User Personas & Licensing** (Internal licensed staff vs. External anonymous/authenticated users)
   - **Security & Compliance** (GDPR, HIPAA, Audit retention, Column-Level Security)
   - **Integration Latency & Throughput** (Real-time sync vs. nightly batch)
2. **Fit-Gap Analysis (Microsoft's Golden Hierarchy):**
   - **1st Choice (Fit):** Out-of-the-box Model-Driven / Dataverse / Dynamics 365 features.
   - **2nd Choice (Configure):** Low-code configuration (Business Rules, BPF, Power Fx Commanding, Power Automate).
   - **3rd Choice (Extend — Gap):** Pro-code ONLY when Fit/Configure cannot meet the NFR (Custom Pages, PCF, Azure Functions, C# Plugins).

---

## 2. Common Exam Traps to Avoid

1. **Recommending custom C# Plugins or Canvas Apps when a standard Business Rule or Model-Driven View already solves the requirement:** PL-600 always rewards the **lowest-maintenance, out-of-the-box** solution that satisfies all NFRs.
2. **Ignoring licensing impact in case studies:** Check whether users are internal (Power Apps Premium) or external (Power Pages capacity).

---

## 3. Hands-On Practice (45–60 mins)

### Task: Write a 1-Page Fit-Gap & NFR Summary for `EmployeeOnboardingHub`
1. Take 25 questions from Microsoft Learn's [PL-600 Practice Assessment](https://learn.microsoft.com/en-us/credentials/certifications/power-platform-solution-architect-expert/).
2. Write a concise **Fit-Gap & NFR Document** (in your notes or `docs/`) for your Capstone:
   - **NFRs:** 500 concurrent hires/month, 7-year audit trail, PII/Salary restricted to HR Comp Admins, external candidate pre-boarding access.
   - **Fit (OOTB):** Model-Driven App grids, Excel export, Auditing, Quick Create/Quick View.
   - **Configure (Low-Code):** `obh_` Dataverse schema, Alternate Keys, Rollups, BPF with Contractor branch, Power Fx Command Bar, Copilot Studio + SharePoint Knowledge.
   - **Extend (Pro-Code):** `obh_newhire_form.js` email validation, `GenerateITProfile` Azure Function, `OnboardingStepper` PCF.

**Expected Outcome:** You can translate vague business requests into structured NFRs and Fit-Gap decisions.

---

## 4. Quick Self-Check

1. **What is the primary goal of a Fit-Gap Analysis?**  
   *Answer:* Maximize out-of-the-box and low-code fit before approving expensive, high-maintenance pro-code extensions.
2. **Name 4 critical NFRs every Solution Architect clarifies during discovery.**  
   *Answer:* Data volume/growth, security/compliance, licensing/user personas, and integration latency/throughput.

---

## 5. Senior Interview Q&A

**Q:** *A stakeholder demands a pixel-perfect Canvas App for 5,000 internal HR cases/day with complex 12-tab forms. How do you push back as a Solution Architect?*

> **Model Answer:**  
> "I acknowledge their UX goal, then explain the 3-year maintenance debt, accessibility risk, and performance overhead of a 12-tab Canvas App. I propose a **Converged App**: a **Model-Driven App** for 90% of the structured forms, views, and BPF stages, paired with 1–2 embedded **Custom Pages** where bespoke visual UX genuinely adds value."
