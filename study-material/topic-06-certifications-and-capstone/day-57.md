# Day 57: 5-Minute Executive Demo Script & Dry Run

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 12)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 56 completed

---

## 1. Concept Guide (Executive Storytelling)

### The 5-Minute Architect Demo Structure
In Senior/Architect interviews, you often get **5 minutes** to demo a project. Most developers waste 4 minutes explaining how they created a text column. **Architects pitch business value + architecture:**
- **0:00 – 0:30 (The Problem):** Why SharePoint Lists failed at scale (delegation, security, manual handoffs) and the business cost of slow onboarding.
- **0:30 – 3:30 (The Live End-to-End Flow):**
  1. External Candidate submits pre-boarding info on **Power Pages** (Contact-scoped security).
  2. New Hire asks **New Hire Buddy** in **Teams** for Remote Work policy (SharePoint citation) + logs a Laptop request (slot filling → Dataverse).
  3. **Azure Function** + `Try/Catch` Flow provisions IT metadata automatically.
  4. HR opens the **Model-Driven App**, views the **Interactive Dashboard**, runs `Mark Ready for Day 1` (Power Fx Command), and advances the **BPF**.
- **3:30 – 5:00 (Security & ALM Close):** Highlight Column-Level Security (`Base Salary`), DLP policies, `pac CLI` Git unpacking, and Managed Solutions Dev → Test → Prod.

---

## 2. Common Beginner Mistakes to Avoid

1. **Exceeding 5 minutes or getting lost in table settings:** Script every transition and stay in the **end-user / architecture** view.
2. **Skipping Security & ALM:** Senior interviewers specifically listen for governance, error handling, and deployment discipline.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Write & Record Your 5-Minute Demo
1. Write your bulleted **5-Minute Demo Script** using the 30s / 3m / 90s structure above.
2. Open your live apps (or your Day 56 screenshots) and do **2 timed dry runs** using a stopwatch.
3. Record a 5-minute walkthrough video (using Teams, OBS, or Loom) and watch it back—cut any filler words or slow tab-switching.

**Expected Outcome:** A crisp, rehearsed 5-minute executive demo ready for live technical interviews.

---

## 4. Quick Self-Check

1. **How much of a 5-minute Architect demo should be spent on Security, Error Handling, and ALM?**  
   *Answer:* At least 60–90 seconds (~25–30% of the demo).
2. **What should you open with in the first 30 seconds?**  
   *Answer:* The business problem and why Dataverse + Converged Apps beat flat SharePoint lists.

---

## 5. Senior Interview Q&A

**Q:** *If a CIO asks "Why did we pay for Dataverse and Copilot Studio instead of staying on free SharePoint Lists?", what is your 60-second answer?*

> **Model Answer:**  
> "SharePoint Lists hit 5,000-item delegation limits, lack true relational cascades, and degrade when breaking item-level permissions for sensitive HR data. Dataverse gives us row/column-level RBAC, built-in auditing, and rapid Model-Driven + Power Pages delivery on one source of truth—while Copilot Studio deflects repetitive HR/IT onboarding tickets directly inside Teams, cutting manual support hours."
