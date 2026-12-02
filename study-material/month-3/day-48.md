# Day 48: Power Platform CLI (`pac CLI`)

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

The `pac` CLI is the pro-developer command-line tool for Power Platform: authenticating (`pac auth`), exporting/unpacking/packing solutions (`pac solution`), managing PCF controls (`pac pcf`), and deploying portals (`pac paportal`).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> If you use Git and VS Code, `pac CLI` is your daily driver—turning manual browser clicks into repeatable terminal scripts.

## 2. Hands-On Practice Task (45–60 mins)

1. Install Power Platform CLI (`winget install Microsoft.PowerAppsCLI` or VS Code Power Platform Tools extension).
2. Run `pac auth create` to connect to your Dev environment and `pac org who` to verify.
3. Export and unpack your `EmployeeOnboardingHub` solution locally into a `solutions/` folder in your Git repo.

## 3. Senior Interview Q&A (15 mins)

**Question:** Name 4 `pac` CLI commands you use in a typical pro-code Power Platform workflow.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

`pac auth create` (authenticate), `pac solution export` (download solution), `pac solution unpack` (extract to source-controllable files), and `pac solution pack` / `pac solution import` (build and deploy).

</details>

## 4. Quick Self-Check

- **Which `pac` command lists your saved environment connections?**  
  *Answer:* pac auth list.
- **Which `pac` command converts an unpacked folder back into a `.zip` solution?**  
  *Answer:* pac solution pack.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
