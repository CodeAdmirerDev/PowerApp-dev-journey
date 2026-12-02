window.CURRICULUM_M2 = [
  {
    id: "m2-mod3",
    month: "Month 2",
    title: "Module 3: Copilot Studio & AI Agents (Days 21–30)",
    items: [
      {
        id: "day-21",
        label: "Day 21",
        title: "Copilot Studio Architecture (Generative vs. Classic)",
        concept: "Microsoft Copilot Studio enables building enterprise AI agents that combine Generative Orchestration (LLM dynamically selecting tools, knowledge, and topics) with Classic deterministic Topic trees for compliance-critical workflows.",
        mindsetShift: "Earlier chatbots relied on rigid keyword triggers. Modern Copilot Studio uses Generative Orchestration to reason over user intent, chain multiple Actions/Knowledge sources, and fall back to deterministic Topics only when strict step-by-step control is required.",
        practice: [
          "Open copilotstudio.microsoft.com in your Developer/Trial environment and create a new agent named 'New Hire Buddy'.",
          "Enable Generative Orchestration in Settings -> Generative AI.",
          "Write a clear Agent Description and System Instructions defining its persona as an HR & IT Onboarding Assistant."
        ],
        interviewQ: "When should you use Generative Orchestration vs. Classic deterministic Topics in Copilot Studio?",
        interviewA: "Use Generative Orchestration for open-ended Q&A, multi-intent routing, and dynamic tool selection. Use deterministic Classic Topics for regulated, auditable, or exact-sequence flows (e.g., offboarding legal acknowledgments or PII verification) where you cannot risk LLM phrasing drift.",
        selfCheck: [
          { q: "What does Generative Orchestration replace?", a: "Manual NLU trigger-phrase matching for routing between topics, actions, and knowledge." },
          { q: "Why write a detailed Agent Description & Tool Description?", a: "The orchestrator LLM reads those descriptions to decide when to invoke each tool or topic." }
        ]
      },
      {
        id: "day-22",
        label: "Day 22",
        title: "Knowledge Grounding (SharePoint & Dataverse)",
        concept: "Knowledge sources ground the agent's responses in your organization's real data—SharePoint document libraries (HR policies, handbooks), Dataverse tables, or public URLs—dramatically reducing hallucinations.",
        mindsetShift: "Your SharePoint Online expertise shines here! Instead of building a Canvas search screen over SharePoint HR libraries, you connect the SharePoint library directly as a Copilot Studio Knowledge Source.",
        practice: [
          "Create a SharePoint Document Library 'HR Onboarding Policies' and upload 2–3 sample policy docs (e.g., Remote Work Policy, Laptop Care Guide, Expense Policy).",
          "Add that SharePoint URL as a Knowledge Source in your 'New Hire Buddy' agent.",
          "Also add your Dataverse 'Department' table as a Knowledge Source so the agent can answer 'Who is the Engineering Department Head?'."
        ],
        interviewQ: "What happens if a user asks the agent about a confidential HR document stored in SharePoint that they don't have permission to view?",
        interviewA: "When Microsoft Entra ID authentication is enabled, Copilot Studio uses delegated user permissions (Microsoft Graph / SharePoint search index) so the agent only retrieves and cites SharePoint documents the signed-in user is authorized to read.",
        selfCheck: [
          { q: "Do you need to manually chunk and embed SharePoint PDFs in Copilot Studio?", a: "No, Copilot Studio indexes and retrieves grounded snippets automatically." },
          { q: "Can Dataverse tables be used as Knowledge Sources?", a: "Yes, structured Dataverse tables can be added directly as knowledge." }
        ]
      },
      {
        id: "day-23",
        label: "Day 23",
        title: "Designing Topics (Triggers, Questions, Conditions)",
        concept: "Topics are structured conversation flows using Trigger descriptions, Question nodes (capturing typed user input into Variables), Condition branches, and Message/Action nodes.",
        mindsetShift: "Think of a Topic like a conversational Power Automate flow—with local Topic variables and Global variables shared across the conversation session.",
        practice: [
          "Create a Topic 'Check Onboarding Status' with a clear description so Generative Orchestration routes status questions to it.",
          "Add a Question node asking for the New Hire's Employee Email (or Auto-Number ONB-XXXX) and store it in `Topic.EmployeeEmail`.",
          "Add a Condition node checking if the email ends with your company domain before proceeding."
        ],
        interviewQ: "How do Global Variables differ from Topic Variables in Copilot Studio?",
        interviewA: "Topic variables are scoped to a single topic execution, whereas Global variables persist across the entire user session (e.g., `Global.UserEmail` or `Global.EmployeeRecordId`) so the user isn't asked for their ID repeatedly across different topics.",
        selfCheck: [
          { q: "What happens if a variable already has a value before a Question node runs?", a: "By default, Copilot Studio skips asking the question unless 'Always ask' is configured." },
          { q: "What makes a good Topic description under Generative Orchestration?", a: "A concise, action-oriented sentence explaining what the topic handles and when to use it." }
        ]
      },
      {
        id: "day-24",
        label: "Day 24",
        title: "Entities & Slot Filling",
        concept: "Entities (Email, DateTime, Number, or Custom Closed Lists/Regex) let Copilot Studio extract structured data from natural-language sentences (slot filling) rather than forcing rigid one-word answers.",
        mindsetShift: "Instead of forcing users through 5 separate form dropdowns, slot filling extracts 'I need a MacBook Pro delivered by next Monday' into `EquipmentType=Laptop` and `NeededBy=2026-12-07` in one turn.",
        practice: [
          "Create a Custom Closed-List Entity 'Equipment Category' with values: Laptop, Monitor, Security Badge, Headset (plus synonyms like 'MacBook', 'PC', 'Keycard').",
          "Create a Topic 'Request Equipment' with Question nodes bound to 'Equipment Category' and 'Date' entities.",
          "Test typing 'I need a MacBook by Friday' in the Test Pane and verify slot filling skips redundant prompts."
        ],
        interviewQ: "How does slot filling improve UX in enterprise agents compared to traditional form-based chatbots?",
        interviewA: "Slot filling parses multiple entities from a single user utterance and populates corresponding variables automatically, only prompting for missing required slots—cutting conversation turns in half.",
        selfCheck: [
          { q: "What are the two types of Custom Entities in Copilot Studio?", a: "Closed List (with synonyms) and Regular Expression (Regex, e.g., ONB-\\d{4})." },
          { q: "What happens when a user provides an unrecognized value for a Closed List entity?", a: "The agent re-prompts up to the configured retry limit before escalating." }
        ]
      },
      {
        id: "day-25",
        label: "Day 25",
        title: "Generative Answers & Moderation",
        concept: "Generative Answers synthesize grounded responses from Knowledge Sources with inline citations. Architects tune Content Moderation levels (Low/Medium/High) and custom system instructions to control tone, fallback behavior, and strictness.",
        mindsetShift: "Never deploy an unmoderated LLM. Architects configure High/Medium moderation for HR/Legal bots and instruct the model to say 'I don't have that policy on file—let me connect you to HR' rather than guessing.",
        practice: [
          "Configure the Conversational Boosting / Generative Answers node to cite SharePoint sources explicitly.",
          "Set Content Moderation to 'Medium' or 'High' for HR policy accuracy.",
          "Test asking an out-of-scope question (e.g., 'What is the stock price of Microsoft?') and verify the agent politely declines and stays grounded."
        ],
        interviewQ: "How do you prevent an HR Copilot Studio agent from hallucinating company leave policies?",
        interviewA: "Disable general web knowledge, restrict Knowledge Sources strictly to approved SharePoint HR libraries, set Content Moderation to High, add system instructions forbidding speculation, and enable source citations so employees can click through to the official PDF.",
        selfCheck: [
          { q: "What does Content Moderation control?", a: "The trade-off between answer completeness and strict grounding/safety filtering." },
          { q: "Why disable 'Allow the AI to use its own general knowledge' for HR bots?", a: "To ensure answers come strictly from verified internal policies, not generic internet training data." }
        ]
      },
      {
        id: "day-26",
        label: "Day 26",
        title: "Agent Actions / Tools (Power Automate + Dataverse)",
        concept: "Actions (Tools) let the agent read and write live enterprise data—by invoking Power Automate Agent Flows, Dataverse connectors, or REST APIs—and return structured outputs back to the conversation.",
        mindsetShift: "In Canvas Apps, you call `Flow.Run()` on button click. In Copilot Studio, the LLM itself decides when to call your Power Automate flow and supplies the input parameters extracted from the chat!",
        practice: [
          "Build a Power Automate flow triggered by 'When an agent calls a flow' that accepts `EmployeeEmail` and `EquipmentType`, looks up the New Hire in Dataverse, and creates an 'Equipment Request' row.",
          "Return the generated Request ID and Status back to Copilot Studio.",
          "Register the flow as an Agent Action in 'New Hire Buddy' with clear input/output descriptions."
        ],
        interviewQ: "What makes a Power Automate flow eligible to be called as a Copilot Studio Agent Action, and what latency limit must you watch?",
        interviewA: "It must use the 'When an agent calls a flow' (or Skills/Copilot Studio) trigger and 'Respond to the agent' action, live in the same Dataverse environment/solution, and complete synchronously within the ~100-second connector timeout (ideally <10s for good chat UX).",
        selfCheck: [
          { q: "Why are clear parameter descriptions critical on Agent Actions?", a: "The Generative Orchestrator uses them to map chat context into the right flow inputs." },
          { q: "What should you do if an action takes >30 seconds?", a: "Acknowledge immediately, run the heavy work asynchronously, and notify the user in Teams later." }
        ]
      },
      {
        id: "day-27",
        label: "Day 27",
        title: "Adaptive Cards in Agent Chats",
        concept: "Adaptive Cards are platform-agnostic JSON UI cards rendered natively inside Copilot Studio, Microsoft Teams, and Web Chat—perfect for structured intake forms, confirmation summaries, and status cards.",
        mindsetShift: "Instead of 6 back-and-forth text questions for an Equipment Request, send one Adaptive Card with dropdowns and a Submit button directly inside the chat.",
        practice: [
          "Design an Adaptive Card JSON (using adaptivecards.io/designer) showing a New Hire's Onboarding Progress (Total Tasks, Completed Tasks, Status badge).",
          "Add an Adaptive Card node in your 'Check Onboarding Status' topic bound dynamically via Power Fx to the Dataverse flow outputs.",
          "Test rendering the card in the Copilot Studio Test Pane."
        ],
        interviewQ: "Why use Adaptive Cards in Copilot Studio instead of plain Markdown messages?",
        interviewA: "Adaptive Cards provide rich structured layouts (columns, badges, action buttons, input forms) that render natively in MS Teams and web chat, reducing multi-turn friction and capturing validated inputs in a single submission.",
        selfCheck: [
          { q: "What language is used to bind dynamic variables inside Copilot Studio Adaptive Cards?", a: "Power Fx (Formula mode in the Adaptive Card JSON editor)." },
          { q: "Where do Adaptive Cards render best?", a: "Microsoft Teams, Copilot Studio web chat, and Outlook Actionable Messages." }
        ]
      },
      {
        id: "day-28",
        label: "Day 28",
        title: "Autonomous Agents (Event-Driven Triggers)",
        concept: "Autonomous Agents don't wait for a user to type 'Hi'. They wake up on background events—such as a new Dataverse row, an incoming email, or a SharePoint file upload—reason over instructions, and execute actions or escalate for human approval.",
        mindsetShift: "Power Automate handles deterministic 'if-this-then-that' automation. Autonomous Agents handle unstructured events (e.g., parsing a messy vendor onboarding email, checking Dataverse, and drafting an action plan).",
        practice: [
          "Configure an Event Trigger on your agent: 'When a row is added' on the Dataverse 'New Hire' table.",
          "Write agent instructions: when triggered, check the New Hire's Department, look up standard onboarding policies in SharePoint, and post a welcome summary + checklist to the Hiring Manager in Teams.",
          "Review the Activity Map in Copilot Studio to inspect how the agent reasoned through the event."
        ],
        interviewQ: "How do you decide between building a standard Power Automate flow vs. an Autonomous Agent?",
        interviewA: "Use Power Automate when the logic is 100% deterministic, structured, and requires predictable cost/latency. Use an Autonomous Agent when the trigger involves unstructured text (emails, PDFs, tickets) requiring semantic classification, knowledge lookup, and dynamic tool orchestration.",
        selfCheck: [
          { q: "What is the Copilot Studio 'Activity Map' used for?", a: "Tracing every step, knowledge lookup, and tool call an agent made for a trigger or conversation." },
          { q: "Should autonomous agents perform destructive actions without human-in-the-loop?", a: "No—use approval steps or Teams adaptive cards for high-impact writes." }
        ]
      },
      {
        id: "day-29",
        label: "Day 29",
        title: "Authentication & Security (Entra ID)",
        concept: "Copilot Studio supports 'No authentication' (public), 'Authenticate with Microsoft' (Teams/M365), and 'Authenticate manually' (Microsoft Entra ID OAuth2). Entra ID auth populates `System.User.Email` and `System.User.AccessToken` for delegated SharePoint/Dataverse access.",
        mindsetShift: "Never leave an internal HR or IT agent set to 'No authentication'—anyone with the web link could query internal data. Always enforce Entra ID authentication.",
        practice: [
          "Verify your agent's Authentication setting is configured for Microsoft Entra ID ('Authenticate with Microsoft' or manual App Registration).",
          "Inspect `System.User.DisplayName` and `System.User.Email` inside a greeting topic.",
          "Verify that SharePoint Knowledge Source queries respect the signed-in user's permissions."
        ],
        interviewQ: "Why is 'Authenticate with Microsoft' required when grounding an agent on internal SharePoint libraries?",
        interviewA: "SharePoint knowledge grounding uses the signed-in user's Entra ID token to enforce document-level security trimming. Without user authentication, the agent cannot verify who the user is and cannot safely serve restricted SharePoint files.",
        selfCheck: [
          { q: "Which system variable holds the signed-in user's email?", a: "System.User.Email." },
          { q: "What is the risk of 'No authentication' on a custom website bot?", a: "Any anonymous visitor can invoke the agent's knowledge and actions." }
        ]
      },
      {
        id: "day-30",
        label: "Day 30",
        title: "Publishing & Analytics (MS Teams Deployment)",
        concept: "Publishing pushes your agent to channels like Microsoft Teams, Custom Websites, or Copilot for M365. Built-in Analytics track Session Volume, Resolution Rate, Escalation Rate, Abandonment, and CSAT.",
        mindsetShift: "Building the bot is half the job—Architects measure deflection/resolution rates and refine Knowledge Sources and Topic descriptions based on real unanswered queries.",
        practice: [
          "Publish your 'New Hire Buddy' agent and enable the Microsoft Teams channel.",
          "Open the agent in Microsoft Teams (or test in the Demo Website) and run 5 realistic onboarding queries.",
          "Inspect the Analytics dashboard (Engagement, Resolution Rate, Escalation Rate) and export a summary."
        ],
        interviewQ: "Your Copilot Studio agent has a 40% Escalation Rate after launch. How do you diagnose and improve it?",
        interviewA: "Inspect the Analytics -> Session transcripts and Unanswered questions report to see where users dropped off or asked for a human. Common fixes: add missing SharePoint policy docs to Knowledge, refine Tool/Topic descriptions so Generative Orchestration routes accurately, and simplify Question node prompts.",
        selfCheck: [
          { q: "What does Resolution Rate measure in Copilot Studio Analytics?", a: "Percentage of engaged sessions that ended without escalating to a live agent or abandoning." },
          { q: "Must you re-publish after editing Topics or Knowledge?", a: "Yes—changes only go live to channels like Teams after clicking Publish." }
        ]
      },
      {
        id: "lab-3",
        label: "Weekend Lab 3",
        title: "Build the 'New Hire Buddy' AI Agent (SharePoint + Dataverse)",
        isLab: true,
        duration: "4 Hours",
        concept: "Deliver an end-to-end AI Agent grounded in SharePoint HR policy documents that can check onboarding status and log IT Equipment Requests directly into Dataverse, deployed to Microsoft Teams.",
        mindsetShift: "You've bridged SharePoint knowledge, Dataverse transactional data, Power Automate actions, and Generative AI into one unified employee experience.",
        practice: [
          "Verify SharePoint 'HR Onboarding Policies' library is connected as a Knowledge Source with Entra ID auth.",
          "Verify the 'Log Equipment Request' Power Automate Agent Flow creates a real row in your Dataverse 'Equipment Request' table linked to the New Hire.",
          "Verify the 'Check Onboarding Status' topic renders an Adaptive Card with live Rollup task counts from Dataverse.",
          "Publish to Microsoft Teams, test 3 scenarios (HR policy Q&A, Status Adaptive Card, Equipment Request creation), and verify the new row appears in your Model-Driven App."
        ],
        interviewQ: "Describe how your 'New Hire Buddy' agent combines unstructured SharePoint knowledge with structured Dataverse actions.",
        interviewA: "SharePoint document libraries serve as permission-trimmed Knowledge Sources for policy Q&A via Generative Answers, while Power Automate Agent Flows connect the Generative Orchestrator to Dataverse for real-time status lookups (rendered as Adaptive Cards) and transactional Equipment Request creation.",
        selfCheck: [
          { q: "Does asking an HR policy question return a citation to your SharePoint doc?", a: "Test in Teams / Test Pane." },
          { q: "Does requesting a laptop via chat create a row in Dataverse visible in your Model-Driven App?", a: "Verify in the Equipment Requests view." }
        ]
      }
    ]
  },
  {
    id: "m2-mod4",
    month: "Month 2",
    title: "Module 4: Azure & Custom Integrations (Days 31–40)",
    items: [
      {
        id: "day-31",
        label: "Day 31",
        title: "REST API Fundamentals",
        concept: "Enterprise integrations rely on HTTP REST APIs: Methods (GET, POST, PUT, PATCH, DELETE), Headers (`Authorization`, `Content-Type: application/json`), and Status Codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `429 Too Many Requests`, `500/502/503`).",
        mindsetShift: "Canvas/SharePoint makers rarely look past standard connectors. Senior Architects read API docs, understand `PATCH` vs `PUT` (partial vs full update), and design flows that handle `429` throttling and `5xx` transient errors.",
        practice: [
          "Use Postman or PowerShell (`Invoke-RestMethod`) to call a public REST API (e.g., JSONPlaceholder or Microsoft Graph `/me`) and inspect headers and status codes.",
          "Call the Dataverse Web API (`https://<org>.crm.dynamics.com/api/data/v9.2/obh_newhires?$top=5`) or inspect its OData endpoint structure.",
          "Document the difference between `PUT` and `PATCH` in Dataverse Web API updates."
        ],
        interviewQ: "What is the difference between HTTP 401 and HTTP 403, and how does HTTP 429 affect Power Automate?",
        interviewA: "401 Unauthorized means missing/invalid authentication credentials (expired token). 403 Forbidden means authenticated, but lacking permissions/roles. 429 Too Many Requests means API rate-limit throttling—Power Automate honors the `Retry-After` header with exponential backoff if retry policies are configured.",
        selfCheck: [
          { q: "Which HTTP method updates only specific fields of an existing Dataverse row?", a: "PATCH." },
          { q: "What does HTTP 429 indicate?", a: "Rate limiting / throttling—slow down and retry after the Retry-After interval." }
        ]
      },
      {
        id: "day-32",
        label: "Day 32",
        title: "JSON & OData Queries ($select, $filter, $expand)",
        concept: "Dataverse and SharePoint REST APIs use OData v4. Using `$select` (only needed columns), `$filter` (server-side filtering), `$top` (row limit), and `$expand` (fetching parent/child fields in one call) drastically reduces payload size and flow runtimes.",
        mindsetShift: "Never use 'List rows' in Power Automate with no `$select` or `$filter` and then loop with Condition actions! Push filtering and column projection down to OData.",
        practice: [
          "In Power Automate, add a Dataverse 'List rows' action on 'New Hire'.",
          "Set Select columns to `obh_name,obh_employeeemail,obh_startdate` and Filter rows to `obh_status eq 850000000` (your Pre-boarding integer value).",
          "Use Expand Query (`obh_Department($select=obh_name)`) to pull the Department name in the same query, then parse a sample JSON payload with 'Parse JSON'."
        ],
        interviewQ: "Why is specifying `$select` and `$filter` in Dataverse 'List rows' critical for enterprise performance?",
        interviewA: "Without `$select`, Dataverse returns all 50+ columns (including lookup formatting annotations), bloating memory and slowing JSON parsing. Without `$filter`, Power Automate pulls thousands of rows over the network and wastes Power Platform API requests looping through them.",
        selfCheck: [
          { q: "What OData parameter retrieves related parent table columns in one call?", a: "$expand." },
          { q: "In Dataverse OData `$filter`, do you filter Choice columns by label text or integer value?", a: "By integer value (e.g., obh_status eq 850000000)." }
        ]
      },
      {
        id: "day-33",
        label: "Day 33",
        title: "Resilient Power Automate (Try/Catch/Finally)",
        concept: "Enterprise flows use 3 Scope actions: **Try** (main logic), **Catch** (configured to run after Try has failed/timed out/skipped, logging errors via `result('Try')`), and **Finally** (runs regardless, for cleanup/notifications).",
        mindsetShift: "Ad-hoc flows fail silently in someone's personal run history. Architect-grade flows always wrap critical logic in Try/Catch/Finally, log failures to a Dataverse Error Log table or Teams channel, and use `Terminate (Failed)` so monitoring catches it.",
        practice: [
          "Create a Power Automate flow 'Provision New Hire Tasks' triggered when a New Hire is created.",
          "Add 3 Scopes: `Scope - Try`, `Scope - Catch` (Configure run after -> Try: has failed, has timed out), and `Scope - Finally` (Configure run after -> Catch: is successful, is skipped, has failed).",
          "Inside Catch, use `result('Scope_-_Try')` to capture the exact failing action and error message, and post it to an IT Alerts Teams channel (or log table) before calling Terminate(Failed)."
        ],
        interviewQ: "If your Catch scope logs the error and succeeds, why should you still add a Terminate (Failed) action at the end of Catch?",
        interviewA: "Without Terminate (Failed), Power Automate marks the overall flow run as 'Succeeded' even though Try failed—hiding failures from the Power Platform Admin Center, CoE Starter Kit, and automated alerting.",
        selfCheck: [
          { q: "Which expression extracts the error details from a failed Scope?", a: "result('Scope_Name')." },
          { q: "Which 'Configure run after' options should Catch have?", a: "Has failed, Has timed out (and optionally Is skipped)." }
        ]
      },
      {
        id: "day-34",
        label: "Day 34",
        title: "Flow Performance & Throttling",
        concept: "Power Automate enforces daily Power Platform Request (PPR) limits per user/flow and connector throttling. Key levers: Pagination (fetching >5,000 rows), Concurrency Control on `Apply to each` (1 to 50 threads), Trigger Conditions (preventing unnecessary runs), and Filter Arrays instead of nested loops.",
        mindsetShift: "Default `Apply to each` runs sequentially (1 item at a time) or with variable locking issues. Architects tune Concurrency, avoid `Set variable` inside parallel loops (use `Compose` instead), and use Trigger Conditions so flows only fire when needed.",
        practice: [
          "On your Dataverse trigger 'When a row is added, modified or deleted', add a Trigger Condition `@equals(triggerOutputs()?['body/obh_status'], 850000001)` so it only fires when Status = Day 1.",
          "Enable Pagination on a 'List rows' action and set a threshold (e.g., 5000).",
          "Enable Concurrency Control (e.g., Degree of Parallelism = 10) on an `Apply to each` loop that creates Onboarding Tasks, ensuring no `Set variable` is inside the loop."
        ],
        interviewQ: "Why is using `Set variable` inside a parallel `Apply to each` loop a bug?",
        interviewA: "Variables in Power Automate are global to the flow run. Parallel threads overwrite the same variable simultaneously (race condition), causing corrupted data. Use `Compose` (scoped per iteration) or keep Concurrency = 1 if a variable must be mutated.",
        selfCheck: [
          { q: "How do you stop a flow from triggering and wasting API calls on irrelevant updates?", a: "Use Trigger Conditions and 'Select columns' / 'Filter rows' on the Dataverse trigger." },
          { q: "What is the max default rows returned by Dataverse 'List rows' without Pagination?", a: "5,000 rows." }
        ]
      },
      {
        id: "day-35",
        label: "Day 35",
        title: "Custom Connectors (OpenAPI / Swagger)",
        concept: "Custom Connectors wrap any REST API (internal HRIS, Workday, Azure Function, third-party SaaS) into a reusable Power Platform connector using an OpenAPI (Swagger) definition, complete with typed inputs, outputs, and policies.",
        mindsetShift: "Instead of pasting raw HTTP actions with hardcoded URLs into 10 different flows, build one Custom Connector inside your Solution so makers get IntelliSense-like actions in both Power Automate and Canvas Apps.",
        practice: [
          "In your Solution, create a new Custom Connector (from blank or by importing an OpenAPI JSON/URL, e.g., a mock HRIS or Petstore/JSONPlaceholder API).",
          "Define one Action (`GetEmployeeProfile` or `CreateITAccount`) with Request URL, Headers, and Sample Response.",
          "Test the action directly in the Custom Connector Test tab and verify HTTP 200."
        ],
        interviewQ: "What are the advantages of a Custom Connector over using the built-in HTTP action in Power Automate?",
        interviewA: "Custom Connectors provide strongly-typed schemas (dynamic content), reusable authentication/connection references, DLP policy governance (can be classified as Business data), and work across Power Automate, Canvas Apps, and Copilot Studio.",
        selfCheck: [
          { q: "What specification format defines a Custom Connector?", a: "OpenAPI (Swagger) 2.0 / 3.0." },
          { q: "Do Custom Connectors require a Power Apps / Power Automate Premium license?", a: "Yes, Custom Connectors are Premium (unless using Dataverse for Teams with specific Azure API Management exemptions)." }
        ]
      },
      {
        id: "day-36",
        label: "Day 36",
        title: "Securing Connectors (API Keys, OAuth 2.0, Entra ID)",
        concept: "Custom Connectors support No Auth, Basic, API Key (header/query), and OAuth 2.0 (including Microsoft Entra ID App Registrations with Client ID, Client Secret, and Resource/Scope).",
        mindsetShift: "Never store bearer tokens in flow variables. Use OAuth 2.0 with an Entra ID App Registration so Power Platform handles token acquisition and refresh automatically.",
        practice: [
          "Register an App in Microsoft Entra ID (Azure Portal -> App Registrations) for a sample API or Microsoft Graph.",
          "Configure the Redirect URI (`https://global.consent.azure-apim.net/redirect`) on your Entra ID app.",
          "Configure OAuth 2.0 -> Azure Active Directory in your Custom Connector and test creating a Connection."
        ],
        interviewQ: "What is the standard OAuth 2.0 Redirect URI required when configuring Entra ID authentication on a Power Platform Custom Connector?",
        interviewA: "`https://global.consent.azure-apim.net/redirect` (generated by the Custom Connector Security tab), which allows Azure API Management / Power Platform to receive the authorization code and manage refresh tokens.",
        selfCheck: [
          { q: "Where do you register the Client ID and Secret for an OAuth 2.0 Custom Connector?", a: "In Microsoft Entra ID (App Registrations) and paste them into the Custom Connector Security tab." },
          { q: "Which auth method is best for internal enterprise APIs?", a: "OAuth 2.0 via Microsoft Entra ID." }
        ]
      },
      {
        id: "day-37",
        label: "Day 37",
        title: "Azure Functions Basics (Offloading Heavy Logic)",
        concept: "Azure Functions are serverless compute (C#, TypeScript, Python) ideal for logic that is too slow, complex, or expensive in Power Automate—such as heavy loops, PDF generation, regex parsing, cryptography, or complex data transformations.",
        mindsetShift: "Don't force Power Automate to do a 10,000-item nested loop that takes 45 minutes and burns 20,000 API calls. Offload it to an Azure Function that finishes in 800ms for fractions of a cent!",
        practice: [
          "Write a simple HTTP-triggered Azure Function (Node.js/TypeScript or C#) that accepts a New Hire JSON payload (`name`, `department`, `startDate`) and returns a standardized corporate username, email, and generated onboarding checklist JSON.",
          "Test the function locally or deploy to Azure Functions (Consumption plan).",
          "Call the Azure Function from a Power Automate flow or Custom Connector."
        ],
        interviewQ: "Give 3 scenarios where you should offload logic from Power Automate to an Azure Function.",
        interviewA: "1) Processing large arrays (>5,000 items) or nested loops that would burn Power Platform API limits; 2) Complex string/regex/XML/PDF manipulation or cryptographic signing; 3) Aggregating multiple external API calls into one fast payload for a Canvas App or Copilot Studio agent.",
        selfCheck: [
          { q: "Why is Azure Functions Consumption plan cost-effective for Power Platform extensions?", a: "You pay per execution (with a generous free grant) and it scales automatically." },
          { q: "How do you expose an Azure Function cleanly to makers?", a: "Wrap it in a Custom Connector or Azure API Management (APIM)." }
        ]
      },
      {
        id: "day-38",
        label: "Day 38",
        title: "Logic Apps vs. Power Automate",
        concept: "Power Automate is built on top of Azure Logic Apps, but they serve different audiences: Power Automate is user/maker-centric (per-user/process licensing, Teams/M365 integration, Approvals). Azure Logic Apps is IT/integration-centric (consumption/standard Azure billing, VNET integration, EDI/B2B, Azure Monitor/App Insights).",
        mindsetShift: "As a Solution Architect, you don't put enterprise-wide SAP/ERP batch integrations inside a user's Power Automate flow—you use Azure Logic Apps + Service Bus, and reserve Power Automate for human-in-the-loop workflows.",
        practice: [
          "Create a comparison table for your Onboarding Hub: which workflows belong in Power Automate (Manager Approvals, Teams notifications) vs. Azure Logic Apps (Nightly HRIS-to-Dataverse Workday sync).",
          "Inspect Azure Monitor / Application Insights concepts for Logic Apps observability.",
          "Document licensing & VNET trade-offs for your capstone architecture."
        ],
        interviewQ: "A client wants to sync 100,000 ERP records nightly into Dataverse. Would you use Power Automate or Azure Logic Apps?",
        interviewA: "Azure Logic Apps (or Azure Data Factory / Functions). Logic Apps supports VNET connectivity for on-prem/private ERPs, Azure Monitor alerting, pay-as-you-go Azure billing without user license bottlenecks, and better enterprise DevOps/IaC (Bicep/Terraform).",
        selfCheck: [
          { q: "Which service supports VNET integration and Azure Monitor out of the box?", a: "Azure Logic Apps." },
          { q: "Which service has built-in Microsoft Teams Approvals and per-user licensing?", a: "Power Automate." }
        ]
      },
      {
        id: "day-39",
        label: "Day 39",
        title: "Azure Key Vault Integration",
        concept: "Azure Key Vault securely stores API keys, connection strings, and certificates. Power Platform Environment Variables of type 'Secret' can reference Azure Key Vault secrets directly—so secrets are never hardcoded in flows or Custom Connectors.",
        mindsetShift: "Hardcoding an API key inside an HTTP action or Environment Variable text field exposes it to every maker who exports the solution. Key Vault keeps secrets encrypted and auditable.",
        practice: [
          "Review the prerequisites for Dataverse -> Azure Key Vault integration (Resource Provider `Microsoft.PowerPlatform`, Key Vault Secrets User role for the Dataverse service principal).",
          "Create a Secret Environment Variable in your 'EmployeeOnboardingHub' solution pointing to a Key Vault secret (or document the exact ARM/Key Vault URI format).",
          "Reference the Secret Environment Variable inside a Power Automate flow (note: enable 'Secure Inputs' and 'Secure Outputs' on the action!)."
        ],
        interviewQ: "Even when using an Azure Key Vault Environment Variable in Power Automate, how do you stop the secret from showing up in Flow Run History?",
        interviewA: "Enable 'Secure Inputs' and 'Secure Outputs' in the Settings of the Power Automate actions that read or pass the secret. Otherwise, the plaintext secret will be visible in the run history logs to anyone with flow run access.",
        selfCheck: [
          { q: "What two action settings hide secrets in Power Automate run history?", a: "Secure Inputs and Secure Outputs." },
          { q: "Why use Key Vault Environment Variables instead of plain Text Environment Variables?", a: "Key Vault centralizes rotation, access auditing, and keeps secrets out of solution ZIP files." }
        ]
      },
      {
        id: "day-40",
        label: "Day 40",
        title: "Event-Driven Patterns (Webhooks & Service Bus)",
        concept: "Instead of polling an API every 5 minutes ('Are there new hires yet?'), event-driven architectures push notifications immediately via Webhooks or decouple high-volume bursts via Azure Service Bus queues/topics.",
        mindsetShift: "Dataverse can natively publish row events (Create/Update/Delete) directly to an Azure Service Bus Queue/Topic or Webhook via Plugin Registration Tool—zero polling flows needed!",
        practice: [
          "Design an event-driven offboarding pattern: when New Hire Status changes to 'Offboarding', Dataverse publishes an event to a Webhook or Service Bus.",
          "Compare Polling vs. Webhook vs. Service Bus (load leveling, dead-letter queues, guaranteed delivery).",
          "Sketch the retry & dead-letter handling strategy for failed IT account revocation."
        ],
        interviewQ: "Why would an enterprise use Azure Service Bus between Dataverse and an external IT provisioning system instead of a direct Webhook?",
        interviewA: "Service Bus provides decoupling, load leveling during bulk hiring/offboarding spikes, guaranteed at-least-once delivery, and Dead-Letter Queues (DLQ) so failed messages aren't lost if the downstream IT system is down for maintenance.",
        selfCheck: [
          { q: "What is a Dead-Letter Queue (DLQ) in Azure Service Bus?", a: "A secondary queue storing messages that failed processing after max delivery attempts for later inspection/replay." },
          { q: "Why prefer Webhooks/Events over 5-minute polling triggers?", a: "Lower latency, fewer wasted API calls, and better scalability." }
        ]
      },
      {
        id: "lab-4",
        label: "Weekend Lab 4",
        title: "Custom Connector / Azure Function + Resilient Try/Catch Flow",
        isLab: true,
        duration: "4 Hours",
        concept: "Build a Custom Connector (wrapping an Azure Function or external REST API) and invoke it from a resilient, Try/Catch/Finally Power Automate flow triggered by Dataverse.",
        mindsetShift: "You now combine low-code orchestration with pro-code serverless compute and enterprise error handling.",
        practice: [
          "Finalize your HTTP Azure Function (or mock REST endpoint) that generates standardized IT account metadata for a New Hire.",
          "Wrap it in a Custom Connector inside your 'EmployeeOnboardingHub' solution.",
          "Build a Power Automate flow 'Provision New Hire IT Profile' triggered when a New Hire moves to 'Pre-boarding' (using Trigger Conditions).",
          "Wrap the Custom Connector call and Dataverse update inside `Scope - Try`, add `Scope - Catch` with `result('Scope_-_Try')` logging + `Terminate (Failed)`, and `Scope - Finally`.",
          "Test both a happy path (HTTP 200) and a simulated failure (invalid URL/input) to verify Catch logs the error and marks the run Failed."
        ],
        interviewQ: "Walk me through how your flow handles a transient 503 error vs. a permanent 400 error from your Custom Connector.",
        interviewA: "The action's Retry Policy automatically handles transient 503/429 errors with exponential backoff. If retries exhaust or a 400 Bad Request occurs, `Scope - Try` fails, `Scope - Catch` extracts the exact HTTP status and body via `result()`, logs it for IT/HR ops, and terminates the flow as Failed.",
        selfCheck: [
          { q: "Does your flow use Trigger Conditions to avoid unnecessary runs?", a: "Check the trigger settings." },
          { q: "Does a simulated failure route into Catch and end with status Failed?", a: "Verify in Flow Run History." }
        ]
      }
    ]
  }
];
