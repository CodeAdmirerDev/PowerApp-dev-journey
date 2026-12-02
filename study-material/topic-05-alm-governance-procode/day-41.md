# Day 41: Solution Architecture (Managed vs. Unmanaged & Solution Layers)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 9)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Topics 1–4 completed (`EmployeeOnboardingHub` Unmanaged Solution in Dev)

---

## 1. Concept Guide (From Scratch)

### Unmanaged vs. Managed Solutions (The #1 ALM Rule)
| Solution Type | Where It Lives | How It Behaves |
|---|---|---|
| **Unmanaged** | **Dev** environment only | Components are editable. Deleting the solution only deletes the *folder*, leaving tables/apps behind. |
| **Managed** | **Test, UAT, Prod** | Components are locked against ad-hoc edits. Upgrading overwrites cleanly, and **deleting the Managed Solution cleanly uninstalls** everything it added! |

### Understanding Solution Layers (Why Prod Edits Break ALM)
Dataverse stacks customizations like transparent sheets of glass—**top layer wins**:
1. **Bottom:** Microsoft Base System Layer
2. **Middle:** Managed Solution Layers (`v1.0.0.0`, `v1.1.0.0`)
3. **Top (DANGER in Prod):** **Active (Unmanaged) Layer**

If someone edits a form or flow directly in **Production**, Dataverse creates an **Active Unmanaged Layer** on top. When your CI/CD pipeline later deploys `v1.1.0.0` (Managed), **users won't see the update** because the Active unmanaged layer sits on top and wins!

---

## 2. Common Beginner Mistakes to Avoid

1. **Exporting and importing Unmanaged Solutions into Production:** Leaves Production in a messy Active layer with no rollback/uninstall path.
2. **Making a "quick 2-minute fix" directly in Production:** Creates an Active unmanaged layer that blocks future Managed deployments.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Inspect Solution Layers & Perform Dual Export
1. Open [make.powerapps.com](https://make.powerapps.com) → **Solutions → Employee Onboarding Hub**.
2. Click **Tables → New Hire → Forms → Information (Main)** → click **`...` → Advanced → See solution layers**.
   - Observe the stack: `System` at the bottom, and `Active (Unmanaged)` at the top (expected in Dev!).
3. Click **Publish all customizations** in the Solution toolbar.
4. Click **Overview → Export solution**:
   - Run **Publish all changes** and **Check for issues** (Solution Checker).
   - First, export as **Managed** (`EmployeeOnboardingHub_1_0_0_0_managed.zip`).
   - Second, export as **Unmanaged** (`EmployeeOnboardingHub_1_0_0_0.zip`) for backup/source control.

**Expected Outcome:** You have inspected Solution Layers and generated both Managed (for Test/Prod) and Unmanaged (for Git backup) solution ZIPs.

---

## 4. Quick Self-Check

1. **Which solution type should be deployed to Test and Production?**  
   *Answer:* **Managed Solutions**.
2. **What happens if you delete a Managed Solution from a Test environment?**  
   *Answer:* All components (tables, forms, apps, flows) and data introduced exclusively by that solution are cleanly uninstalled.

---

## 5. Senior Interview Q&A

**Q:** *Someone made a quick hotfix directly in Production on a Managed Solution form. Later, your CI/CD pipeline deploys an updated Managed Solution, and the changes don't appear. Why, and how do you fix it?*

> **Model Answer:**  
> "Editing directly in Production created an **Active (Unmanaged) layer** at the top of the solution stack, and unmanaged layers always override managed layers below them. To fix it, open **See solution layers** on that component in Production, click **Remove active customizations** (after ensuring the fix is replicated in Dev), and re-deploy the Managed Solution."
