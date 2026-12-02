# Day 44: CI/CD with GitHub Actions / Azure DevOps

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Enterprise ALM uses GitHub Actions (`microsoft/powerplatform-actions`) or Azure DevOps Power Platform Build Tools with an Entra ID Service Principal (Application User) to export, unpack XML/YAML into Git, pack as Managed, and deploy across environments.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Git becomes the single source of truth—even for low-code! Unpacking solutions lets senior devs review diffs in Pull Requests.

## 2. Hands-On Practice Task (45–60 mins)

1. Create an Entra ID App Registration (Service Principal) and add it as an Application User with System Administrator role in Dev/Test.
2. Author a GitHub Actions workflow `.github/workflows/export-solution.yml` that authenticates with Service Principal, exports `EmployeeOnboardingHub`, unpacks it with `pac solution unpack`, and commits to Git.
3. Author a second workflow to pack Managed and deploy to Test.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why should CI/CD pipelines authenticate to Dataverse using a Service Principal instead of a human user's username/password?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Human accounts have MFA, password expiration, and break when an employee leaves. A Service Principal (Application User) supports non-interactive OAuth2/Federated Credentials, granular Dataverse security roles, and uninterrupted automation.

</details>

## 4. Quick Self-Check

- **Why run `solution unpack` before committing to Git?**  
  *Answer:* A `.zip` file is binary and un-diffable; unpacking extracts readable XML/JSON/YAML for PR reviews.
- **What is the GitHub Actions official repo for Power Platform?**  
  *Answer:* microsoft/powerplatform-actions.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
