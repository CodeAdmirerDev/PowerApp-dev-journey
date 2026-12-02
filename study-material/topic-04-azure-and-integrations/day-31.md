# Day 31: REST API Fundamentals (Methods, Headers, Status Codes)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 7)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** PowerShell or Postman available

---

## 1. Concept Guide (From Scratch)

### What is a REST API?
A **REST API** is simply a way for two software systems (like Power Platform and an HRIS system) to talk over HTTPS using JSON data. Every REST call has 4 parts:
1. **Endpoint URL:** Where the resource lives (e.g., `https://<org>.crm.dynamics.com/api/data/v9.2/obh_newhires`).
2. **HTTP Method (Verb):**
   - `GET`: Read data.
   - `POST`: Create a new record (or trigger an action).
   - `PATCH`: **Partial update** — updates ONLY the fields you send *(Dataverse uses `PATCH` for updates!)*.
   - `PUT`: Full replacement of a record.
   - `DELETE`: Remove a record.
3. **Headers:** Metadata like `Authorization: Bearer <token>` and `Content-Type: application/json`.
4. **Status Codes (What the server replies):**
   - `200 OK` / `201 Created` / `204 No Content` → Success!
   - `400 Bad Request` → Your JSON payload or field name is invalid.
   - `401 Unauthorized` → Missing or expired authentication token.
   - `403 Forbidden` → Token is valid, but the user lacks Security Role permissions.
   - `429 Too Many Requests` → Rate-limited / throttled (check the `Retry-After` header!).
   - `500 / 502 / 503` → Transient server error (safe to retry).

---

## 2. Common Beginner Mistakes to Avoid

1. **Confusing `401` and `403` when debugging:** `401` means *"Who are you?"* (fix your token/app registration). `403` means *"I know who you are, and you're not allowed"* (fix Dataverse Security Roles).
2. **Using `PUT` instead of `PATCH` on Dataverse:** Always use `PATCH` for updating specific Dataverse columns.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Call a REST API & Inspect Dataverse Web API Structure
1. Open **PowerShell** on Windows and test a public REST `GET` call:
   ```powershell
   $resp = Invoke-WebRequest -Uri "https://jsonplaceholder.typicode.com/users/1" -Method Get
   $resp.StatusCode
   $resp.Content | ConvertFrom-Json
   ```
2. Test a `POST` call with JSON headers:
   ```powershell
   $body = @{ title = "Laptop Provisioning"; userId = 1 } | ConvertTo-Json
   Invoke-RestMethod -Uri "https://jsonplaceholder.typicode.com/posts" -Method Post -ContentType "application/json" -Body $body
   ```
3. In `make.powerapps.com` → **Settings (gear) → Session details** (or Developer resources), find your **Instance URL** (`https://<org>.crm.dynamics.com`).
4. Open a browser tab where you are signed into Power Apps and visit:
   `https://<your-org>.crm.dynamics.com/api/data/v9.2/obh_newhires?$top=3`
   *(You'll see the live JSON returned by Dataverse's OData v4 Web API!)*

**Expected Outcome:** You can execute `GET`/`POST` REST calls, read HTTP status codes, and inspect live Dataverse Web API JSON.

---

## 4. Quick Self-Check

1. **Which HTTP method updates only specific columns of an existing Dataverse row?**  
   *Answer:* `PATCH`.
2. **What is the difference between HTTP `401` and HTTP `403`?**  
   *Answer:* `401` = invalid/missing authentication; `403` = authenticated, but insufficient permissions.

---

## 5. Senior Interview Q&A

**Q:** *How does Power Automate handle an HTTP `429 Too Many Requests` response from an external API or Dataverse?*

> **Model Answer:**  
> "Power Automate's built-in Retry Policy inspects the `429` status and honors the `Retry-After` response header using exponential backoff. As an Architect, I also reduce `429` risk upfront by using `$select`/`$filter`, Trigger Conditions, and tuned Concurrency Control."
