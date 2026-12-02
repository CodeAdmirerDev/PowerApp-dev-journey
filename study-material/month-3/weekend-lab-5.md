# Weekend Lab 5: Package as Managed Solution & Deploy Dev → Test → Prod

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 4 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Execute a complete enterprise ALM release: parameterize all URLs/connections, export and unpack via `pac CLI` into Git, and deploy as a Managed Solution to Test/Prod via Power Platform Pipelines or GitHub Actions.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You have officially crossed from 'app maker' to 'Enterprise ALM Architect'—your entire Onboarding Hub is version-controlled, environment-agnostic, and deployable with zero manual clicks in Prod.

## 2. Hands-On Practice Task (4 Hours)

1. Run Solution Checker in Dev and resolve any High/Critical warnings.
2. Verify all Environment Variables have empty Current Values and all flows use Connection References.
3. Use `pac solution export` + `pac solution unpack` to commit the full solution source to your GitHub repo.
4. Deploy the Managed Solution to your Test environment via Power Platform Pipelines (or `pac solution import` / GitHub Action).
5. Verify in Test that Solution Layers show ONLY Managed layers (no Active unmanaged layer) and test the end-to-end app.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you prove to an enterprise security team that your Power Platform solution is production-ready?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Show clean Solution Checker results, Managed-only layers in Test/Prod, parameterized Environment Variables & Key Vault secrets, Service Principal Connection References, DLP compliance, and Git-tracked unpacked source code.

</details>

## 4. Quick Self-Check

- **Did Solution Checker pass with zero Critical errors?**  
  *Answer:* Verify in Solutions -> Solution Checker.
- **Is your unpacked solution committed to GitHub?**  
  *Answer:* Check `git status` and GitHub repo.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
