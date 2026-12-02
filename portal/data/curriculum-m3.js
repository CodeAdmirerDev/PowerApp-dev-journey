window.CURRICULUM_M3 = [
  {
    id: "m3-mod5",
    month: "Month 3",
    title: "Module 5: ALM, Governance & Pro-Code (Days 41–50)",
    items: [
      {
        id: "day-41",
        label: "Day 41",
        title: "Solution Architecture (Managed vs. Unmanaged & Layers)",
        concept: "Unmanaged Solutions are for active development in Dev environments (removing a component only removes it from the container, not the environment). Managed Solutions are locked packages deployed to Test and Prod—supporting clean uninstall and predictable Solution Layering.",
        mindsetShift: "In SharePoint, people often edit lists directly in Production. In Power Platform ALM, Test and Production MUST only receive Managed Solutions, and nobody ever creates an unmanaged layer in Prod.",
        practice: [
          "Inspect the Solution Layers of your 'New Hire' table in Dev.",
          "Export 'EmployeeOnboardingHub' as BOTH Unmanaged (for source control backup) and Managed (for Test/Prod deployment).",
          "Document what happens when an unmanaged customization sits on top of a managed layer in Production (the 'Active' layer blocks future managed updates!)."
        ],
        interviewQ: "Someone made a quick hotfix directly in Production on a Managed Solution form. Later, your CI/CD pipeline deploys an updated Managed Solution, and the changes don't appear. Why?",
        interviewA: "Editing directly in Production created an Unmanaged ('Active') layer at the top of the solution stack. Unmanaged layers always win over Managed layers. To fix it, you must delete the Active unmanaged layer in Production (and make all future fixes in Dev).",
        selfCheck: [
          { q: "Which solution type should be deployed to Test and Production?", a: "Managed Solutions." },
          { q: "What happens if you delete a Managed Solution from Test?", a: "All components and data introduced exclusively by that solution are cleanly uninstalled." }
        ]
      },
      {
        id: "day-42",
        label: "Day 42",
        title: "Environment Variables & Connection References",
        concept: "Environment Variables store environment-specific config (SharePoint site URLs, Teams Channel IDs, API endpoints) without editing flows in Prod. Connection References decouple flows/apps from specific maker connections so deployments rebind cleanly to service accounts.",
        mindsetShift: "Never hardcode a Dev SharePoint URL or personal Outlook connection inside a flow! Every external URL and connection must be parameterized via Environment Variables and Connection References.",
        practice: [
          "Create an Environment Variable `obh_HRPolicySharePointSite` (Data Source / Text) in your solution.",
          "Create Connection References for Dataverse, SharePoint, and Microsoft Teams inside your solution.",
          "Update your flows to use those Connection References and Environment Variable instead of hardcoded URLs."
        ],
        interviewQ: "Why do Connection References fail during deployment if a single flow uses 15 different connections?",
        interviewA: "Each Connection Reference requires a valid connection mapped during deployment (using a Service Principal or deployment account). Keeping Connection References minimal and standardized (1 per connector type per solution) simplifies pipeline bindings and avoids hitting flow connection limits.",
        selfCheck: [
          { q: "What should you remove from an Environment Variable's 'Current Value' before exporting a Managed Solution?", a: "Remove the Dev Current Value (keep Default Value empty or generic) so Test/Prod prompts or uses its own value." },
          { q: "Who should own production Connection References?", a: "A dedicated Service Principal / Application User or service account, not a personal employee account." }
        ]
      },
      {
        id: "day-43",
        label: "Day 43",
        title: "Power Platform Pipelines (Dev → Test → Prod)",
        concept: "Power Platform Pipelines provide native, in-product automated deployments from Dev to Test and Production—handling Managed Solution export, Environment Variable prompting, and Connection Reference binding without complex YAML.",
        mindsetShift: "You don't always need Azure DevOps just to stop manual zip imports. Native Power Platform Pipelines give teams 1-click governed deployments in minutes.",
        practice: [
          "Ensure you have a Dev environment and a Target (Test/Sandbox) environment (in Managed Environments or Developer/Trial setup).",
          "Review the Power Platform Pipelines host setup (`Deployment Settings`, `Stages`: Dev -> Test -> Prod).",
          "Run a simulated or live Pipeline deployment of 'EmployeeOnboardingHub' from Dev to Test."
        ],
        interviewQ: "When would you choose native Power Platform Pipelines vs. Azure DevOps / GitHub Actions?",
        interviewA: "Use native Power Platform Pipelines for citizen/low-code teams needing fast, governed Dev->Test->Prod promotion with minimal DevOps overhead. Use Azure DevOps / GitHub Actions when you require Git source control (unpacking solutions), pull request code reviews, automated unit/UI tests, or pro-code PCF/plugin builds.",
        selfCheck: [
          { q: "Do Power Platform Pipelines automatically export as Managed Solutions?", a: "Yes, target environments receive Managed Solutions." },
          { q: "What licensing feature do native Pipelines typically require on target environments?", a: "Managed Environments." }
        ]
      },
      {
        id: "day-44",
        label: "Day 44",
        title: "CI/CD with GitHub Actions / Azure DevOps",
        concept: "Enterprise ALM uses GitHub Actions (`microsoft/powerplatform-actions`) or Azure DevOps Power Platform Build Tools with an Entra ID Service Principal (Application User) to export, unpack XML/YAML into Git, pack as Managed, and deploy across environments.",
        mindsetShift: "Git becomes the single source of truth—even for low-code! Unpacking solutions lets senior devs review diffs in Pull Requests.",
        practice: [
          "Create an Entra ID App Registration (Service Principal) and add it as an Application User with System Administrator role in Dev/Test.",
          "Author a GitHub Actions workflow `.github/workflows/export-solution.yml` that authenticates with Service Principal, exports `EmployeeOnboardingHub`, unpacks it with `pac solution unpack`, and commits to Git.",
          "Author a second workflow to pack Managed and deploy to Test."
        ],
        interviewQ: "Why should CI/CD pipelines authenticate to Dataverse using a Service Principal instead of a human user's username/password?",
        interviewA: "Human accounts have MFA, password expiration, and break when an employee leaves. A Service Principal (Application User) supports non-interactive OAuth2/Federated Credentials, granular Dataverse security roles, and uninterrupted automation.",
        selfCheck: [
          { q: "Why run `solution unpack` before committing to Git?", a: "A `.zip` file is binary and un-diffable; unpacking extracts readable XML/JSON/YAML for PR reviews." },
          { q: "What is the GitHub Actions official repo for Power Platform?", a: "microsoft/powerplatform-actions." }
        ]
      },
      {
        id: "day-45",
        label: "Day 45",
        title: "Environment Strategy",
        concept: "An enterprise Environment Strategy separates workloads: Default (personal productivity, locked down with strict DLP), Developer (individual maker sandboxes), Shared Dev, Test/UAT (Managed), and Production (Managed, backed up, restricted).",
        mindsetShift: "Never let 'Default' become your Production environment. Architects design environment routing, Managed Environments, and capacity governance.",
        practice: [
          "Draft an Environment Strategy diagram for a 2,000-employee company hosting the Employee Onboarding Hub.",
          "Define who gets Maker access in Dev vs. User access in Prod.",
          "Document backup/restore retention (Sandbox vs. Production) and Developer Environment cleanup policies."
        ],
        interviewQ: "How should an organization govern the Default environment?",
        interviewA: "Rename it clearly (e.g., 'Personal Productivity'), apply a strict DLP policy allowing only M365/Teams/SharePoint (blocking HTTP/Custom Connectors/External DBs), disable Dataverse-heavy enterprise apps there, and route serious projects to dedicated Dev->Test->Prod environments.",
        selfCheck: [
          { q: "Which environment type has automatic daily backups retained longer (up to 28 days)?", a: "Production environments." },
          { q: "Who should have System Administrator in Production?", a: "Only a tiny break-glass/ALM Service Principal group—never everyday developers." }
        ]
      },
      {
        id: "day-46",
        label: "Day 46",
        title: "DLP Policies (Data Loss Prevention)",
        concept: "DLP Policies classify connectors into 3 buckets: **Business** (sensitive internal data like Dataverse, SharePoint, SQL), **Non-Business** (general connectors), and **Blocked** (Twitter, personal Dropbox, etc.). Connectors in Business CANNOT share data with Non-Business in the same app/flow.",
        mindsetShift: "DLP is your #1 security guardrail against accidental data exfiltration (e.g., a maker emailing Dataverse HR salaries via a personal Gmail connector).",
        practice: [
          "Open Power Platform Admin Center (`admin.powerplatform.microsoft.com`) -> Policies -> Data policies.",
          "Design a 'Strict HR Production DLP' policy: put Dataverse, SharePoint, Teams, Approvals, and your Custom Connector in **Business**; put Gmail, Twitter, Dropbox in **Blocked**.",
          "Review HTTP / Custom Connector endpoint filtering (allowing `https://api.company.com/*` while blocking `*`)."
        ],
        interviewQ: "A maker builds a flow that reads from Dataverse (Business) and posts to Slack (Non-Business). What happens when you apply the DLP policy?",
        interviewA: "The flow is immediately suspended/blocked from running because Power Platform prevents data from flowing across Business and Non-Business boundaries within the same app or flow.",
        selfCheck: [
          { q: "Can a connector in 'Business' talk to a connector in 'Non-Business'?", a: "No, they are strictly isolated." },
          { q: "Can you restrict specific URLs inside the HTTP or Custom Connector via DLP?", a: "Yes, using Connector Endpoint Filtering." }
        ]
      },
      {
        id: "day-47",
        label: "Day 47",
        title: "CoE (Center of Excellence) Starter Kit",
        concept: "The Microsoft CoE Starter Kit is a set of Dataverse solutions, flows, and Power BI dashboards that inventory every app, flow, maker, and orphaned resource across your tenant—enabling governance, compliance archiving, and adoption tracking.",
        mindsetShift: "At enterprise scale (500+ makers), you cannot govern via spreadsheets. CoE automates maker onboarding, orphaned flow reassignment (when employees leave), and unused app archiving.",
        practice: [
          "Review the CoE Starter Kit components: Core Components (Inventory), Governance Components (Inactivity & Orphaned objects), and Nurture Components.",
          "Design an 'Orphaned Flow' governance workflow: when an employee enters Offboarding in your Onboarding Hub, check if they own any Production flows!",
          "Review the Power BI CoE Dashboard KPIs."
        ],
        interviewQ: "An employee who built 12 critical Power Automate flows leaves the company. How does CoE Starter Kit help prevent business disruption?",
        interviewA: "CoE's Orphaned Object flows detect when a maker's Entra ID account is disabled/deleted, alert the Power Platform Admin and their manager, and provide an admin app to reassign ownership or convert flows to Service Principal Connection References.",
        selfCheck: [
          { q: "Where does the CoE Starter Kit store its tenant-wide inventory?", a: "In Dataverse tables inside a dedicated Governance environment." },
          { q: "What is an 'orphaned' app or flow?", a: "A resource whose owner has left the organization or no longer has a valid license." }
        ]
      },
      {
        id: "day-48",
        label: "Day 48",
        title: "Power Platform CLI (`pac CLI`)",
        concept: "The `pac` CLI is the pro-developer command-line tool for Power Platform: authenticating (`pac auth`), exporting/unpacking/packing solutions (`pac solution`), managing PCF controls (`pac pcf`), and deploying portals (`pac paportal`).",
        mindsetShift: "If you use Git and VS Code, `pac CLI` is your daily driver—turning manual browser clicks into repeatable terminal scripts.",
        practice: [
          "Install Power Platform CLI (`winget install Microsoft.PowerAppsCLI` or VS Code Power Platform Tools extension).",
          "Run `pac auth create` to connect to your Dev environment and `pac org who` to verify.",
          "Export and unpack your `EmployeeOnboardingHub` solution locally into a `solutions/` folder in your Git repo."
        ],
        interviewQ: "Name 4 `pac` CLI commands you use in a typical pro-code Power Platform workflow.",
        interviewA: "`pac auth create` (authenticate), `pac solution export` (download solution), `pac solution unpack` (extract to source-controllable files), and `pac solution pack` / `pac solution import` (build and deploy).",
        selfCheck: [
          { q: "Which `pac` command lists your saved environment connections?", a: "pac auth list." },
          { q: "Which `pac` command converts an unpacked folder back into a `.zip` solution?", a: "pac solution pack." }
        ]
      },
      {
        id: "day-49",
        label: "Day 49",
        title: "PCF (Power Apps Component Framework)",
        concept: "PCF lets pro-code developers build reusable custom UI controls in TypeScript + React (e.g., an interactive onboarding timeline, signature pad, or masked SSN input) that bind natively to Dataverse fields or datasets in Model-Driven and Canvas Apps.",
        mindsetShift: "If you know React/TypeScript, PCF is how you overcome any UI limitation in Model-Driven or Canvas Apps—while keeping full ALM packaging inside your Solution.",
        practice: [
          "Scaffold a sample PCF control using `pac pcf init --namespace obh --name OnboardingStepper --template field --framework react`.",
          "Inspect `ControlManifest.Input.xml` and `index.ts` (`init`, `updateView`, `getOutputs`).",
          "Run `npm start` to preview the control in the local PCF Test Harness."
        ],
        interviewQ: "What are the 4 lifecycle methods of a standard PCF control?",
        interviewA: "`init` (initializes state and subscribes to events), `updateView` (called whenever Dataverse data or container size changes), `getOutputs` (returns updated bound value back to the host form), and `destroy` (cleanup on unmount).",
        selfCheck: [
          { q: "What file defines a PCF control's bound properties and resources?", a: "ControlManifest.Input.xml." },
          { q: "Can PCF controls be used in both Model-Driven and Canvas Apps?", a: "Yes (though Canvas Apps require enabling the PCF feature and have minor dataset differences)." }
        ]
      },
      {
        id: "day-50",
        label: "Day 50",
        title: "SPFx Refresher & Microsoft Graph API",
        concept: "SharePoint Framework (SPFx) builds modern SharePoint/Teams web parts in TypeScript/React and calls Microsoft Graph API (`/users`, `/groups`, `/sites`) via `MSGraphClientV3`. Knowing how SPFx, Graph, and Power Platform coexist makes you a rare hybrid M365 Architect.",
        mindsetShift: "You already have 10 years of SharePoint! Positioning SPFx + Graph alongside Power Platform lets you design solutions that span Intranet portals, Teams tabs, and Dataverse seamlessly.",
        practice: [
          "Review how SPFx `AadHttpClient` and `MSGraphClientV3` authenticate without storing secrets.",
          "Design an integration pattern: an SPFx 'My Onboarding' web part on the SharePoint Intranet that embeds your Copilot Studio agent or queries Dataverse/Graph.",
          "Write out the Graph API endpoints needed during onboarding/offboarding (`POST /users`, `POST /groups/{id}/members/$ref`, `POST /users/{id}/revokeSignInSessions`)."
        ],
        interviewQ: "When would you build an SPFx web part vs. a Power Apps Canvas/Custom Page embedded in SharePoint?",
        interviewA: "Use SPFx when the UI lives natively inside a SharePoint Intranet page, requires anonymous/unlicensed SharePoint viewer access without Power Apps licensing, or needs deep SharePoint page context/Graph integration. Use Power Apps when rapid CRUD, connectors, and mobile offline/Dataverse workflows are primary.",
        selfCheck: [
          { q: "Which Microsoft Graph endpoint revokes all active user tokens during offboarding?", a: "POST /users/{id}/revokeSignInSessions." },
          { q: "Does SPFx require Power Apps per-user licensing?", a: "No, SPFx runs under standard SharePoint Online / M365 licensing." }
        ]
      },
      {
        id: "lab-5",
        label: "Weekend Lab 5",
        title: "Package as Managed Solution & Deploy Dev → Test → Prod",
        isLab: true,
        duration: "4 Hours",
        concept: "Execute a complete enterprise ALM release: parameterize all URLs/connections, export and unpack via `pac CLI` into Git, and deploy as a Managed Solution to Test/Prod via Power Platform Pipelines or GitHub Actions.",
        mindsetShift: "You have officially crossed from 'app maker' to 'Enterprise ALM Architect'—your entire Onboarding Hub is version-controlled, environment-agnostic, and deployable with zero manual clicks in Prod.",
        practice: [
          "Run Solution Checker in Dev and resolve any High/Critical warnings.",
          "Verify all Environment Variables have empty Current Values and all flows use Connection References.",
          "Use `pac solution export` + `pac solution unpack` to commit the full solution source to your GitHub repo.",
          "Deploy the Managed Solution to your Test environment via Power Platform Pipelines (or `pac solution import` / GitHub Action).",
          "Verify in Test that Solution Layers show ONLY Managed layers (no Active unmanaged layer) and test the end-to-end app."
        ],
        interviewQ: "How do you prove to an enterprise security team that your Power Platform solution is production-ready?",
        interviewA: "Show clean Solution Checker results, Managed-only layers in Test/Prod, parameterized Environment Variables & Key Vault secrets, Service Principal Connection References, DLP compliance, and Git-tracked unpacked source code.",
        selfCheck: [
          { q: "Did Solution Checker pass with zero Critical errors?", a: "Verify in Solutions -> Solution Checker." },
          { q: "Is your unpacked solution committed to GitHub?", a: "Check `git status` and GitHub repo." }
        ]
      }
    ]
  },
  {
    id: "m3-phase6",
    month: "Month 3",
    title: "Phase 6: Certification & Capstone Polish (Days 51–60)",
    items: [
      {
        id: "day-51",
        label: "Day 51",
        title: "PL-400 Mock Drill: Dataverse & Plugins/Scripting",
        concept: "PL-400 (Power Platform Developer) tests Dataverse data modeling, Client API (`formContext`), Custom Connectors, Azure Functions, and C# Dataverse Plugins (`IPlugin`, `IServiceProvider`, Pre-Operation vs. Post-Operation).",
        mindsetShift: "Even if you prefer low-code, a Senior Developer/Architect knows when a synchronous C# Plugin (Pre-Operation validation) beats an asynchronous Power Automate flow.",
        practice: [
          "Take a 25-question PL-400 practice assessment on Microsoft Learn.",
          "Review the Dataverse Event Execution Pipeline (Pre-Validation -> Pre-Operation -> Main Operation -> Post-Operation).",
          "Write down 3 weak areas from your practice score and review the official MS Learn docs for each."
        ],
        interviewQ: "When should you write a synchronous Dataverse Plugin instead of a Power Automate flow?",
        interviewA: "Use a synchronous Pre-Operation/Post-Operation Plugin when you need atomic database transactions (rollback on failure), sub-second UI feedback before save completes, or complex validation that cannot be bypassed by API imports.",
        selfCheck: [
          { q: "In which Plugin stage can you modify field values before they hit the database without an extra Update call?", a: "Pre-Operation (Stage 20)." },
          { q: "Are Power Automate Dataverse triggers synchronous or asynchronous?", a: "Asynchronous." }
        ]
      },
      {
        id: "day-52",
        label: "Day 52",
        title: "PL-400 Mock Drill: PCF, Power Automate & Integrations",
        concept: "Focus on PL-400 integration objectives: OAuth2 Custom Connectors, Azure Service Bus/Webhooks, Flow Concurrency/Error Handling, and PCF manifest/lifecycle.",
        mindsetShift: "Read exam questions for keywords: 'must roll back', 'real-time', 'low cost', 'no code', 'external users'—each keyword points to a specific Microsoft-recommended pattern.",
        practice: [
          "Complete a 25-question PL-400 integration & PCF drill.",
          "Review `Xrm.WebApi.retrieveMultipleRecords` vs. OData fetch limits.",
          "Verify you can explain every step of your Weekend Lab 4 Azure Function + Try/Catch flow from memory."
        ],
        interviewQ: "A requirement states: 'External partners must submit warranty claims, and attachments over 50MB must be stored cheaply.' What architecture do you choose?",
        interviewA: "Power Pages for authenticated external partner intake (Contact-scoped Table Permissions), Dataverse for claim metadata, and Azure Blob Storage (via SAS URL / Custom Connector) for >50MB attachments.",
        selfCheck: [
          { q: "What is the max file size for a Dataverse File column?", a: "Up to 128 MB (configurable), though Azure Blob is cheaper at multi-TB scale." },
          { q: "Which tool registers Webhooks and Service Bus endpoints in Dataverse?", a: "Plugin Registration Tool (PRT) or `pac tool prt`." }
        ]
      },
      {
        id: "day-53",
        label: "Day 53",
        title: "PL-600 Mock Drill: Solution Architect Discovery & Envisioning",
        concept: "PL-600 (Solution Architect) is NOT about clicking buttons—it's about requirements gathering, Fit-Gap analysis, licensing optimization, data migration strategy, and identifying non-functional requirements (NFRs: volume, concurrency, compliance).",
        mindsetShift: "Stop jumping straight to 'I'll build a Canvas App.' Architects ask about data volume, external users, licensing budget, compliance (GDPR/HIPAA), and 3-year TCO first.",
        practice: [
          "Take a 25-question PL-600 Architecture assessment on MS Learn.",
          "Write a 1-page Fit-Gap Analysis for your Employee Onboarding Hub (Out-of-the-box Model-Driven vs. Configured BPF/Business Rules vs. Custom Page/Azure Function).",
          "Identify 5 NFRs (e.g., 500 concurrent hires/month, 7-year audit retention, SOC2 field security)."
        ],
        interviewQ: "A stakeholder demands a pixel-perfect Canvas App for 5,000 internal HR cases/day with complex 12-tab forms. How do you push back as an Architect?",
        interviewA: "Explain that a 12-tab Canvas App creates massive formula maintenance debt, accessibility risks, and slow load times. Recommend a Model-Driven App for 90% of the structured tabs and embed 1–2 Custom Pages only where bespoke UX is genuinely needed.",
        selfCheck: [
          { q: "What is the goal of a Fit-Gap Analysis?", a: "Maximize out-of-the-box/low-code fit before approving expensive pro-code customizations." },
          { q: "Name 3 critical NFRs every Architect must clarify upfront.", a: "Data volume/growth, security/compliance, and integration latency/throughput." }
        ]
      },
      {
        id: "day-54",
        label: "Day 54",
        title: "PL-600 Mock Drill: Security, ALM & Data Migration",
        concept: "PL-600 heavily tests Business Unit restructuring, Team types (Owner vs. Access Teams), Data Migration sequencing (Parent tables before Child tables, disabling plugins/flows during bulk load), and ALM governance.",
        mindsetShift: "During a SharePoint-to-Dataverse migration, leaving onboarding notification flows turned ON will spam 10,000 employees! Always disable automated flows/plugins during initial data migration.",
        practice: [
          "Write a Data Migration Runbook for migrating legacy SharePoint Onboarding Lists into Dataverse (Order: Departments -> Users/Managers -> New Hires -> Tasks -> Equipment).",
          "Review Owner Teams vs. Access Teams (when ad-hoc record sharing is needed for thousands of records).",
          "Complete a timed 30-question PL-600 mock exam."
        ],
        interviewQ: "You are migrating 200,000 legacy records from SharePoint into Dataverse. What steps do you take to maximize speed and prevent side effects?",
        interviewA: "Disable non-essential Power Automate flows and async plugins before migration, load parent tables before child tables, use Alternate Keys for idempotent Upserts, batch requests via Azure Data Factory or KingswaySoft/SSIS, and re-enable automation afterward.",
        selfCheck: [
          { q: "When should you use Access Teams instead of Owner Teams?", a: "When users need ad-hoc dynamic sharing on specific records without creating thousands of permanent Owner Teams." },
          { q: "Why load Departments before New Hires during migration?", a: "To satisfy foreign-key Lookup integrity." }
        ]
      },
      {
        id: "day-55",
        label: "Day 55",
        title: "Full Certification Readiness & Weak-Area Remediation",
        concept: "Consolidate PL-400 and PL-600 weak areas, book your target exam date, and review Microsoft's official exam sandbox/case-study format.",
        mindsetShift: "Case-study questions give you 500 words of requirements—read the questions first, then scan the text for licensing, security, and volume constraints.",
        practice: [
          "Review all bookmarked days across Modules 1–5 in this portal.",
          "Retake any missed mock questions and write 1-sentence rules in your Study Notes.",
          "Schedule your PL-400 or PL-600 exam (or set a firm target date)."
        ],
        interviewQ: "How do you stay current with rapid Power Platform & Copilot Studio releases as a Senior Architect?",
        interviewA: "Track the Microsoft Release Wave 1 & Wave 2 plans, test new features in a Developer environment before recommending them to clients, and monitor the CoE/Admin Center Message Center for deprecations.",
        selfCheck: [
          { q: "Have you cleared all bookmarked review items from Modules 1–5?", a: "Filter by 'Bookmarked only' in the sidebar to verify." },
          { q: "Do you have a target exam date?", a: "Write it in your Job Switch Tracker!" }
        ]
      },
      {
        id: "day-56",
        label: "Day 56",
        title: "Capstone Architecture Diagram & Documentation",
        concept: "Senior Architects communicate visually. Create a clean, executive-ready Architecture Diagram and `README.md` for your GitHub portfolio showing Dataverse, Model-Driven, Power Pages, Copilot Studio, Azure Functions, and ALM.",
        mindsetShift: "A well-documented GitHub architecture repo with diagrams proves your senior capability before you even speak in an interview.",
        practice: [
          "Review the Capstone Blueprint tab in this portal and customize the ERD & Architecture Diagram for your exact implementation.",
          "Capture clean screenshots of your Model-Driven App, BPF, Custom Page, Copilot Studio Adaptive Card, and Flow Try/Catch.",
          "Add them to a `docs/` folder in your GitHub repo and link them in `README.md`."
        ],
        interviewQ: "Can you walk us through an end-to-end architecture you personally designed and built?",
        interviewA: "Use your Employee Onboarding & Offboarding Hub: state the business problem, explain why Dataverse + Model-Driven + Power Pages replaced SharePoint Lists, highlight Copilot Studio + Azure Function integration, and close with Managed ALM & DLP governance.",
        selfCheck: [
          { q: "Does your GitHub README include an Architecture Diagram and screenshots?", a: "Verify your repo looks portfolio-ready." },
          { q: "Did you scrub any tenant IDs, emails, or secrets from screenshots?", a: "Always sanitize before pushing to a public repo!" }
        ]
      },
      {
        id: "day-57",
        label: "Day 57",
        title: "5-Minute Executive Demo Script",
        concept: "In Senior/Architect interviews, you often get 5 minutes to demo a project. Structure it as: 30s Business Problem -> 3m Live/Video End-to-End Flow -> 90s Architecture, Security & ALM Highlights.",
        mindsetShift: "Never spend 4 minutes clicking through table columns! Show the business value (Candidate -> AI Agent -> HR Model-Driven App -> Automated IT Provisioning) and explain the 'why' behind your choices.",
        practice: [
          "Write a timed 5-minute demo script covering: 1) External Candidate on Power Pages, 2) New Hire Buddy AI Agent in Teams, 3) HR Manager in Model-Driven App + BPF, 4) Azure Function + Try/Catch Flow, 5) Managed Solution ALM.",
          "Record a 5-minute dry-run video (Loom/OBS/Teams) and watch it back to trim filler words.",
          "Save your demo script in your Study Notes."
        ],
        interviewQ: "If a CIO asks 'Why did we pay for Dataverse and Copilot Studio instead of SharePoint Lists?', what is your 60-second answer?",
        interviewA: "SharePoint Lists hit delegation, security, and relational limits quickly at enterprise scale. Dataverse gives us row/column-level security, audit compliance, and rapid Model-Driven + Power Pages delivery from one database—while Copilot Studio deflects repetitive HR/IT tickets directly in Teams.",
        selfCheck: [
          { q: "Does your demo fit comfortably under 5 minutes?", a: "Time yourself once from start to finish." },
          { q: "Do you highlight Security and ALM, not just UI?", a: "Architects always highlight governance." }
        ]
      },
      {
        id: "day-58",
        label: "Day 58",
        title: "Resume Bullet Rewrite (SharePoint/Canvas → Senior Architect)",
        concept: "Reframe your 10 years of SharePoint + 5 years of Canvas/Automate experience using Senior Architect verbs: Architected, Governed, Automated ALM, Migrated, Reduced TCO, Enforced RBAC/DLP.",
        mindsetShift: "Don't list 'Built Canvas Apps and SharePoint lists.' List 'Architected enterprise Power Platform solutions, migrating legacy SharePoint workloads to Dataverse with Managed ALM, DLP governance, and AI/Azure integrations.'",
        practice: [
          "Open the 'Months 4–6 Job Switch' tab in this portal and review the Before/After resume bullet templates.",
          "Rewrite your top 6 resume bullets to highlight Dataverse, Model-Driven, Copilot Studio, Azure Functions, and ALM alongside your SharePoint Online expertise.",
          "Update your LinkedIn Headline and About section to target Senior Power Platform Developer / Tech Lead / Solution Architect."
        ],
        interviewQ: "Your resume shows 10 years of SharePoint and Canvas Apps. Why are you ready for a Senior Solution Architect role now?",
        interviewA: "My 10 years in SharePoint/M365 give me deep enterprise domain intuition (permissions, content governance, user adoption), and I've deliberately leveled up into Dataverse relational modeling, Converged Model-Driven/Power Pages apps, Copilot Studio AI agents, Azure integrations, and Managed CI/CD ALM.",
        selfCheck: [
          { q: "Do your resume bullets quantify impact (time saved, error reduction, users supported)?", a: "Add metrics wherever possible." },
          { q: "Are PL-400/PL-600 and Copilot Studio keywords visible for ATS?", a: "Verify LinkedIn & resume keyword match." }
        ]
      },
      {
        id: "day-59",
        label: "Day 59",
        title: "System Design Interview Practice",
        concept: "Architect interviews include open-ended whiteboarding: 'Design a Global Field Service / Vendor Portal / Expense Approval System for 20,000 users.' Use a 5-step framework: 1) Clarify NFRs, 2) Data & Security Model, 3) App Surfaces, 4) Integrations & Error Handling, 5) ALM & Governance.",
        mindsetShift: "Think out loud, state trade-offs (licensing vs. scalability), and draw the boundaries clearly.",
        practice: [
          "Practice whiteboarding 2 system design prompts (15 mins each): A) Global Vendor Onboarding Portal (External + Internal); B) Enterprise IT Incident & Asset Management with AI Triage.",
          "For each, explicitly state: Tables & Ownership, Security Roles/BUs, App choices, Azure/Flow error handling, and DLP/ALM.",
          "Review your answers against the 5-step framework."
        ],
        interviewQ: "Design a multi-country Expense Approval system for 15,000 employees where regional managers must only see their own country's expenses and receipts must be retained for 7 years.",
        interviewA: "Use Dataverse with Country-level Business Units (or BU hierarchy) and User/Team-owned Expense tables. Store receipts in SharePoint/Azure Blob with retention policies. Build a Model-Driven App + Custom Page for Managers, Canvas/Teams mobile entry for Employees, Try/Catch Power Automate + Approvals for routing, and Managed Solutions via Pipelines.",
        selfCheck: [
          { q: "Did you ask clarifying questions (volume, external users, licensing) before designing?", a: "Always start with NFRs." },
          { q: "Did you address error handling, DLP, and ALM?", a: "Never end a system design without governance." }
        ]
      },
      {
        id: "day-60",
        label: "Day 60",
        title: "Final Capstone Review & Launch Months 4–6 Job Switch",
        concept: "Congratulations! You've completed the 60-day upskilling curriculum. Now transition into the Months 4–6 Job Switch Execution phase: targeted applications to GCCs, Microsoft Partners, and Enterprise IT teams, mock interviews, and continuous portfolio refinement.",
        mindsetShift: "You are no longer 'just a SharePoint/Canvas developer'—you are a full-stack Microsoft Power Platform Solution Architect.",
        practice: [
          "Export a backup JSON of your progress and study notes from the top bar of this portal.",
          "Switch to the 'Months 4–6 Job Switch' tab and check off your Portfolio, Certification, and Resume readiness items.",
          "Apply to your first 5 target Senior Power Platform / Solution Architect roles this week and book 1 mock interview."
        ],
        interviewQ: "What is your 90-day plan if hired as our Senior Power Platform Architect?",
        interviewA: "Days 1–30: Audit existing environments, DLP policies, licensing, and CoE visibility. Days 31–60: Establish Managed ALM pipelines, solution standards, and quick-win governance. Days 61–90: Architect and deliver the flagship Dataverse/Copilot Studio modernization initiative with measurable ROI.",
        selfCheck: [
          { q: "Is your Onboarding Hub GitHub repo clean, documented, and public?", a: "Verify your repo link." },
          { q: "Have you exported your progress backup JSON?", a: "Click Export in the header." }
        ]
      }
    ]
  }
];
