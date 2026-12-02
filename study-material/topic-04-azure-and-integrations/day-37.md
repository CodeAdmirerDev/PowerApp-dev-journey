# Day 37: Azure Functions Basics (Offloading Heavy Logic)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 8)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 36 completed; Azure Free Account

---

## 1. Concept Guide (From Scratch)

### Why Power Automate Needs Azure Functions
Power Automate is great for orchestration, but it is **terrible** at heavy computation:
- Looping over 5,000 JSON items in Power Automate takes 20+ minutes and burns thousands of API requests.
- Doing complex regex, string normalization, PDF generation, or array sorting in Power Automate expressions is painful to maintain.

An **Azure Function** is a small, serverless code endpoint (Node.js/TypeScript, C#, or Python) that runs in milliseconds for fractions of a cent (1,000,000 free executions/month on the Consumption plan!). Power Automate sends 1 JSON payload → Azure Function processes it in 200ms → returns clean JSON.

---

## 2. Common Beginner Mistakes to Avoid

1. **Building a 10-level nested `Apply to each` in Power Automate to transform data:** Write a 20-line Azure Function instead—it's 100x faster and unit-testable.
2. **Leaving an Azure Function set to `Anonymous` auth in production:** Always use `Function` auth level (`x-functions-key`) or Entra ID EasyAuth / APIM.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Create an HTTP Azure Function for New Hire IT Provisioning
1. Open [portal.azure.com](https://portal.azure.com) → **Create a resource → Function App** (Consumption / Flex Consumption plan, Node.js or .NET).
2. Create an **HTTP trigger** function named `GenerateITProfile` (Authorization level: **Function**).
3. Replace the sample code (Node.js v4 example) with logic that normalizes a New Hire's corporate username, email, and default equipment list:
   ```javascript
   const { app } = require('@azure/functions');

   app.http('GenerateITProfile', {
     methods: ['POST'],
     authLevel: 'function',
     handler: async (request, context) => {
       const body = await request.json();
       const cleanName = (body.fullName || 'new.hire')
         .trim().toLowerCase().replace(/[^a-z0-9]+/g, '.');
       const dept = (body.department || 'General').toUpperCase();

       return {
         jsonBody: {
           username: cleanName,
           corporateEmail: `${cleanName}@contoso.com`,
           adSecurityGroup: `SG_${dept}_STAFF`,
           defaultEquipment: dept === 'ENGINEERING' ? ['MacBook Pro', '27-inch Monitor', 'Security Badge'] : ['Standard Laptop', 'Security Badge']
         }
       };
     }
   });
   ```
4. Test the function in the Azure Portal **Code + Test** pane with `{"fullName": "Alice Smith", "department": "Engineering"}`.
5. Copy the **Function URL** (including `?code=...` or the function key for header `x-functions-key`).

**Expected Outcome:** A live serverless HTTP Azure Function returning standardized IT account metadata and department-specific equipment lists in milliseconds.

---

## 4. Quick Self-Check

1. **Name 3 workloads better suited for Azure Functions than Power Automate.**  
   *Answer:* Large array/loop transformations, complex regex/PDF/XML parsing, and aggregating multiple external API calls into one fast response.
2. **How many free executions per month does Azure Functions Consumption plan include?**  
   *Answer:* 1,000,000 executions/month.

---

## 5. Senior Interview Q&A

**Q:** *A Canvas App needs to parse a 3,000-row CSV, deduplicate it against business rules, and return clean JSON in under 2 seconds. How do you architect this?*

> **Model Answer:**  
> "Never parse 3,000 rows in Power Automate loops or Canvas `ForAll`—it will hit timeouts and API throttling. Send the raw CSV payload via a Custom Connector to an **HTTP Azure Function**, process and deduplicate it in-memory in <500ms, and return the clean JSON array back to the Canvas App or flow."
