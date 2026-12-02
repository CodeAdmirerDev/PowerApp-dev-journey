window.REFERENCE_TABS = {
  capstoneHtml: `
    <div class="lesson-header">
      <div>
        <div class="badges-row">
          <span class="badge">Unified Capstone Project</span>
          <span class="badge time">Dataverse + Model-Driven + Power Pages + Copilot Studio + Azure + ALM</span>
        </div>
        <h2>Employee Onboarding &amp; Offboarding Hub — Architecture Blueprint</h2>
      </div>
    </div>

    <section class="card">
      <h3 class="card-title">1. End-to-End Architecture Summary</h3>
      <pre class="ascii-diagram">
[External Candidate] ──(Entra External ID)──▶ [Power Pages Portal] ──(Contact-Scoped Table Perms)──┐
                                                                                                   ▼
[HR &amp; IT Staff] ────────(Entra ID + RBAC)───▶ [Model-Driven App + Custom Page + BPF] ──────▶ [DATAVERSE]
                                                                                                   ▲
[New Hire in Teams] ────(Entra ID Auth)─────▶ [Copilot Studio: New Hire Buddy]                     │
   ├── Policy Q&amp;A ──────▶ [SharePoint HR Policy Library (Knowledge Source)]                         │
   └── Actions ─────────▶ [Power Automate Agent Flows (Try/Catch/Finally)] ────────────────────────┘
                                  │
                                  ├──▶ [Custom Connector + Azure Function] (IT Account Metadata)
                                  └──▶ [Azure Key Vault + Environment Variables] (Secrets &amp; Config)

[ALM &amp; Governance]: Dev (Unmanaged) ──(pac CLI / GitHub Actions / Pipelines)──▶ Test &amp; Prod (Managed + DLP + CoE)
      </pre>
    </section>

    <section class="card">
      <h3 class="card-title">2. Dataverse Entity-Relationship Diagram (ERD)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Table (Schema)</th>
            <th>Ownership</th>
            <th>Key Columns &amp; Features</th>
            <th>Relationships &amp; Cascade</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Department</strong><br/><code>obh_department</code></td>
            <td>Organization</td>
            <td>Name, Cost Center, Department Head (User Lookup)</td>
            <td>1:N → New Hire (<em>Referential, Restrict Delete</em>)</td>
          </tr>
          <tr>
            <td><strong>New Hire</strong><br/><code>obh_newhire</code></td>
            <td>User / Team</td>
            <td>Auto-Number (<code>ONB-{SEQNUM:4}</code>), Employee Email (<strong>Alternate Key</strong>), Start Date, Status (Global Choice), Base Salary (<strong>Column-Level Security</strong>), Rollups (Total/Completed Tasks), <strong>Auditing On</strong></td>
            <td>N:1 ← Department<br/>1:N → Onboarding Task<br/>1:N → Equipment Request</td>
          </tr>
          <tr>
            <td><strong>Onboarding Task</strong><br/><code>obh_onboardingtask</code></td>
            <td>User / Team</td>
            <td>Task Title, Category (HR/IT/Facilities), Due Date, Status, Assigned Owner</td>
            <td>N:1 ← New Hire (<em>Parental</em>)</td>
          </tr>
          <tr>
            <td><strong>Equipment Request</strong><br/><code>obh_equipmentrequest</code></td>
            <td>User / Team</td>
            <td>Request Type (Laptop/Badge/Headset), OS Preference (Business Rule), Approval Status</td>
            <td>N:1 ← New Hire (<em>Configurable: Cascade None on Assign, Restrict Delete</em>)</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <h3 class="card-title">3. Security Matrix</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Persona / Role</th>
            <th>New Hire</th>
            <th>Onboarding Task</th>
            <th>Equipment Request</th>
            <th>Base Salary (Field Security)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>HR Coordinator</strong></td>
            <td>BU: Create, Read, Write, Append To</td>
            <td>BU: CRUD, Assign, Append</td>
            <td>BU: Read, Create, Append</td>
            <td>Hidden (<code>***</code>) unless HR Comp Admin</td>
          </tr>
          <tr>
            <td><strong>HR Comp Admin</strong></td>
            <td>Org: Read, Write</td>
            <td>Org: Read</td>
            <td>Org: Read</td>
            <td>Read / Create / Update</td>
          </tr>
          <tr>
            <td><strong>IT Technician</strong></td>
            <td>BU/Org: Read, Append To</td>
            <td>User/BU: Read, Write (IT Tasks)</td>
            <td>BU: Read, Write, Append</td>
            <td>Hidden (<code>***</code>)</td>
          </tr>
          <tr>
            <td><strong>External Candidate (Power Pages)</strong></td>
            <td>Contact Scope: Read/Update own pre-boarding info</td>
            <td>None</td>
            <td>Contact Scope: Create/Read own requests</td>
            <td>No Access</td>
          </tr>
        </tbody>
      </table>
    </section>
  `,

  setupHtml: `
    <div class="lesson-header">
      <div>
        <div class="badges-row">
          <span class="badge">Environment &amp; Licensing</span>
          <span class="badge time">Zero-Cost Lab Setup</span>
        </div>
        <h2>Setup &amp; Free Developer Licenses</h2>
      </div>
    </div>

    <div class="ref-grid">
      <section class="card">
        <h3 class="card-title">1. Power Apps Developer Plan (Free)</h3>
        <p>Gives you a personal Developer environment with <strong>Dataverse, Model-Driven Apps, Custom Connectors, and Managed Environments features</strong> for learning (non-production).</p>
        <ol class="practice-steps">
          <li>Visit <a href="https://www.microsoft.com/en-us/power-platform/products/power-apps/free" target="_blank" rel="noopener">Power Apps Developer Plan</a> and sign up with your work/school or M365 Dev account.</li>
          <li>Open <a href="https://make.powerapps.com" target="_blank" rel="noopener">make.powerapps.com</a> and select your Developer environment.</li>
          <li>Create a second Developer environment if you want a separate <strong>Test</strong> target for ALM Pipelines.</li>
        </ol>
      </section>

      <section class="card">
        <h3 class="card-title">2. Microsoft 365 Developer Program</h3>
        <p>Provides a sandbox M365 E5 tenant with SharePoint Online, Microsoft Teams, and Entra ID (if eligible via Visual Studio / qualifying org).</p>
        <ol class="practice-steps">
          <li>Check eligibility at <a href="https://developer.microsoft.com/en-us/microsoft-365/dev-program" target="_blank" rel="noopener">M365 Dev Program</a>.</li>
          <li>Use this tenant for SharePoint HR Policy libraries, Entra ID App Registrations, and Teams bot publishing.</li>
        </ol>
      </section>

      <section class="card">
        <h3 class="card-title">3. Copilot Studio &amp; Azure Free Tier</h3>
        <ol class="practice-steps">
          <li>Start a free trial at <a href="https://copilotstudio.microsoft.com" target="_blank" rel="noopener">copilotstudio.microsoft.com</a> inside your Developer environment.</li>
          <li>Use an <a href="https://azure.microsoft.com/en-us/free/" target="_blank" rel="noopener">Azure Free Account</a> for Azure Functions (1M free executions/month) and Azure Key Vault.</li>
          <li>Install Power Platform CLI locally: <code>winget install Microsoft.PowerAppsCLI</code>.</li>
        </ol>
      </section>

      <section class="card">
        <h3 class="card-title">4. Official MS Learn Cert Paths</h3>
        <ul class="practice-steps">
          <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/power-platform-developer-associate/" target="_blank" rel="noopener"><strong>PL-400:</strong> Microsoft Certified: Power Platform Developer Associate</a></li>
          <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/power-platform-solution-architect-expert/" target="_blank" rel="noopener"><strong>PL-600:</strong> Microsoft Certified: Power Platform Solution Architect Expert</a></li>
          <li><a href="https://learn.microsoft.com/en-us/training/powerplatform/" target="_blank" rel="noopener">Microsoft Learn Power Platform Training Catalog</a></li>
        </ul>
      </section>
    </div>
  `,

  jobTrackerHtml: `
    <div class="lesson-header">
      <div>
        <div class="badges-row">
          <span class="badge">Months 4–6 Execution</span>
          <span class="badge time">Target: Senior Dev / Tech Lead / Solution Architect</span>
        </div>
        <h2>Months 4–6 Job Switch Tracker</h2>
      </div>
    </div>

    <section class="card">
      <h3 class="card-title">1. Resume Positioning: Before vs. After</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Before (Mid-Level Canvas / SharePoint)</th>
            <th>After (Senior Power Platform Architect)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Built Power Apps Canvas apps connected to SharePoint lists for HR onboarding.</td>
            <td><strong>Architected</strong> an enterprise Employee Onboarding Hub on <strong>Dataverse</strong>, Model-Driven Apps, and Power Pages, migrating legacy SharePoint list workloads to eliminate 5k delegation limits and enforce row/column-level RBAC.</td>
          </tr>
          <tr>
            <td>Created Power Automate flows to send emails and approvals.</td>
            <td><strong>Engineered resilient</strong> Power Automate &amp; Azure Function integrations using Try/Catch/Finally scopes, OAuth 2.0 Custom Connectors, and Azure Key Vault secrets.</td>
          </tr>
          <tr>
            <td>Deployed apps manually between environments.</td>
            <td><strong>Established Managed ALM</strong> using Power Platform Pipelines, <code>pac CLI</code>, Environment Variables, and DLP policies across Dev → Test → Prod.</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <h3 class="card-title">2. Target Employers &amp; Channels</h3>
      <ul class="practice-steps">
        <li><strong>Global Capability Centers (GCCs):</strong> Fortune 500 enterprise IT hubs (BFSI, Healthcare, Retail, Manufacturing) running large M365 + Dynamics 365 / Power Platform estates.</li>
        <li><strong>Microsoft Solutions Partners (Tier-1/Boutique):</strong> Avanade, Accenture, Capgemini, EY, PwC, Deloitte, Cognizant, Infosys, and specialized Power Platform consultancies.</li>
        <li><strong>Enterprise Internal IT Modernization Teams:</strong> Companies migrating SharePoint 2013/2016/Classic or InfoPath/Nintex workflows to Dataverse &amp; Copilot Studio.</li>
      </ul>
    </section>

    <section class="card">
      <h3 class="card-title">3. Interactive Job Switch Readiness Checklist (Saved Automatically)</h3>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px">
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-1" /><span>Pass PL-400 (Power Platform Developer) or PL-600 (Solution Architect)</span></label>
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-2" /><span>Publish clean GitHub portfolio for Employee Onboarding &amp; Offboarding Hub (with Architecture Diagram &amp; unpacked solution)</span></label>
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-3" /><span>Record 5-minute executive walkthrough video of the Capstone</span></label>
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-4" /><span>Rewrite Resume &amp; LinkedIn with Dataverse, Model-Driven, Copilot Studio, Azure &amp; ALM keywords</span></label>
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-5" /><span>Complete 3 timed System Design whiteboarding drills</span></label>
        <label class="tracker-check"><input type="checkbox" class="job-check" data-job-key="job-6" /><span>Apply to 15 targeted GCC / Microsoft Partner / Senior Architect roles &amp; message hiring managers</span></label>
      </div>
    </section>
  `
};
