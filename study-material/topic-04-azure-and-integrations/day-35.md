# Day 35: Custom Connectors (From Scratch & OpenAPI/Swagger)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 7)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 34 completed

---

## 1. Concept Guide (From Scratch)

### Why Build a Custom Connector Instead of Raw HTTP Actions?
In Power Automate, you *can* use the built-in **HTTP** action—but:
- Every maker has to memorize the API URL, headers, and JSON schema.
- **Canvas Apps** cannot use the raw HTTP action directly.
- You cannot govern individual external APIs cleanly with DLP policies.

A **Custom Connector** wraps any REST API (using an **OpenAPI / Swagger** definition) into a first-class Power Platform connector with:
- Typed **Actions**, **Triggers**, and **Dynamic Content** outputs.
- Centralized authentication (API Key or OAuth 2.0).
- Full **Solution ALM** packaging and **DLP** classification (`Business` vs. `Blocked`).

---

## 2. Common Beginner Mistakes to Avoid

1. **Building a Custom Connector outside your Solution:** Always create it inside **Solutions → Employee Onboarding Hub → + New → Automation → Custom connector**.
2. **Skipping the `Response` sample import:** Without pasting a sample JSON response in the Definition tab, makers won't get typed Dynamic Content outputs!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Create a Custom Connector Inside `EmployeeOnboardingHub`
1. Open **Solutions → Employee Onboarding Hub → + New → Automation → Custom connector**.
2. **General tab:**
   - **Connector name:** `OBH Mock HRIS Connector`
   - **Scheme:** `HTTPS`
   - **Host:** `jsonplaceholder.typicode.com` *(we will swap this to your Azure Function on Day 37 / Weekend Lab 4!)*
   - **Base URL:** `/`
3. **Security tab:** Leave `No authentication` for today's test (we configure OAuth 2.0 on Day 36).
4. **Definition tab → + New action:**
   - **Summary:** `Get External User Profile` · **Operation ID:** `GetExternalUserProfile`
   - **Request → + Import from sample:**
     - **Verb:** `GET`
     - **URL:** `https://jsonplaceholder.typicode.com/users/1` → **Import**.
   - **Response (default) → + Add default response → Import from sample:**
     - Paste sample JSON: `{"id": 1, "name": "Leanne Graham", "email": "Sincere@april.biz"}` → **Import**.
5. Click **Create connector**.
6. **Test tab:** Click **+ New connection** → **Create**, then click **Test operation** for `GetExternalUserProfile` and verify **Status (200)** and parsed JSON body!

**Expected Outcome:** A working, solution-aware Custom Connector returning strongly typed JSON outputs.

---

## 4. Quick Self-Check

1. **What specification format powers Power Platform Custom Connectors?**  
   *Answer:* **OpenAPI (Swagger)**.
2. **Why is a Custom Connector better for enterprise governance than raw HTTP actions?**  
   *Answer:* It provides typed schemas, reusable Connection References, Canvas App support, and granular DLP classification.

---

## 5. Senior Interview Q&A

**Q:** *When would you build a Custom Connector instead of using the standard HTTP action in Power Automate?*

> **Model Answer:**  
> "Use a Custom Connector whenever an API will be reused across multiple flows, Canvas Apps, or Copilot Studio agents; when you need OAuth 2.0 user-delegated auth; or when enterprise DLP governance requires classifying that specific API as `Business` data rather than exposing the generic HTTP connector."
