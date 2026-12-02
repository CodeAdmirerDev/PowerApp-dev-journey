# Day 45: Environment Strategy (Default, Developer, Sandbox, Production)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 9)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 44 completed

---

## 1. Concept Guide (From Scratch)

### Designing a Tenant-Wide Environment Strategy
Without an Environment Strategy, 500 employees build random apps and flows inside the **Default** environment—creating security leaks, broken flows, and zero visibility.

Architects classify environments into 4 clear tiers:

| Environment Tier | Purpose | Who Has Maker Access? | Backup & Governance |
|---|---|---|---|
| **Default** | Personal M365 productivity only | All tenant users | Renamed `"Personal Productivity"`; strict DLP (M365/Teams/SharePoint only; block HTTP/SQL/Custom!) |
| **Developer** | Individual maker sandboxes | 1 Developer per env | Auto-reclaimed if inactive; free via Developer Plan |
| **Shared Dev / Test (Sandbox)** | Team project Dev & UAT | Project Devs (Dev); Testers (Test) | 7-day automated backups; reset/copy supported |
| **Production** | Live enterprise workloads | **Nobody** (ALM Service Principal only!) | **28-day** automated daily backups; Managed Solutions only |

### Environment Routing (Managed Environments)
With **Environment Routing** enabled, whenever a new maker visits `make.powerapps.com`, Power Platform automatically creates and routes them into their own **Developer** environment instead of polluting `Default`!

---

## 2. Common Beginner Mistakes to Avoid

1. **Granting `System Administrator` in Production to 10 developers:** Only a tiny break-glass admin group and the ALM Service Principal should have Admin in Prod.
2. **Leaving `Default` wide open with HTTP and SQL connectors:** Always lock down `Default` with a restrictive DLP policy first!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Draft the Enterprise Environment Strategy for `EmployeeOnboardingHub`
1. Open [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com) → **Environments** and inspect the **Type** (`Developer`, `Default`, `Sandbox`, `Production`), **Region**, and **Backups** tab on your Dev environment.
2. In your notes (or `docs/`), document the 4-tier Environment Strategy for a 2,000-employee rollout of `EmployeeOnboardingHub`:
   - `Default` ("Personal Productivity"): Strict M365-only DLP.
   - `OBH - Dev` (Sandbox): Unmanaged Solution development.
   - `OBH - Test` (Sandbox): Managed Solution + UAT with HR/IT leads.
   - `OBH - Prod` (Production): Managed Solution only, 28-day backups, Service Principal deployments.

**Expected Outcome:** You can design and defend an enterprise Environment Strategy covering isolation, backups, access control, and Environment Routing.

---

## 4. Quick Self-Check

1. **Which environment type retains automated daily backups for up to 28 days?**  
   *Answer:* **Production** environments (Sandbox retains 7 days).
2. **Who should deploy solutions into Production?**  
   *Answer:* An automated **ALM Service Principal**, not everyday developers clicking manually.

---

## 5. Senior Interview Q&A

**Q:** *How should an organization govern the `Default` environment?*

> **Model Answer:**  
> "Rename it to `Personal Productivity`, apply a strict DLP policy allowing only standard M365 connectors (SharePoint, Teams, Outlook) while blocking HTTP, SQL, and Custom Connectors, enable **Environment Routing** so new makers get personal Developer sandboxes, and move all departmental/enterprise apps into dedicated Dev → Test → Prod environments."
