# Day 40: Event-Driven Patterns (Webhooks & Azure Service Bus)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 8)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 39 completed

---

## 1. Concept Guide (From Scratch)

### Polling vs. Event-Driven Architecture
- **Polling (Old Way):** *"Check Dataverse/API every 5 minutes to see if anyone was offboarded."* Wastes thousands of API calls and adds up to 5 minutes of security delay when revoking a terminated employee's access!
- **Event-Driven (Architect Way):** Dataverse **pushes** an event the instant a row is created or updated (`Status = Offboarding`):
  1. **Webhooks:** Dataverse sends an immediate HTTP POST to an Azure Function or Logic App URL. Fast and simple, *but* if the receiving server is down for 10 minutes, messages can be lost after retries expire.
  2. **Azure Service Bus (Queues / Topics):** Dataverse publishes the event to a durable **Service Bus Queue**. Downstream IT provisioning workers read from the queue at their own pace!
     - **Load Leveling:** Handles 500 simultaneous hires/offboardings without crashing downstream IT systems.
     - **Dead-Letter Queue (DLQ):** Any message that fails after max retries moves safely to the DLQ for inspection and replay—**zero lost offboardings!**

---

## 2. Common Beginner Mistakes to Avoid

1. **Using a direct Webhook for mission-critical offboarding without a Dead-Letter fallback:** If your IT provisioning API is rebooting, a direct Webhook failure can drop an access-revocation event. Use **Azure Service Bus** for guaranteed delivery.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Design the Event-Driven Offboarding Pattern
1. Review how Dataverse registers Webhooks and Service Bus endpoints:
   - Tool: **Plugin Registration Tool (PRT)** (launched via `pac tool prt` in Topic 5!).
   - Steps: **Register → Register New WebHook / New Service Endpoint** → add a **Step** (`Update` message on `obh_newhire`, filtering attributes: `obh_status`).
2. Sketch (in your notes or `docs/`) the **Employee Offboarding Event Flow**:
   - HR sets `New Hire.Status = Offboarding` → Dataverse fires Step → pushes JSON to **Azure Service Bus Topic (`employee-events`)** →
     - Subscription 1 (`IT-Revoke`): Azure Function calls Microsoft Graph `POST /users/{id}/revokeSignInSessions` + disables Entra ID account.
     - Subscription 2 (`Facilities-Badge`): Updates physical badge system.
     - Failed messages → **Dead-Letter Queue (DLQ)** → triggers Teams alert for IT Ops.

**Expected Outcome:** You understand how Dataverse natively integrates with Webhooks and Azure Service Bus for zero-polling, guaranteed-delivery architectures.

---

## 4. Quick Self-Check

1. **What is a Dead-Letter Queue (DLQ) in Azure Service Bus?**  
   *Answer:* A secondary queue that holds messages that failed processing after max delivery attempts so they can be inspected and replayed without data loss.
2. **Why prefer Webhooks / Service Bus over a 5-minute polling flow?**  
   *Answer:* Near-zero latency, zero wasted polling API calls, and better scalability.

---

## 5. Senior Interview Q&A

**Q:** *Why would an enterprise place Azure Service Bus between Dataverse and an external IT provisioning system instead of calling a direct Webhook?*

> **Model Answer:**  
> "Azure Service Bus decouples Dataverse from the downstream system—providing **load leveling** during bulk hiring/offboarding spikes, **guaranteed at-least-once delivery** if the IT system is temporarily offline, and a **Dead-Letter Queue (DLQ)** so failed provisioning events are never silently lost."
