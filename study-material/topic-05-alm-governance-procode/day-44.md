# Day 44: CI/CD with GitHub Actions & Azure DevOps

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 9)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 43 completed; GitHub account (`CodeAdmirerDev`)

---

## 1. Concept Guide (From Scratch)

### Why Unpack Solutions into Git?
A solution `.zip` file is a binary archive—Git cannot show you line-by-line what changed in a Power Automate flow or form. Enterprise CI/CD pipelines (`microsoft/powerplatform-actions` on GitHub or *Power Platform Build Tools* in Azure DevOps) automate two workflows:
1. **Export & Unpack (Dev → Git):** Authenticates using an **Entra ID Service Principal (Application User)**, exports the Unmanaged Solution, runs **unpack** to extract readable XML/JSON/YAML files, and opens a Pull Request in Git!
2. **Pack & Deploy (Git → Test/Prod):** Packs the source files into a **Managed Solution** `.zip` and imports it into Test/Prod using a `deploymentSettings.json` file for Environment Variables & Connection References.

### Why Service Principals Are Mandatory
Never put a human developer's username/password in CI/CD! Human accounts have **MFA**, password expiration, and break when someone leaves. A **Service Principal** (Entra ID App Registration added as a Dataverse **Application User** with `System Administrator` role) authenticates non-interactively via OAuth 2.0 or Federated Workload Identity.

---

## 2. Common Beginner Mistakes to Avoid

1. **Committing raw `.zip` files to Git without unpacking:** You lose diffing, merge-conflict resolution, and PR code reviews.
2. **Forgetting to add the Entra ID App Registration as an `Application User` inside Power Platform Admin Center:** Creating the App in Azure Portal alone does not grant it access to Dataverse!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Author a GitHub Actions Export-and-Unpack Workflow
1. Review the official [`microsoft/powerplatform-actions`](https://github.com/microsoft/powerplatform-actions) workflow pattern.
2. In your `PowerApp-dev-journey` repo (or a dedicated `alm-demo/` folder), inspect or create a reference workflow `.github/workflows/export-solution.yml`:
   ```yaml
   name: Export and Unpack Dataverse Solution
   on:
     workflow_dispatch:

   jobs:
     export:
       runs-on: windows-latest
       steps:
         - uses: actions/checkout@v4
         - name: Export Solution from Dev
           uses: microsoft/powerplatform-actions/export-solution@v1
           with:
             environment-url: ${{ secrets.DEV_ENV_URL }}
             app-id: ${{ secrets.APP_ID }}
             client-secret: ${{ secrets.CLIENT_SECRET }}
             tenant-id: ${{ secrets.TENANT_ID }}
             solution-name: EmployeeOnboardingHub
             managed: false
             solution-output-file: out/EmployeeOnboardingHub.zip
         - name: Unpack Solution
           uses: microsoft/powerplatform-actions/unpack-solution@v1
           with:
             solution-file: out/EmployeeOnboardingHub.zip
             solution-folder: solutions/EmployeeOnboardingHub
             solution-type: Unmanaged
   ```
3. Note how `CLIENT_SECRET` and `APP_ID` live in **GitHub Repository Secrets**, never hardcoded in YAML!

**Expected Outcome:** You have a production-grade GitHub Actions CI/CD blueprint ready to connect to any Entra ID Service Principal.

---

## 4. Quick Self-Check

1. **Why do CI/CD pipelines use an Entra ID Service Principal instead of a human user account?**  
   *Answer:* Service Principals avoid MFA prompts, don't expire with employee turnover, and support least-privilege Application User roles.
2. **Why run `unpack-solution` before committing to Git?**  
   *Answer:* So solution components become readable text/XML/JSON files that support Git diffs and Pull Request reviews.

---

## 5. Senior Interview Q&A

**Q:** *Walk me through how an enterprise Power Platform CI/CD pipeline promotes changes from Dev to Production using Git.*

> **Model Answer:**  
> "Developers build in Dev inside an Unmanaged Solution. A pipeline authenticates via a Service Principal, exports the Unmanaged Solution, runs `unpack-solution` into a feature branch, and opens a PR. Once reviewed and merged to `main`, a release pipeline runs `pack-solution` as **Managed**, applies environment-specific `deploymentSettings.json` (Environment Variables & Connection References), runs Solution Checker, and imports into Test, then Prod after approval."
