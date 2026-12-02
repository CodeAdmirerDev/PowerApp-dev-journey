# Day 52: PL-400 Drill 2 — PCF, Custom Connectors, Azure & Integrations

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 11)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 51 completed

---

## 1. Concept Guide (Exam & Architect Essentials)

### High-Frequency PL-400 Integration & PCF Objectives
1. **PCF Controls (`ControlManifest.Input.xml` + `index.ts`):**
   - `field` template (binds to 1 column) vs. `dataset` template (binds to a View/Subgrid).
   - Lifecycle: `init` → `updateView` → `getOutputs` → `destroy`.
   - `context.webAPI` lets a PCF control query Dataverse directly without external auth!
2. **Custom Connectors & Azure:**
   - OAuth 2.0 Entra ID Redirect URI: `https://global.consent.azure-apim.net/redirect`.
   - Offload heavy loops/PDFs/regex to **Azure Functions**.
   - Use **Azure Service Bus** (with Dead-Letter Queue) or **Webhooks** via Plugin Registration Tool (`pac tool prt`) for zero-polling event-driven integrations.
3. **Dataverse `Xrm.WebApi` (Client-Side JS):**
   - `Xrm.WebApi.retrieveRecord`, `retrieveMultipleRecords`, `createRecord`, `updateRecord` (all return JavaScript `Promise`s—use `async/await`!).

---

## 2. Common Exam Traps to Avoid

1. **Choosing `dataset` vs. `field` PCF template:** If the question asks to replace a **Subgrid or View** with a custom calendar/Kanban board, choose **`dataset`**. If it replaces a single column (like a star rating or stepper), choose **`field`**.
2. **Storing >50MB video/CAD files in Dataverse:** Dataverse File columns max out at 128 MB and cost more per GB—use **Azure Blob Storage** (via SAS URLs/Custom Connector) or **SharePoint** for large media.

---

## 3. Hands-On Practice (45–60 mins)

### Task: PL-400 Integration & PCF Drill
1. Complete 25 more PL-400 practice questions focusing on **PCF, Custom Connectors, Azure Functions, Service Bus, and ALM (`pac CLI`)**.
2. Review your Weekend Lab 4 (`GenerateITProfile` Azure Function + Custom Connector + `Try/Catch` Flow) and verify you can explain:
   - Why `$select` + `$filter` + `$expand` optimize Dataverse `List rows`.
   - Why `Set variable` fails inside parallel `Apply to each` (use `Compose`).
   - Why `Terminate (Failed)` is required at the end of `Catch`.
3. Update your **Exam Error Log** with any missed integration questions.

**Expected Outcome:** Solid command of PL-400 pro-code, PCF, and Azure integration patterns.

---

## 4. Quick Self-Check

1. **Which PCF template type is required to render a custom Kanban board over a Dataverse View?**  
   *Answer:* `dataset` template.
2. **Which tool registers Dataverse Webhooks and Azure Service Bus endpoints?**  
   *Answer:* **Plugin Registration Tool (PRT)** (`pac tool prt`).

---

## 5. Senior Interview Q&A

**Q:** *A requirement states: "External partners must submit warranty claims, and attachments over 50MB must be stored cost-effectively." What architecture do you choose?*

> **Model Answer:**  
> "**Power Pages** for authenticated external partner intake (governed by Web Roles and Contact/Account-scoped Table Permissions), **Dataverse** for structured claim metadata, and **Azure Blob Storage** (accessed via a Custom Connector or SAS token Azure Function) for >50MB attachments."
