# Day 43: Power Platform Pipelines (Automated Dev → Test → Prod)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 9)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 42 completed + 2 environments (Dev + Test)

---

## 1. Concept Guide (From Scratch)

### Native In-Product ALM Without YAML
Previously, automated Power Platform deployments required setting up Azure DevOps or GitHub Actions YAML pipelines. Now, Microsoft provides **Power Platform Pipelines** natively inside `make.powerapps.com`:
- Makers click **Deploy here** inside the Solutions UI.
- The Pipeline automatically:
  1. Exports the Solution from **Dev** as **Managed**.
  2. Prompts for (or reuses) **Environment Variables** and **Connection References** for **Test**.
  3. Imports into **Test** and records full deployment history & version numbers!

### Pipelines vs. GitHub Actions / Azure DevOps (Architect Choice)
- **Power Platform Pipelines:** Best for fast, governed low-code promotion (Dev → Test → Prod) with minimal DevOps setup. *(Requires target environments to be **Managed Environments**.)*
- **GitHub Actions / Azure DevOps:** Best when you need **Git source control** (unpacked XML/YAML diffs), Pull Request code reviews, automated tests, or pro-code PCF/Plugin builds.

---

## 2. Common Beginner Mistakes to Avoid

1. **Forgetting to enable `Managed Environments` on target Test/Prod environments:** Native Power Platform Pipelines require target environments to be Managed Environments (which requires Premium/Standalone licensing in production tenants).
2. **Deploying directly from Dev to Prod without a Test/UAT stage:** Always enforce at least `Dev → Test → Prod`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Configure & Test a Power Platform Pipeline (or Managed Import)
1. In `make.powerapps.com`, open **Solutions → Employee Onboarding Hub → Pipelines** (left-hand tab inside the Solution).
2. Review the Pipeline setup (Host environment + Development environment + Target Test/Prod stages).
   - *If your Developer Plan tenant allows creating a Pipeline:* Link your Dev environment and Test environment as a 2-stage pipeline (`Deploy to Test`), click **Deploy here**, bind your Environment Variables & Connection References, and run the deployment!
   - *If Managed Environments aren't enabled in your free Developer tenant:* Switch to your second Developer (`Test`) environment → **Solutions → Import solution** → upload your **Managed** `.zip` from Day 41 and step through the Connection Reference + Environment Variable prompts manually to experience the exact same target-binding flow!
3. Open the **Test** environment and verify `EmployeeOnboardingHub` appears as **Managed** (with the lock icon!).

**Expected Outcome:** You have deployed `EmployeeOnboardingHub` as a Managed Solution into a separate `Test` environment with bound Environment Variables and Connection References.

---

## 4. Quick Self-Check

1. **Does a Power Platform Pipeline deploy Unmanaged or Managed solutions to Test and Prod?**  
   *Answer:* **Managed Solutions**.
2. **What environment setting is required on target environments for native Power Platform Pipelines?**  
   *Answer:* **Managed Environments**.

---

## 5. Senior Interview Q&A

**Q:** *When would you recommend native Power Platform Pipelines vs. Azure DevOps / GitHub Actions?*

> **Model Answer:**  
> "Recommend **Power Platform Pipelines** for citizen/low-code teams that need governed 1-click Dev → Test → Prod promotion without maintaining YAML or Git repos. Recommend **GitHub Actions / Azure DevOps** when the team needs Git as the single source of truth (unpacked solutions), Pull Request peer reviews, automated Playwright/unit testing, or pro-code PCF/C# Plugin compilation."
