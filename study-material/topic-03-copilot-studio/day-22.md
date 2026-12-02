# Day 22: Knowledge Grounding (SharePoint & Dataverse)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 5)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 21 completed + `HR Onboarding Policies` SharePoint Document Library with 2–3 sample docs

---

## 1. Concept Guide (From Scratch)

### Why Grounding Matters (Stopping Hallucinations)
An ungrounded LLM guesses answers from public internet training data (e.g., making up a generic 15-day PTO policy). **Knowledge Grounding** connects your agent to your organization's real internal data—so answers come strictly from your approved files and tables, with clickable citations!

### Supported Knowledge Sources in Copilot Studio
1. **SharePoint Document Libraries / Sites:** Your existing SharePoint Online policies, handbooks, and SOPs—indexed with **user-level permission trimming** when Entra ID auth is enabled!
2. **Dataverse Tables:** Structured enterprise tables (e.g., `Department` table so the agent can answer *"Who is the Engineering Department Head?"*).
3. **Uploaded Files:** Static PDFs/DOCX uploaded directly into the agent (best for small, public-safe reference docs; SharePoint is better for live-updating docs).
4. **Public Websites:** External URLs (e.g., `learn.microsoft.com`).

---

## 2. Common Beginner Mistakes to Avoid

1. **Leaving "Allow the AI to use its own general knowledge" turned ON for an HR bot:** If an employee asks about a policy not yet in SharePoint, the AI might invent a plausible-sounding generic policy! Turn this **OFF** for internal policy agents.
2. **Attaching a top-level SharePoint root site with 50,000 unrelated files:** Point Knowledge Sources specifically to the targeted Document Library URL (`https://<tenant>.sharepoint.com/sites/HR/HR%20Onboarding%20Policies`).

---

## 3. Hands-On Practice (45–60 mins)

### Task: Ground `New Hire Buddy` on SharePoint Policies & Dataverse `Department`
1. Open `New Hire Buddy` in Copilot Studio → **Knowledge → + Add knowledge**.
2. **Add SharePoint Library:**
   - Select **SharePoint**.
   - Paste the exact URL of your `HR Onboarding Policies` Document Library.
   - **Name:** `HR Onboarding Policies`
   - **Description:** `Official company HR policies covering remote work, laptop care, expenses, and first-week checklists.`
   - Click **Add**.
3. **Add Dataverse Table:**
   - Click **+ Add knowledge → Dataverse**.
   - Select your **Department** (`obh_department`) table.
   - **Description:** `Company departments, cost centers, and department heads.`
   - Click **Add**.
4. Go to **Settings → Generative AI** and **disable** *"Allow the AI to use its own general knowledge"* (or keep it off in the Knowledge settings) so answers stay strictly grounded.
5. **Test It:** In the Test Pane, ask:
   - `"What is our remote work policy?"` → Verify it cites your SharePoint document.
   - `"What is the cost center for Engineering?"` → Verify it reads from Dataverse `Department`!

**Expected Outcome:** `New Hire Buddy` answers both unstructured policy questions (from SharePoint) and structured reference questions (from Dataverse) with zero hallucinations.

---

## 4. Quick Self-Check

1. **Do you need to manually write Python chunking/embedding pipelines to ground a Copilot Studio agent on SharePoint PDFs?**  
   *Answer:* No—Copilot Studio handles indexing, retrieval, and citation generation natively.
2. **Why disable general AI knowledge on an internal HR policy agent?**  
   *Answer:* To ensure the agent never invents generic answers when a company policy isn't found.

---

## 5. Senior Interview Q&A

**Q:** *What happens if a user asks the agent about a confidential HR document stored in SharePoint that they don't have permission to view?*

> **Model Answer:**  
> "When Microsoft Entra ID authentication is enabled on the agent, Copilot Studio queries SharePoint using the signed-in user's delegated identity. SharePoint enforces document-level security trimming, so the agent will only retrieve and cite documents that the user is authorized to read."
