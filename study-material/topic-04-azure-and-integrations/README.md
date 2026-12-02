# Topic 4: Azure & Custom Integrations (Weeks 7–8 · Days 31–40 + Weekend Lab 4)

**Level:** Beginner (From Scratch) → Enterprise Integration Architect  
**Duration:** 2 Weeks (1.5–2 hours/weekday + 4-hour Weekend Lab)  
**Prerequisites:** [Topic 1](../topic-01-dataverse/README.md), [Topic 2](../topic-02-model-driven-and-power-pages/README.md), and [Topic 3](../topic-03-copilot-studio/README.md) completed  
**Capstone Milestone:** Build a serverless **Azure Function** (or REST endpoint), wrap it in a **Custom Connector** secured with OAuth 2.0 / Entra ID, and invoke it from a resilient **`Try / Catch / Finally`** Power Automate flow triggered by Dataverse.

---

## Why This Topic Matters (Moving Beyond Standard Connectors)

Most Canvas/SharePoint developers stop at built-in connectors (*Send an Email*, *Create Item*). Senior Power Platform Architects are hired to solve what happens when:
- There is **no built-in connector** for an internal HRIS/ERP REST API.
- A Power Automate loop over 5,000 items hits **throttling (`429`)** or burns daily Power Platform API limits.
- A flow fails silently in someone's personal run history with no alerting.
- API keys are hardcoded in flows instead of stored in **Azure Key Vault**.

---

## How to Prepare Before Starting Day 31

1. **Tools to Have Ready (15 mins):**
   - **PowerShell** (already on Windows) or **Postman** / VS Code REST Client for testing REST APIs on Day 31.
   - **Azure Free Account** ([azure.microsoft.com/free](https://azure.microsoft.com/en-us/free/)) for Azure Functions (1M free executions/month) and Azure Key Vault.
   - *(Optional local dev)* Node.js or .NET SDK if you want to run Azure Functions locally before deploying.
2. **Core Concepts to Understand Upfront:**
   - **REST API:** Calling URLs over HTTPS using verbs (`GET`, `POST`, `PATCH`, `DELETE`) and JSON payloads.
   - **OData v4:** Dataverse's query syntax (`$select`, `$filter`, `$expand`, `$top`).
   - **Serverless Compute (Azure Functions):** Running small C#/TypeScript/Python functions in the cloud without managing servers.

---

## 2-Week Schedule

| Day | Focus Area | Capstone Deliverable |
|---|---|---|
| [Day 31](./day-31.md) | REST API Fundamentals (Methods, Headers, Status Codes) | Call REST & Dataverse Web API via PowerShell/Postman |
| [Day 32](./day-32.md) | JSON & OData Queries (`$select`, `$filter`, `$expand`) | Optimized Dataverse `List rows` + `Parse JSON` |
| [Day 33](./day-33.md) | Resilient Power Automate (`Try / Catch / Finally` Scopes) | Error-handling flow logging failures via `result()` |
| [Day 34](./day-34.md) | Flow Performance & Throttling (Pagination, Concurrency) | Trigger Conditions + Concurrency Control (`Compose` vs `Variable`) |
| [Day 35](./day-35.md) | Custom Connectors (From Scratch & OpenAPI/Swagger) | Custom Connector inside `EmployeeOnboardingHub` |
| [Day 36](./day-36.md) | Securing Connectors (API Keys, OAuth 2.0, Entra ID) | Entra ID App Registration + OAuth 2.0 Redirect URI |
| [Day 37](./day-37.md) | Azure Functions Basics (Offloading Heavy Logic) | HTTP Azure Function generating IT username & checklist JSON |
| [Day 38](./day-38.md) | Logic Apps vs. Power Automate (Enterprise Trade-Offs) | Capstone integration split matrix |
| [Day 39](./day-39.md) | Azure Key Vault (Secret Environment Variables) | Key Vault secret reference + Secure Inputs/Outputs |
| [Day 40](./day-40.md) | Event-Driven Patterns (Webhooks & Azure Service Bus) | Offboarding event-driven architecture & DLQ strategy |
| [Weekend Lab 4](./weekend-lab-4.md) | Azure Function + Custom Connector + `Try/Catch` Flow | Tested happy-path + simulated-failure resilient integration |

---

## Topic 4 Mastery Checklist

- [ ] You never use Dataverse `List rows` without `$select` and `$filter`.
- [ ] Every production Power Automate flow you build uses **`Try / Catch / Finally`** Scopes and **`Terminate (Failed)`**.
- [ ] You never use `Set variable` inside a parallel `Apply to each` loop.
- [ ] You know the exact OAuth 2.0 Redirect URI for Power Platform Custom Connectors (`https://global.consent.azure-apim.net/redirect`).
- [ ] You enable **Secure Inputs / Secure Outputs** whenever handling secrets in Power Automate.
