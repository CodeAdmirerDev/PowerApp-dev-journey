# Day 36: Securing Connectors (API Keys, OAuth 2.0, Entra ID)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 8)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 35 completed (Custom Connector created)

---

## 1. Concept Guide (From Scratch)

### Authentication Options on Custom Connectors
Leaving a connector on `No authentication` is only for public test APIs. In production, Custom Connectors support:
1. **API Key:** Sends a static secret in a header (`x-functions-key` or `Ocp-Apim-Subscription-Key`) or query string (`?code=...`). Simple, great for Azure Functions / APIM.
2. **Basic Auth:** Username + Password (legacy; avoid if OAuth 2.0 is available).
3. **OAuth 2.0 (Microsoft Entra ID):** The gold standard for internal enterprise APIs and Microsoft Graph!
   - You register an App in **Microsoft Entra ID** (`portal.azure.com` → App Registrations).
   - You copy the **Client ID**, **Client Secret**, **Tenant ID**, and **Resource URL / Scope**.
   - You paste Power Platform's global Redirect URI (`https://global.consent.azure-apim.net/redirect`) back into your Entra ID App Registration.

---

## 2. Common Beginner Mistakes to Avoid

1. **Forgetting to add `https://global.consent.azure-apim.net/redirect` as a Web Redirect URI in Entra ID:** Signing in to create a Connection will fail with `AADSTS50011: The redirect URI specified in the request does not match`.
2. **Saving a Client Secret in plain notes after creation:** Entra ID only displays the Secret **Value** once right after creation—copy it immediately!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Configure Microsoft Entra ID OAuth 2.0 for a Custom Connector
1. Open [portal.azure.com](https://portal.azure.com) → **Microsoft Entra ID → App registrations → + New registration**.
   - **Name:** `OBH Custom Connector Client`
   - **Supported account types:** Single tenant
   - **Redirect URI:** Web → `https://global.consent.azure-apim.net/redirect`
   - Click **Register**.
2. Copy the **Application (client) ID** and **Directory (tenant) ID**.
3. Go to **Certificates & secrets → + New client secret** → copy the **Value** immediately.
4. *(If testing against Microsoft Graph)* Go to **API permissions → + Add a permission → Microsoft Graph → Delegated permissions → `User.Read`**.
5. Open your Custom Connector (or create a test copy `OBH Graph Profile Connector` with Host = `graph.microsoft.com`, Base URL = `/v1.0`):
   - **Security tab → Authentication type:** `OAuth 2.0` → **Identity Provider:** `Azure Active Directory` (Entra ID).
   - Paste **Client ID**, **Client secret**, **Resource URL:** `https://graph.microsoft.com`, **Scope:** `User.Read`.
   - Click **Update connector** and verify the **Redirect URL** matches `https://global.consent.azure-apim.net/redirect`.

**Expected Outcome:** You know how to wire an Entra ID App Registration to a Power Platform Custom Connector end-to-end.

---

## 4. Quick Self-Check

1. **What is the standard OAuth 2.0 Redirect URI for Power Platform Custom Connectors?**  
   *Answer:* `https://global.consent.azure-apim.net/redirect`.
2. **Which authentication type is best when calling an Azure Function with a function key?**  
   *Answer:* **API Key** (sending `x-functions-key` in the Header).

---

## 5. Senior Interview Q&A

**Q:** *A developer configured OAuth 2.0 with Entra ID on a Custom Connector, and users get `AADSTS50011` when creating a connection. What is the exact fix?*

> **Model Answer:**  
> "`AADSTS50011` means the Redirect URI sent by Power Platform doesn't match the Entra ID App Registration. Copy the exact Redirect URL generated on the Custom Connector's Security tab (`https://global.consent.azure-apim.net/redirect`) and add it under **Authentication → Web → Redirect URIs** in the Entra ID App Registration."
