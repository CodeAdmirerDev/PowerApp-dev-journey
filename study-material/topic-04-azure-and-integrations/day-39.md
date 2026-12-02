# Day 39: Azure Key Vault (Securing API Secrets)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 8)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 38 completed

---

## 1. Concept Guide (From Scratch)

### Never Hardcode Secrets in Flows or Solutions
If you paste an Azure Function key or third-party API key directly into an HTTP action or a plain-text Environment Variable:
- Anyone who exports the Solution ZIP file can read the secret in plaintext!
- Anyone who opens **Flow Run History** can see the secret in the action inputs!

### The Two-Layer Secret Protection Pattern
1. **Azure Key Vault + Secret Environment Variable:**
   - Store your API key inside **Azure Key Vault**.
   - Grant the `Dataverse` service principal (`Microsoft.PowerPlatform`) **Key Vault Secrets User** RBAC permission.
   - In your Solution, create an **Environment Variable** of type **Secret** (`Secret Store: Azure Key Vault`) pointing to your Key Vault resource + secret name.
2. **Secure Inputs & Secure Outputs in Power Automate:**
   - On any Power Automate action that reads or sends the secret, open **Settings → Turn ON `Secure Inputs` and `Secure Outputs`**.
   - Now Run History masks the values as `"Content not shown due to security configuration"`!

---

## 2. Common Beginner Mistakes to Avoid

1. **Using a Secret Environment Variable while leaving `Secure Inputs/Outputs` OFF:** The secret is still visible in plaintext inside Power Automate Run History!
2. **Forgetting to register the `Microsoft.PowerPlatform` Resource Provider in your Azure Subscription:** Key Vault integration fails until that Resource Provider is registered.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Configure Secret Hygiene in Power Automate & Key Vault
1. In your Azure Portal, create (or inspect) a **Key Vault** and add a Secret named `OBH-Function-Key` holding your Day 37 Azure Function key.
2. Review the exact Key Vault reference format needed in **Solutions → Employee Onboarding Hub → + New → More → Environment variable**:
   - **Data type:** `Secret` · **Secret store:** `Azure Key Vault`
   - *(Requires Subscription ID, Resource Group, Key Vault Name, Secret Name—note that in some trial/dev tenants without Azure RBAC linked, you can document the exact URI and still practice Step 3 below!)*
3. Open your `OBH - Provision New Hire Tasks` flow in Power Automate:
   - Click the HTTP or Custom Connector action → **Settings** → toggle **Secure Inputs = ON** and **Secure Outputs = ON**.
   - Run a test and inspect Run History to verify inputs/outputs are masked!

**Expected Outcome:** You know how to keep secrets out of Solution XML (via Azure Key Vault) AND out of Flow Run History (via Secure Inputs/Outputs).

---

## 4. Quick Self-Check

1. **What two action settings prevent secrets from appearing in Power Automate Run History?**  
   *Answer:* **Secure Inputs** and **Secure Outputs**.
2. **Why use an Azure Key Vault Secret Environment Variable instead of a Text Environment Variable?**  
   *Answer:* Key Vault centralizes secret rotation, access auditing, and keeps secrets encrypted outside the solution package.

---

## 5. Senior Interview Q&A

**Q:** *Even when using an Azure Key Vault Environment Variable in Power Automate, how do you stop the secret from showing up in Flow Run History?*

> **Model Answer:**  
> "Enable **Secure Inputs** and **Secure Outputs** in the Settings of the action that retrieves the Key Vault secret and every downstream HTTP/connector action that consumes it. Otherwise, the plaintext secret is logged in Run History for anyone with flow view access."
