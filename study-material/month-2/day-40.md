# Day 40: Event-Driven Patterns (Webhooks & Service Bus)

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Instead of polling an API every 5 minutes ('Are there new hires yet?'), event-driven architectures push notifications immediately via Webhooks or decouple high-volume bursts via Azure Service Bus queues/topics.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Dataverse can natively publish row events (Create/Update/Delete) directly to an Azure Service Bus Queue/Topic or Webhook via Plugin Registration Tool—zero polling flows needed!

## 2. Hands-On Practice Task (45–60 mins)

1. Design an event-driven offboarding pattern: when New Hire Status changes to 'Offboarding', Dataverse publishes an event to a Webhook or Service Bus.
2. Compare Polling vs. Webhook vs. Service Bus (load leveling, dead-letter queues, guaranteed delivery).
3. Sketch the retry & dead-letter handling strategy for failed IT account revocation.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why would an enterprise use Azure Service Bus between Dataverse and an external IT provisioning system instead of a direct Webhook?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Service Bus provides decoupling, load leveling during bulk hiring/offboarding spikes, guaranteed at-least-once delivery, and Dead-Letter Queues (DLQ) so failed messages aren't lost if the downstream IT system is down for maintenance.

</details>

## 4. Quick Self-Check

- **What is a Dead-Letter Queue (DLQ) in Azure Service Bus?**  
  *Answer:* A secondary queue storing messages that failed processing after max delivery attempts for later inspection/replay.
- **Why prefer Webhooks/Events over 5-minute polling triggers?**  
  *Answer:* Lower latency, fewer wasted API calls, and better scalability.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
