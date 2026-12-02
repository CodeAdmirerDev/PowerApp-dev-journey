# Day 48: Power Platform CLI (`pac CLI`)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 10)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** `pac CLI` installed (`winget install Microsoft.PowerAppsCLI`)

---

## 1. Concept Guide (From Scratch)

### Why Pro Developers Use `pac CLI`
Clicking **Export → Next → Next → Download → Unzip** in a browser gets old fast—and can't be automated in a terminal. The **Microsoft Power Platform CLI (`pac`)** lets you control environments, solutions, PCF controls, and Power Pages straight from PowerShell or VS Code:

- `pac auth create` → Sign in and save an environment profile.
- `pac auth list` / `pac auth select` → Switch between Dev and Test environments.
- `pac org who` → Confirm which Dataverse environment you're currently targeting.
- `pac solution export` → Download Managed or Unmanaged `.zip`.
- `pac solution unpack` → Extract `.zip` into readable XML/JSON/YAML for Git.
- `pac solution pack` → Rebuild a `.zip` from your Git folder.
- `pac solution import` → Deploy `.zip` to a target environment.

---

## 2. Common Beginner Mistakes to Avoid

1. **Running `pac solution import` without checking `pac org who` first:** Always verify which environment is active (`Dev` vs. `Test`) before importing or deleting!
2. **Not committing unpacked solution files to Git:** Always unpack with `--packagetype Both` (or `Unmanaged`) into a `solutions/` folder so Git tracks clean diffs.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Export & Unpack `EmployeeOnboardingHub` into Git Using `pac CLI`
1. Open **PowerShell** in `C:\Users\Dell\.gemini\antigravity\scratch\PowerApp-dev-journey`.
2. Authenticate to your **Dev** environment:
   ```powershell
   pac auth create
   pac org who
   ```
3. Export and unpack your `EmployeeOnboardingHub` solution locally:
   ```powershell
   mkdir -p tmp-export, solutions\EmployeeOnboardingHub
   pac solution export --name EmployeeOnboardingHub --path tmp-export\EmployeeOnboardingHub.zip --managed false --overwrite
   pac solution unpack --zipfile tmp-export\EmployeeOnboardingHub.zip --folder solutions\EmployeeOnboardingHub --packagetype Unmanaged
   ```
4. Inspect `solutions\EmployeeOnboardingHub` in VS Code—look at `Entities\obh_newhire\Entity.xml`, `Workflows\`, and `Other\Solution.xml`!
5. Remove `tmp-export\` (or add `tmp-export/` to `.gitignore`) so only clean unpacked source files are tracked by Git.

**Expected Outcome:** Your Dataverse tables, forms, views, and flows are now unpacked as readable source files in Git!

---

## 4. Quick Self-Check

1. **Which `pac` command verifies which Dataverse environment you are currently connected to?**  
   *Answer:* `pac org who` (and `pac auth list` lists all saved profiles).
2. **Which `pac` command converts an unpacked Git folder back into an importable `.zip`?**  
   *Answer:* `pac solution pack`.

---

## 5. Senior Interview Q&A

**Q:** *Name 4 `pac` CLI commands you use in a typical pro-code Power Platform workflow and explain what each does.*

> **Model Answer:**  
> "1) `pac auth create` / `pac org who` to authenticate and verify the target environment; 2) `pac solution export` to pull the solution ZIP from Dev; 3) `pac solution unpack` to extract readable XML/JSON into Git for PR reviews; and 4) `pac solution pack` / `pac solution import` to build and deploy Managed Solutions to Test/Prod."
