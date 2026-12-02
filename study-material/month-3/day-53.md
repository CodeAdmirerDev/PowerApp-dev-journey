# Day 53: PL-600 Mock Drill: Solution Architect Discovery & Envisioning

**Track:** Month 3 · Phase 6: Certification & Capstone Polish (Days 51–60)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

PL-600 (Solution Architect) is NOT about clicking buttons—it's about requirements gathering, Fit-Gap analysis, licensing optimization, data migration strategy, and identifying non-functional requirements (NFRs: volume, concurrency, compliance).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Stop jumping straight to 'I'll build a Canvas App.' Architects ask about data volume, external users, licensing budget, compliance (GDPR/HIPAA), and 3-year TCO first.

## 2. Hands-On Practice Task (45–60 mins)

1. Take a 25-question PL-600 Architecture assessment on MS Learn.
2. Write a 1-page Fit-Gap Analysis for your Employee Onboarding Hub (Out-of-the-box Model-Driven vs. Configured BPF/Business Rules vs. Custom Page/Azure Function).
3. Identify 5 NFRs (e.g., 500 concurrent hires/month, 7-year audit retention, SOC2 field security).

## 3. Senior Interview Q&A (15 mins)

**Question:** A stakeholder demands a pixel-perfect Canvas App for 5,000 internal HR cases/day with complex 12-tab forms. How do you push back as an Architect?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Explain that a 12-tab Canvas App creates massive formula maintenance debt, accessibility risks, and slow load times. Recommend a Model-Driven App for 90% of the structured tabs and embed 1–2 Custom Pages only where bespoke UX is genuinely needed.

</details>

## 4. Quick Self-Check

- **What is the goal of a Fit-Gap Analysis?**  
  *Answer:* Maximize out-of-the-box/low-code fit before approving expensive pro-code customizations.
- **Name 3 critical NFRs every Architect must clarify upfront.**  
  *Answer:* Data volume/growth, security/compliance, and integration latency/throughput.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
