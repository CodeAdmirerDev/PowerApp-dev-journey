# Topic 3: Copilot Studio & AI Agents (Weeks 5–6 · Days 21–30 + Weekend Lab 3)

**Level:** Beginner (From Scratch) → Enterprise AI Agent Architect  
**Duration:** 2 Weeks (1.5–2 hours/weekday + 4-hour Weekend Lab)  
**Prerequisites:** [Topic 1 (Dataverse)](../topic-01-dataverse/README.md) & [Topic 2 (Model-Driven & Power Pages)](../topic-02-model-driven-and-power-pages/README.md) completed  
**Capstone Milestone:** Build the **"New Hire Buddy" AI Agent** in Microsoft Teams—grounded on SharePoint HR policy documents and connected via Power Automate Agent Flows to read/write live Dataverse onboarding & equipment records.

---

## Why This Topic Matters (Coming from SharePoint & Canvas Apps)

In the past, if HR wanted employees to find onboarding policies or request a laptop, you had to build:
1. A SharePoint search page or FAQ list, **and**
2. A Canvas App form for requests.

With **Microsoft Copilot Studio**, employees stay inside **Microsoft Teams** and simply ask:
- *"What is our remote work policy?"* → Agent retrieves grounded answers with citations directly from your SharePoint HR Document Library.
- *"Check my onboarding progress"* → Agent calls a Power Automate flow to query Dataverse and renders a rich **Adaptive Card**.
- *"I need a MacBook Pro delivered by Friday"* → Agent extracts slots (`Laptop`, `Friday`), calls a flow, and creates a real `Equipment Request` row in Dataverse!

---

## How to Prepare Before Starting Day 21

1. **Access Copilot Studio (10 mins):**
   - Open [copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) and select your **Developer** environment (the same environment where `EmployeeOnboardingHub` lives!).
   - If prompted, start the free **Copilot Studio Trial** inside your Developer environment.
2. **Prepare Your SharePoint HR Policy Library (15 mins):**
   - In your SharePoint Online tenant (or M365 Dev tenant), create a Document Library named `HR Onboarding Policies`.
   - Upload 2–3 sample `.docx` or `.pdf` files (e.g., `Remote_Work_Policy.pdf`, `IT_Laptop_Care_Guide.docx`, `First_Week_Checklist.pdf`)—short 1-page sample docs are plenty!
3. **Key Terms to Know Before Day 21:**
   - **Generative Orchestration:** The LLM dynamically chooses which Knowledge source, Topic, or Action (Tool) to run based on user intent.
   - **Knowledge Source:** Grounding data (SharePoint libraries, Dataverse tables, uploaded files) that prevents hallucinations.
   - **Action / Tool:** A Power Automate flow or Connector the agent can invoke to read/write enterprise data.
   - **Adaptive Card:** A JSON-defined interactive UI card rendered inside Teams/Web chat.

---

## 2-Week Schedule

| Day | Focus Area | Capstone Deliverable |
|---|---|---|
| [Day 21](./day-21.md) | Copilot Studio Architecture (Generative vs. Classic) | `New Hire Buddy` agent with Generative Orchestration enabled |
| [Day 22](./day-22.md) | Knowledge Grounding (SharePoint & Dataverse) | SharePoint `HR Onboarding Policies` + Dataverse `Department` grounded |
| [Day 23](./day-23.md) | Designing Topics (Triggers, Questions, Conditions) | `Check Onboarding Status` topic with variables & branching |
| [Day 24](./day-24.md) | Entities & Slot Filling | Custom `Equipment Category` entity + natural-language slot filling |
| [Day 25](./day-25.md) | Generative Answers, Instructions & Moderation | High-moderation HR policy grounding with inline citations |
| [Day 26](./day-26.md) | Agent Actions / Tools (Power Automate + Dataverse) | Agent Flow creating `Equipment Request` rows in Dataverse |
| [Day 27](./day-27.md) | Adaptive Cards in Agent Chats | Dynamic Power Fx Adaptive Card displaying live task progress |
| [Day 28](./day-28.md) | Autonomous Agents (Event-Driven Triggers) | Event trigger on new `New Hire` row + Activity Map inspection |
| [Day 29](./day-29.md) | Authentication & Security (Microsoft Entra ID) | Entra ID auth enforcing SharePoint permission trimming |
| [Day 30](./day-30.md) | Publishing & Analytics (MS Teams Deployment) | Live Teams deployment + Resolution/Escalation Rate analysis |
| [Weekend Lab 3](./weekend-lab-3.md) | End-to-End "New Hire Buddy" AI Agent | Full Teams → SharePoint Q&A + Dataverse Adaptive Card + Equipment creation |

---

## Topic 3 Mastery Checklist

- [ ] You understand when to use **Generative Orchestration** vs. **Classic deterministic Topics**.
- [ ] You never deploy an internal HR/IT agent with **No Authentication** when SharePoint Knowledge is attached.
- [ ] You write clear **Agent, Topic, and Tool descriptions** so the orchestrator routes accurately.
- [ ] You can build a **Power Automate Agent Flow** and bind its outputs into a **Power Fx Adaptive Card**.
- [ ] You can explain when to use an **Autonomous Agent** vs. a standard **Power Automate** flow.
