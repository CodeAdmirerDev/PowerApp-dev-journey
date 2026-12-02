# Day 47: CoE (Center of Excellence) Starter Kit

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 10)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 46 completed

---

## 1. Concept Guide (From Scratch)

### Why Enterprise Tenants Need the CoE Starter Kit
When an organization has 50 environments and 2,000 apps/flows, the default Admin Center isn't enough. Microsoft's **Center of Excellence (CoE) Starter Kit** is a free, open-source suite of Dataverse solutions, Power Automate flows, and Power BI dashboards that gives your Platform Team **complete visibility and automated governance**.

### The 3 Core Pillars of CoE
1. **Core Components (Inventory):** Nightly syncs every Environment, App, Flow, Connector, and Maker across the entire tenant into a central Dataverse database + **Power BI CoE Dashboard**.
2. **Governance Components:**
   - **Orphaned Object Detection:** Finds apps/flows whose owner has left the company (disabled in Entra ID) and alerts admins/managers to reassign them!
   - **Inactivity Archiving:** Flags apps/flows unused for 90+ days and asks makers to justify or archive them.
   - **Developer Compliance Center:** Prompts makers of high-usage apps to submit business justification & risk ratings.
3. **Nurture Components:** Automates welcome emails for new makers and showcases internal templates.

---

## 2. Common Beginner Mistakes to Avoid

1. **Installing the CoE Starter Kit inside the `Default` environment:** Always install CoE into a **dedicated Governance Production environment** with Dataverse capacity.
2. **Ignoring Orphaned Flows during employee offboarding:** Connects directly back to our Capstone! When HR marks someone `Offboarding`, IT should check CoE for any flows they own!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Design the "Offboarding → Orphaned Flow" Governance Integration
1. Review the [Microsoft CoE Starter Kit documentation](https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit) architecture (Core, Governance, Nurture).
2. Design a governance extension connecting your **Employee Onboarding & Offboarding Hub** to CoE:
   - When `New Hire.Status` changes to **`Offboarding`**:
   - Query the CoE Dataverse tables (`admin_app`, `admin_flow`) filtered by `Owner Email = New Hire.Employee Email`.
   - If the departing employee owns any **Production** apps or flows, automatically create an **Onboarding/Offboarding Task** assigned to IT Governance: *"Reassign [Flow Name] before Last Working Day!"*
3. Document the top 5 KPIs you would present to a CIO on the **CoE Power BI Dashboard** (Total Active Makers, Orphaned Flows Count, Top Connectors Used, Apps Using Premium/Custom Connectors, Inactive Apps Archived).

**Expected Outcome:** You understand how CoE automates tenant-wide inventory, orphaned-resource recovery, and compliance at scale.

---

## 4. Quick Self-Check

1. **Where does the CoE Starter Kit store its tenant-wide inventory of apps and flows?**  
   *Answer:* In Dataverse tables inside a dedicated Governance environment.
2. **What is an "orphaned" flow in Power Platform governance?**  
   *Answer:* A flow whose owner has left the organization (account disabled/deleted in Entra ID).

---

## 5. Senior Interview Q&A

**Q:** *An employee who built 12 critical Power Automate flows leaves the company. How does the CoE Starter Kit help prevent business disruption?*

> **Model Answer:**  
> "CoE's Governance sync detects when a maker's Entra ID account is disabled/deleted, flags all apps and flows they own as **Orphaned**, notifies the Power Platform Admin and their manager, and provides the **Set Flow Permissions / App Permissions** admin apps to reassign ownership—ideally migrating production flows to Service Principal Connection References."
