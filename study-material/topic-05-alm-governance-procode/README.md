# Topic 5: ALM, Governance & Pro-Code (Weeks 9–10 · Days 41–50 + Weekend Lab 5)

**Level:** Beginner (From Scratch) → Enterprise ALM & Governance Architect  
**Duration:** 2 Weeks (1.5–2 hours/weekday + 4-hour Weekend Lab)  
**Prerequisites:** [Topics 1–4](../README.md) completed (`EmployeeOnboardingHub` Unmanaged Solution built in Dev)  
**Capstone Milestone:** Package `EmployeeOnboardingHub` with **Environment Variables & Connection References**, unpack it into **Git** using `pac CLI`, and deploy it as a **Managed Solution** from **Dev → Test → Prod** with DLP & CoE governance.

---

## Why This Topic Matters (What Separates Senior Architects from Makers)

Any maker can build an app in one environment. Enterprises hire **Senior Architects & Tech Leads** to answer:
- *"How do we deploy safely from Dev → Test → Prod without breaking production connections or overwriting changes?"*
- *"How do we stop 500 citizen makers from leaking HR data to personal Gmail or Dropbox?"*
- *"What happens when an employee who owns 15 critical flows leaves the company?"*
- *"How do we extend Power Platform with TypeScript/React (PCF) and SPFx + Graph API when low-code hits a wall?"*

---

## How to Prepare Before Starting Day 41

1. **Install Power Platform CLI (`pac CLI`) on Windows (10 mins):**
   - Run `winget install Microsoft.PowerAppsCLI` in PowerShell (or install the **Power Platform Tools** extension in VS Code).
   - Verify with `pac help` in a new terminal.
2. **Prepare a Second Environment for Deployment Practice (10 mins):**
   - In [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com) or Developer Plan, ensure you have a **Target (Test)** Developer/Sandbox environment alongside your **Dev** environment.
3. **Optional Pro-Code Tools (for Days 49–50):**
   - **Node.js (LTS)** + **VS Code** for scaffolding a sample **PCF** control (`pac pcf init`).

---

## 2-Week Schedule

| Day | Focus Area | Capstone Deliverable |
|---|---|---|
| [Day 41](./day-41.md) | Solution Architecture (Managed vs. Unmanaged & Layers) | Solution Layer inspection + Dual Export |
| [Day 42](./day-42.md) | Environment Variables & Connection References | Parameterized SharePoint URL + Connection References |
| [Day 43](./day-43.md) | Power Platform Pipelines (Dev → Test → Prod) | Native governed deployment pipeline |
| [Day 44](./day-44.md) | CI/CD with GitHub Actions & Azure DevOps | Service Principal + `.github/workflows/export-solution.yml` |
| [Day 45](./day-45.md) | Environment Strategy (Default, Dev, Sandbox, Prod) | Enterprise Environment & Backup Strategy |
| [Day 46](./day-46.md) | DLP Policies (Business, Non-Business, Blocked) | Strict HR Production DLP Policy + Endpoint Filtering |
| [Day 47](./day-47.md) | CoE (Center of Excellence) Starter Kit | Orphaned Flow & Offboarding Governance design |
| [Day 48](./day-48.md) | Power Platform CLI (`pac CLI`) | `pac auth` + `pac solution export/unpack` into Git |
| [Day 49](./day-49.md) | PCF (Power Apps Component Framework — TypeScript/React) | Scaffolded `OnboardingStepper` React PCF control |
| [Day 50](./day-50.md) | SPFx Refresher & Microsoft Graph API | Hybrid SPFx Intranet + Graph Offboarding endpoints |
| [Weekend Lab 5](./weekend-lab-5.md) | Managed Solution Package + Dev → Test → Prod Release | Clean Solution Checker, Git unpacked source, Managed deploy |

---

## Topic 5 Mastery Checklist

- [ ] You **never** deploy Unmanaged Solutions to Test/Prod or make direct hotfixes in Prod (creating Active unmanaged layers).
- [ ] Every URL, site, and connector in your solution uses **Environment Variables** and **Connection References**.
- [ ] You know how to authenticate CI/CD with a **Service Principal** (Application User) instead of a human account.
- [ ] You can design a **DLP Policy** preventing `Business` connectors (Dataverse) from talking to `Non-Business` connectors.
- [ ] You can export and unpack a Dataverse solution into readable Git source using `pac CLI`.
