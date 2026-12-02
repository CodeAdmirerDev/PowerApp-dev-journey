window.CURRICULUM_M1 = [
  {
    id: "m1-mod1",
    month: "Month 1",
    title: "Module 1: Dataverse Architecture (Days 1–10)",
    items: [
      {
        id: "day-1",
        label: "Day 1",
        title: "Dataverse vs. SharePoint Lists",
        concept: "Dataverse is a cloud-native, metadata-driven relational data platform built on Azure SQL, Cosmos DB, and Azure Blob Storage, enforcing ACID-like referential integrity, server-side security, and enterprise delegation. SharePoint Lists are flat collaboration containers with a 5,000-item list view threshold and limited security granularity.",
        mindsetShift: "In SharePoint, you denormalize data or store lookup IDs loosely and filter in Canvas Apps. As a Dataverse Architect, you model normalized tables with enforced foreign keys, server-side security, and hybrid storage (Dataverse for relational state + SharePoint/Blob for unstructured HR PDFs).",
        practice: [
          "Document the data architecture split for the Employee Onboarding & Offboarding Hub: relational entities (New Hires, Onboarding Tasks, Departments, Equipment Requests) in Dataverse; signed offer letters and policy PDFs in a SharePoint Document Library.",
          "Create a 1-page architecture decision matrix comparing Licensing (Standard M365 vs. Power Apps Premium), Delegation, Row-Level Security, and ALM.",
          "Identify 3 anti-patterns from your past SharePoint Canvas Apps (e.g., item-level permission breaking at 50k items) and write how Dataverse solves each."
        ],
        interviewQ: "A client has 80,000 employee records and asks to keep using SharePoint Lists to avoid Power Apps Premium licensing. How do you advise them?",
        interviewA: "Acknowledge the licensing driver, then quantify the technical risk: SharePoint's 5,000-item list view threshold, lack of true relational integrity, weak row-level security at scale (unique permissions limit), and poor ALM. Propose a hybrid architecture if budget is tight, or demonstrate TCO savings of Dataverse (built-in RBAC, auditing, Model-Driven Apps, and zero delegation workarounds) for sensitive HR/enterprise workloads.",
        selfCheck: [
          { q: "Why is SharePoint item-level security an anti-pattern at scale?", a: "Breaking inheritance on >5,000–50,000 items degrades list performance and hits SharePoint permission scope limits." },
          { q: "Where should large unstructured files (e.g., 20MB onboarding PDFs) live in a hybrid architecture?", a: "SharePoint Document Libraries or Azure Blob Storage, linked via metadata/URL to Dataverse." },
          { q: "What backs Dataverse storage under the hood?", a: "Azure SQL (relational), Azure Blob (files/attachments), and Azure Cosmos DB (logs/elastic tables)." }
        ]
      },
      {
        id: "day-2",
        label: "Day 2",
        title: "Environments, Publishers & Solutions",
        concept: "Environments are isolated containers for apps, flows, and Dataverse databases (Dev, Test, Prod). Solutions are the ALM packaging unit, and Publishers define the schema prefix (e.g., obh_) and option set value ranges so customizations never collide.",
        mindsetShift: "In SharePoint/Canvas-only work, people often build directly in the Default environment with no publisher prefix. Architects NEVER build production assets in the Default environment—every table, column, and flow starts inside an Unmanaged Solution in a dedicated Dev environment.",
        practice: [
          "Sign into make.powerapps.com using your Power Apps Developer Plan environment (or create a new Developer environment).",
          "Create a Publisher named 'Onboarding Hub Publisher' with prefix 'obh' and Option Value Prefix '85000'.",
          "Create an Unmanaged Solution named 'EmployeeOnboardingHub' (v1.0.0.0) linked to your 'obh' publisher."
        ],
        interviewQ: "Why is creating a custom Publisher mandatory before creating any Dataverse tables?",
        interviewA: "Changing a publisher prefix after tables/columns are created is impossible without recreating them. A custom publisher ensures clean schema naming (obh_newhire), isolates global option set integer ranges across vendors/teams, and provides clear ownership metadata during solution layering and troubleshooting.",
        selfCheck: [
          { q: "What happens if you build in the Default environment?", a: "No ALM isolation, every tenant user has Maker-like exposure, and you cannot cleanly separate Dev from Prod." },
          { q: "What does a Publisher control?", a: "Schema name prefix (e.g., obh_) and global choice integer value range." }
        ]
      },
      {
        id: "day-3",
        label: "Day 3",
        title: "Tables & Ownership Models",
        concept: "Dataverse tables can be Standard (out-of-the-box like Contact, User, Account) or Custom. Every custom table requires choosing an Ownership type: User/Team (row-level security via Business Units and Security Roles) or Organization (all-or-nothing access across the tenant).",
        mindsetShift: "SharePoint lists don't force an upfront ownership model—everyone sees the list unless you break permissions. In Dataverse, Ownership is immutable after table creation: choose User/Team for operational records (New Hires, Tasks) and Organization for global reference data (Departments, Locations).",
        practice: [
          "Inside your 'EmployeeOnboardingHub' solution, create the 'New Hire' (obh_newhire) table with User/Team ownership and auditing enabled.",
          "Create 'Onboarding Task' (obh_onboardingtask) and 'Equipment Request' (obh_equipmentrequest) with User/Team ownership.",
          "Create 'Department' (obh_department) with Organization ownership since all staff can read department reference data."
        ],
        interviewQ: "You accidentally created a sensitive 'Salary Review' table with Organization ownership. Can you switch it to User/Team ownership later?",
        interviewA: "No. Ownership type in Dataverse is immutable after table creation. You must export any data, delete the table (or create a new table with User/Team ownership), migrate the data, and update all app/flow references. This is why security modeling must happen before table creation.",
        selfCheck: [
          { q: "Which ownership type supports row-level ownership by Business Unit?", a: "User or Team ownership." },
          { q: "When is Organization ownership appropriate?", a: "Reference/lookup tables like Countries, Departments, or Holiday Calendars that have no row-level owner." }
        ]
      },
      {
        id: "day-4",
        label: "Day 4",
        title: "Column Data Types & Power Fx Formulas",
        concept: "Dataverse offers rich typed columns: Choice (single-select, local or global), Choices (multi-select), Lookup (foreign key), Currency (base + transaction currency), File/Image, and Power Fx Formula columns (server-side computed columns).",
        mindsetShift: "In SharePoint, Choice columns store plain strings and Lookups break delegation easily. In Dataverse, Choices store integer values + labels (making renames safe and multilingual), and Power Fx Formula columns evaluate server-side across Model-Driven, Canvas, and API calls.",
        practice: [
          "Create a Global Choice 'obh_onboardingstatus' (Pre-boarding, Day 1, In Progress, Completed, Offboarding).",
          "On 'New Hire', add Email, Start Date (Date Only), Manager (Lookup to User), and Status (Global Choice).",
          "Add a Power Fx Formula column 'Days Until Start' using DateDiff(Today(), StartDate, TimeUnit.Days)."
        ],
        interviewQ: "When should you use a Global Choice vs. a Lookup Table?",
        interviewA: "Use a Global Choice for small, static, rarely changing enums (e.g., Status, Priority) where you don't need extra metadata or row-level security. Use a Lookup Table (like Department) when values change frequently, require extra attributes (Department Head, Cost Center), or need user-managed CRUD without ALM deployments.",
        selfCheck: [
          { q: "Why prefer Global Choices over Local Choices?", a: "Global Choices can be reused across multiple tables (e.g., New Hire and Task status) with consistent integer values." },
          { q: "Where do Dataverse Power Fx Formula columns execute?", a: "Server-side in Dataverse, so they are consistent across APIs, Canvas Apps, and Model-Driven Apps." }
        ]
      },
      {
        id: "day-5",
        label: "Day 5",
        title: "Table Relationships & Cascade Behaviors",
        concept: "Dataverse supports 1:N, N:1, and N:N relationships. Crucially, 1:N relationships define Relationship Behaviors: Parental (delete/assign/share cascades to children), Referential (restrict delete or remove link), or Configurable Cascading.",
        mindsetShift: "SharePoint has no true cascade delete or assign behavior—orphan child items accumulate if a parent is deleted. In Dataverse, choosing Parental vs. Referential Restrict Delete directly governs data integrity and security inheritance.",
        practice: [
          "Create a 1:N relationship from 'Department' to 'New Hire' with Referential, Restrict Delete (prevent deleting a Department if New Hires exist).",
          "Create a 1:N relationship from 'New Hire' to 'Onboarding Task' with Parental (deleting/assigning a New Hire cascades to their tasks).",
          "Create a 1:N relationship from 'New Hire' to 'Equipment Request' with Configurable Cascading (Cascade Assign, Restrict Delete)."
        ],
        interviewQ: "What happens if you set a 1:N relationship to Parental and reassign a parent New Hire record to a different HR Coordinator?",
        interviewA: "Because Parental cascades Assign, all related child Onboarding Tasks are automatically reassigned to the new HR Coordinator as well. If tasks are owned by IT or Facilities, you should use Configurable Cascading with Assign = Cascade None so IT doesn't lose ownership of their tasks.",
        selfCheck: [
          { q: "Which behavior prevents deleting a parent record if child records exist?", a: "Referential, Restrict Delete." },
          { q: "What is the risk of Parental behavior on Assign?", a: "It overwrites the Owner of all child records, which can break team-specific task ownership." }
        ]
      },
      {
        id: "day-6",
        label: "Day 6",
        title: "Keys, Auto-Number & Indexing",
        concept: "Every Dataverse row has a GUID primary key, plus a Primary Name column. Alternate Keys enforce uniqueness on business identifiers (e.g., Employee ID or Email) and enable fast Upsert operations in integrations. Auto-number columns generate formatted IDs (ONB-0001). Dataverse indexes primary keys, lookups, and alternate keys automatically.",
        mindsetShift: "In SharePoint, people rely on the integer ID column and write manual flow checks to prevent duplicate emails. In Dataverse, Alternate Keys enforce uniqueness at the database engine level and allow Power Automate/APIs to Upsert without a prior GET query.",
        practice: [
          "Configure the 'New Hire' Primary Name column as an Auto-Number format: ONB-{SEQNUM:4}.",
          "Add an 'Employee Email' text column and create an Alternate Key on 'Employee Email' to block duplicate hires.",
          "Test inserting two New Hires with the same email to verify Dataverse rejects the duplicate at the platform level."
        ],
        interviewQ: "How do Alternate Keys improve performance and reliability in Power Automate or Azure integrations?",
        interviewA: "Alternate Keys create a unique SQL index and allow external systems to perform an HTTP PATCH (Upsert) directly using the business key (e.g., EmployeeID='E1042') instead of querying for the Dataverse GUID first, eliminating race conditions and cutting API calls in half.",
        selfCheck: [
          { q: "What is the difference between Primary Key (GUID) and Primary Name?", a: "Primary Key is the internal unique GUID; Primary Name is the human-readable display label shown in lookups." },
          { q: "What does an Alternate Key enforce?", a: "Database-level uniqueness and indexed Upsert support." }
        ]
      },
      {
        id: "day-7",
        label: "Day 7",
        title: "Business Rules (Server vs. Form-Level)",
        concept: "Business Rules provide no-code conditional logic (show/hide fields, set required, set default values, show error messages). Setting Scope to 'Entity' runs validation server-side (even via API/Canvas/Flows), whereas 'All Forms' or specific forms run client-side in Model-Driven forms.",
        mindsetShift: "In Canvas Apps, validation lives in formula properties on screens, meaning a Flow or Excel import can bypass it. In Dataverse, Entity-scoped Business Rules enforce data rules regardless of how the record is created.",
        practice: [
          "Create a Business Rule on 'New Hire' scoped to 'Entity': if Status = 'Offboarding', require 'Last Working Day' and show an error if Last Working Day < Start Date.",
          "Create a Form-scoped Business Rule on 'Equipment Request': if Request Type = 'Laptop', show and require 'OS Preference' (Windows/Mac).",
          "Test both rules in a Model-Driven form and verify Entity-scope enforcement."
        ],
        interviewQ: "You built a Business Rule to hide a 'Termination Reason' field, but users can still see it in an Export to Excel or Power Automate. Why?",
        interviewA: "Show/Hide and Enable/Disable actions in Business Rules are UI-only and only execute on Model-Driven forms—they do not restrict data access. To truly protect sensitive fields across all channels (API, Excel, Canvas), you must use Column-Level Security (Field Security Profiles).",
        selfCheck: [
          { q: "Which Business Rule scope runs server-side during API/Flow writes?", a: "Entity scope (for validation, setting values, and default values)." },
          { q: "Can Business Rules access fields on a related parent table?", a: "No—Business Rules only evaluate columns on the current table (and cannot traverse lookups)." }
        ]
      },
      {
        id: "day-8",
        label: "Day 8",
        title: "Calculated & Rollup Columns",
        concept: "Calculated columns compute values synchronously on read using simple expressions (including parent lookup fields). Rollup columns aggregate child records (COUNT, SUM, MIN, MAX, AVG) asynchronously on a scheduled job (default every 1 hour, or on-demand via API/Flow).",
        mindsetShift: "In Canvas/SharePoint, developers calculate child task counts in the app gallery using CountRows(Filter(...)), which hits delegation limits. In Dataverse, Rollup columns pre-calculate child metrics server-side for instant display in Views and Dashboards.",
        practice: [
          "On 'New Hire', add a Rollup column 'Total Tasks' (COUNT of related Onboarding Tasks).",
          "Add a second Rollup column 'Completed Tasks' (COUNT of related Onboarding Tasks where Status = Completed).",
          "Add a Calculated column 'Completion %' or 'Is Ready for Day 1' based on your rollup/status fields."
        ],
        interviewQ: "A manager marks an Onboarding Task complete, refreshes the New Hire form 10 seconds later, and sees the 'Completed Tasks' Rollup still shows 0. What happened?",
        interviewA: "Rollup columns calculate asynchronously via a system job that runs every 1 hour by default (12 hours after creation). Users can click the manual recalculate icon on the form, or an architect can trigger the CalculateRollupField action in Power Automate when a task status changes for near-real-time updates.",
        selfCheck: [
          { q: "Which column type is synchronous vs. asynchronous?", a: "Calculated = synchronous on read; Rollup = asynchronous scheduled job." },
          { q: "Can a Calculated column reference a parent lookup's field?", a: "Yes, Calculated columns can traverse 1:N parent lookups." }
        ]
      },
      {
        id: "day-9",
        label: "Day 9",
        title: "Security Architecture (BU, Roles, Append/Append To)",
        concept: "Dataverse security combines Business Units (organizational hierarchy), Security Roles (privileges: Create, Read, Write, Delete, Append, Append To, Assign, Share), and Access Levels (User, Business Unit, Parent:Child BU, Organization).",
        mindsetShift: "SharePoint uses site/list groups (Read/Contribute/Full Control). Dataverse requires understanding Append vs. Append To: to link an Onboarding Task (child) to a New Hire (parent), the user needs 'Append' on Onboarding Task AND 'Append To' on New Hire.",
        practice: [
          "Design a Business Unit hierarchy: Root BU -> 'HR Operations' BU and 'IT Provisioning' BU.",
          "Create two custom Security Roles: 'HR Coordinator' (Org-level Read on Departments, BU-level CRUD on New Hires, Append To on New Hires) and 'IT Technician' (User/BU-level Read/Write on Equipment Requests, Append on Equipment Requests).",
          "Verify how Append vs. Append To privileges behave when linking a task to a New Hire."
        ],
        interviewQ: "An IT Technician can create an Equipment Request and can read New Hire records, but gets a privilege error when trying to select a New Hire in the Lookup field. What privilege is missing?",
        interviewA: "They are missing 'Append' on the Equipment Request table and/or 'Append To' on the New Hire table. In Dataverse, setting a lookup requires Append on the source (child) record and Append To on the target (parent) record.",
        selfCheck: [
          { q: "To link Child -> Parent via a Lookup, which privilege goes on the Parent?", a: "Append To." },
          { q: "What are the 4 depth levels of a User/Team-owned table privilege?", a: "User (Basic), Business Unit (Local), Parent: Child Business Units (Deep), Organization (Global)." }
        ]
      },
      {
        id: "day-10",
        label: "Day 10",
        title: "Granular Security & Auditing",
        concept: "Column-Level Security (Field Security Profiles) restricts Read/Create/Update on specific sensitive columns across ALL surfaces (Forms, Views, Excel, API). Dataverse Auditing tracks who changed what column, when, and from what old value to new value.",
        mindsetShift: "In SharePoint, you cannot secure a single column—people split sensitive fields into a second list. In Dataverse, you enable Column Security on the exact column (e.g., Compensation / SSN) and attach a Field Security Profile.",
        practice: [
          "Enable Auditing at the Environment level and on the 'New Hire' table.",
          "Add a 'Base Salary' Currency column to 'New Hire' and enable Column Security.",
          "Create a Field Security Profile 'HR Compensation Admins' granting Read/Create/Update on 'Base Salary', and verify normal users see '***'."
        ],
        interviewQ: "How do you ensure a sensitive column like 'National ID' or 'Base Salary' cannot be viewed via Power Automate, OData API, or Export to Excel by regular HR staff?",
        interviewA: "Enable Column-Level Security on the column and assign a Field Security Profile only to authorized users/teams. Unlike form JavaScript or Business Rules, Column-Level Security is enforced at the Dataverse platform/API layer across all clients.",
        selfCheck: [
          { q: "Does Column-Level Security apply to Power Automate and API queries?", a: "Yes, it is enforced server-side across all access channels." },
          { q: "Where do you turn on Auditing?", a: "In three places if needed: Environment settings, Table properties, and individual Column properties." }
        ]
      },
      {
        id: "lab-1",
        label: "Weekend Lab 1",
        title: "Build the Dataverse Schema for Employee Onboarding Hub",
        isLab: true,
        duration: "4 Hours",
        concept: "Synthesize Days 1–10 by building the complete, production-grade relational data model for the Employee Onboarding & Offboarding Hub inside your Dev environment and Unmanaged Solution.",
        mindsetShift: "You are moving from ad-hoc SharePoint list creation to solution-first, relational, security-hardened enterprise data modeling.",
        practice: [
          "Verify your 'EmployeeOnboardingHub' solution with publisher 'obh_' is active.",
          "Finalize all 4 core tables: Department (Org-owned), New Hire (User/Team, Auto-Number ONB-{SEQNUM:4}, Email Alternate Key), Onboarding Task (User/Team, Parental to New Hire), Equipment Request (User/Team, Configurable Cascading).",
          "Configure Rollup columns (Total Tasks, Completed Tasks) on New Hire and Entity-scoped Business Rules for Offboarding validation.",
          "Enable Auditing on New Hire and Column-Level Security on Base Salary, plus configure HR Coordinator & IT Technician Security Roles.",
          "Seed 3 sample Departments and 2 sample New Hires to verify keys, rollups, and relationships."
        ],
        interviewQ: "Walk me through the ERD and security model you built for your Employee Onboarding Hub.",
        interviewA: "Department is Organization-owned reference data with Restrict Delete to New Hire. New Hire is User/Team-owned with an Alternate Key on Email, Auto-Number primary name, Rollup task counters, Auditing, and Column-Level Security on Salary. Onboarding Tasks use Parental cascade for cleanup, while Equipment Requests use Configurable Cascading so IT retains ownership.",
        selfCheck: [
          { q: "Are all 4 tables inside the 'EmployeeOnboardingHub' solution with 'obh_' prefix?", a: "Verify in make.powerapps.com -> Solutions." },
          { q: "Did you test duplicate Email rejection via the Alternate Key?", a: "Confirm Dataverse throws a duplicate key error." }
        ]
      }
    ]
  },
  {
    id: "m1-mod2",
    month: "Month 1",
    title: "Module 2: Model-Driven Apps & Power Pages (Days 11–20)",
    items: [
      {
        id: "day-11",
        label: "Day 11",
        title: "Model-Driven App Architecture & Site Map",
        concept: "Model-Driven Apps generate responsive, accessible, enterprise UI directly from Dataverse metadata. The Site Map defines Areas (top-level switchers like HR vs. IT), Groups (sections), and Subareas (tables, dashboards, custom pages).",
        mindsetShift: "In Canvas Apps, you manually draw every gallery, header, and navigation button. In Model-Driven Apps, you design the data model and Site Map first—Microsoft handles responsiveness, sorting, filtering, Excel export, and accessibility out of the box.",
        practice: [
          "Create a Model-Driven App named 'Employee Onboarding Hub' inside your solution.",
          "Configure the Site Map with two Areas: 'HR Onboarding' (New Hires, Tasks, Dashboard) and 'IT & Admin' (Equipment Requests, Departments).",
          "Play the app and inspect out-of-the-box grid search, column filtering, and export features."
        ],
        interviewQ: "When should an enterprise choose a Model-Driven App over a Canvas App?",
        interviewA: "Choose Model-Driven Apps for data-dense, process-driven back-office apps (case management, HR onboarding, CRM) built on Dataverse where rapid delivery, complex forms, role-based views, and Business Process Flows matter more than pixel-perfect consumer branding.",
        selfCheck: [
          { q: "What are the 3 hierarchy levels of a Model-Driven Site Map?", a: "Area -> Group -> Subarea." },
          { q: "Do Model-Driven Apps require manual responsiveness formulas?", a: "No, they are automatically responsive across desktop, tablet, and mobile." }
        ]
      },
      {
        id: "day-12",
        label: "Day 12",
        title: "Forms (Main, Quick Create, Quick View, Card)",
        concept: "Model-Driven Apps use 4 form types: Main (full multi-tab record editor with subgrids), Quick Create (slide-out panel for fast entry), Quick View (read-only parent details embedded on a child form), and Card (compact mobile/subgrid display).",
        mindsetShift: "Instead of building 5 separate Canvas screens for New/Edit/View and parent popups, you configure reusable metadata forms once.",
        practice: [
          "Customize the 'New Hire' Main Form with 3 tabs: General (Details + Timeline), Onboarding Tasks (Subgrid of related tasks), and Compensation (secured Salary field).",
          "Enable and design a Quick Create Form for 'Onboarding Task' so HR can add tasks in 3 seconds without leaving the New Hire record.",
          "Create a Quick View Form on 'Department' (showing Department Head & Cost Center) and embed it on the 'New Hire' Main Form."
        ],
        interviewQ: "How do you display parent Department Cost Center details on the New Hire form without duplicating data onto the New Hire table?",
        interviewA: "Create a Quick View Form on the Department table containing the Cost Center and Department Head columns, then insert that Quick View control onto the New Hire Main Form bound to the Department lookup.",
        selfCheck: [
          { q: "Can users edit fields inside a Quick View Form?", a: "No, Quick View Forms are strictly read-only." },
          { q: "What is required for a table to support Quick Create?", a: "'Enable quick create forms' must be checked in the table's properties." }
        ]
      },
      {
        id: "day-13",
        label: "Day 13",
        title: "Views (System, Public, Associated, Custom Filters)",
        concept: "Views define saved server-side queries (columns, sorting, filters). Public Views appear in the main view switcher; Associated Views appear inside parent form subgrids; Lookup Views control what users see when picking a lookup record.",
        mindsetShift: "In Canvas Apps, you write Filter/SortByColumns formulas in every gallery. In Model-Driven Apps, you build reusable Views once and assign them to Subgrids, Dashboards, and Security Roles.",
        practice: [
          "Create a Public View on 'New Hire' called 'Starting This Month' using dynamic relative date filters (Start Date = This Month).",
          "Create a Public View on 'Onboarding Task' called 'My Overdue Tasks' (Owner = Current User AND Due Date < Today AND Status != Completed).",
          "Customize the 'New Hire' Lookup View to show Employee Name, Auto-Number, and Department."
        ],
        interviewQ: "How do you restrict which records appear in a Lookup dropdown (e.g., only Active Departments) without writing code?",
        interviewA: "Either customize the Lookup View filter if it applies globally, or enable 'Related Records Filtering' / select a specific filtered view in the Lookup field properties on the Main Form.",
        selfCheck: [
          { q: "Which view type appears in a Subgrid on a parent form?", a: "Usually an Associated View or a designated Public View." },
          { q: "Are Dataverse View filters delegated?", a: "Yes, Views execute 100% server-side in Dataverse." }
        ]
      },
      {
        id: "day-14",
        label: "Day 14",
        title: "Charts & Interactive Dashboards",
        concept: "Dataverse Charts visualize table data (bar, pie, funnel) and respect the user's current View and Security Role. Interactive Dashboards allow multi-stream filtering (global filter + visual chart click-filtering) for operational managers.",
        mindsetShift: "You don't need Power BI for basic operational queues—Model-Driven Interactive Dashboards give HR managers live click-to-filter queues directly inside the app where they take action.",
        practice: [
          "Create a Chart on 'New Hire' showing 'New Hires by Status' and another on 'Onboarding Task' showing 'Tasks by Assigned Owner'.",
          "Build an 'HR Operations Dashboard' combining 'Starting This Month' list, 'My Overdue Tasks', and your two charts.",
          "Add the Dashboard to the HR Onboarding Area of your Site Map."
        ],
        interviewQ: "When would you recommend a Model-Driven Interactive Dashboard vs. an embedded Power BI report?",
        interviewA: "Use Model-Driven Dashboards for real-time, actionable operational queues on current Dataverse data (respecting Dataverse row-level security). Use Power BI when aggregating across multiple external data sources, historical snapshots, or complex DAX measures.",
        selfCheck: [
          { q: "Do Dataverse Charts bypass Security Roles?", a: "No—they automatically respect the signed-in user's Security Roles and current View." },
          { q: "What is the advantage of an Interactive Dashboard over a standard Dashboard?", a: "Global date/status filters and click-to-filter across streams." }
        ]
      },
      {
        id: "day-15",
        label: "Day 15",
        title: "Business Process Flows (BPF)",
        concept: "Business Process Flows guide users through standardized multi-stage processes (e.g., Pre-boarding -> Day 1 -> 30-Day Check-in) with stage-gate required fields, branching conditions, and cross-table stage progression.",
        mindsetShift: "In Canvas Apps, developers build custom stepper bars and manually track stage visibility. In Model-Driven Apps, BPFs are stored as their own Dataverse table, enforcing stage gates and tracking time-in-stage.",
        practice: [
          "Create a Business Process Flow 'New Hire Onboarding Process' on the 'New Hire' table.",
          "Add 3 Stages: 'Pre-boarding' (verify Email, Department, Manager), 'Day 1 Orientation' (verify Equipment Requested), and '30-Day Check-in' (verify Onboarding Completed).",
          "Add a conditional Branch: if Employment Type = 'Contractor', skip '30-Day Check-in' and route to 'Contractor Sign-off'."
        ],
        interviewQ: "How does a Business Process Flow store its active stage, and can you trigger Power Automate when a stage changes?",
        interviewA: "Every BPF has a corresponding backing Dataverse table that stores Active Stage, Traversed Path, and Process instance. You can trigger a Power Automate flow using the Dataverse 'When a row is added, modified or deleted' trigger on the BPF table filtering on `activestageid`.",
        selfCheck: [
          { q: "Can a single BPF span multiple related tables?", a: "Yes, up to 5 related tables in a single BPF." },
          { q: "Do BPF required fields enforce validation at the API level?", a: "No—BPF stage-gate requirements are form/UI-enforced; use Business Rules or Plugins for API-level enforcement." }
        ]
      },
      {
        id: "day-16",
        label: "Day 16",
        title: "Modern Commanding with Power Fx",
        concept: "Modern Commanding lets you add custom buttons to the Model-Driven Command Bar (Main Form, Main Grid, Subgrid) using Power Fx formulas for both Action (OnSelect) and Visibility—replacing legacy Ribbon Workbench XML.",
        mindsetShift: "Your Canvas App Power Fx skills transfer directly here! Instead of writing complex JavaScript + Ribbon XML, you use Power Fx Patch(), Notify(), and Self.Selected.Item.",
        practice: [
          "Open the Model-Driven App Designer and edit the Command Bar for the 'New Hire' Main Form.",
          "Add a custom button 'Mark Ready for Day 1' that uses Power Fx Patch() to update Status = 'Day 1' and calls Notify('New Hire marked ready!', NotificationType.Success).",
          "Set the Visibility formula so the button only appears when `Self.Selected.Item.Status = 'Pre-boarding'`."
        ],
        interviewQ: "How do you migrate a legacy Ribbon Workbench button into Modern Commanding, and when would you still need JavaScript?",
        interviewA: "Recreate simple Patch, Navigate, or Visibility rules using Power Fx in the Command Designer (which stores a Component Library in the solution). You still use JavaScript when you need complex DOM/dialog interactions (`Xrm.Navigation.navigateTo`), synchronous web API calls, or custom external integrations.",
        selfCheck: [
          { q: "Which object references the current record in a Power Fx command button?", a: "Self.Selected.Item." },
          { q: "Where are Power Fx command bar customizations stored?", a: "Inside a Command Component Library inside your Solution." }
        ]
      },
      {
        id: "day-17",
        label: "Day 17",
        title: "Custom Pages (Canvas UI inside Model-Driven)",
        concept: "Custom Pages are single-screen (or multi-screen) Canvas experiences embedded natively inside a Model-Driven App—as a full Site Map page, a side pane, or a modal dialog—giving you pixel-perfect UI where Model-Driven forms fall short.",
        mindsetShift: "You don't choose 'Canvas OR Model-Driven' anymore. Modern Enterprise Architects build a Model-Driven shell (Converged App) and embed Custom Pages for rich wizards, visual seat maps, or multi-step equipment pickers.",
        practice: [
          "In your Model-Driven App, add a new Custom Page called 'Quick Equipment Wizard'.",
          "Design a clean gallery/form that lets HR select a New Hire and bulk-create 3 standard Equipment Requests (Laptop, Badge, Headset) in one click using ForAll + Patch.",
          "Open the Custom Page from a Command Bar button on the New Hire form using `Xrm.Navigation.navigateTo` (or a Site Map link)."
        ],
        interviewQ: "What is the difference between embedding a Canvas App on a form vs. using a Custom Page in a Model-Driven App?",
        interviewA: "Custom Pages are first-class converged components inside the Model-Driven App solution: they load faster, support responsive containers natively, can open as modal dialogs or side panes via `navigateTo`, and share the app's session without separate Canvas App licensing/sharing overhead.",
        selfCheck: [
          { q: "How many screens should a Custom Page ideally have?", a: "Typically 1–3 focused screens for a specific dialog or wizard." },
          { q: "Can a Custom Page connect to non-Dataverse connectors (like SharePoint or SQL)?", a: "Yes, Custom Pages support standard Power Apps connectors." }
        ]
      },
      {
        id: "day-18",
        label: "Day 18",
        title: "Client-Side Scripting Basics (Xrm Client API)",
        concept: "Model-Driven forms expose the JavaScript Client API (`executionContext.getFormContext()`) for `OnLoad`, `OnChange`, and `OnSave` events. It handles dynamic field formatting, regex validation, and calling `Xrm.WebApi`.",
        mindsetShift: "Avoid heavy DOM manipulation (`document.getElementById` is unsupported). Always use `formContext.getAttribute()` and `formContext.getControl()`, and reserve JS for what Business Rules and Power Fx Commanding cannot do.",
        practice: [
          "Write a small JS web resource `obh_newhire_form.js` with an `onLoad(executionContext)` function that reads `formContext.getAttribute('obh_status').getValue()`.",
          "Add an `onSave(executionContext)` check that prevents saving if a personal email domain is entered in the Corporate Email field (`eventArgs.preventDefault()`).",
          "Upload the JS Web Resource to your solution and bind it to the 'New Hire' Main Form."
        ],
        interviewQ: "Why is `Xrm.Page` deprecated, and what should you use instead?",
        interviewA: "`Xrm.Page` relied on a global context that breaks when multiple forms or dialogs are open simultaneously. Always check 'Pass execution context as first parameter' and call `executionContext.getFormContext()`.",
        selfCheck: [
          { q: "What checkbox must be enabled when binding a JS function to a form event?", a: "'Pass execution context as first parameter'." },
          { q: "Which method stops a form from saving during OnSave?", a: "executionContext.getEventArgs().preventDefault()." }
        ]
      },
      {
        id: "day-19",
        label: "Day 19",
        title: "Power Pages Fundamentals (External Portals)",
        concept: "Power Pages lets external users (candidates, vendors, customers) securely view and submit data directly into Dataverse without needing internal M365/Power Apps licenses—reusing Dataverse Forms, Views, and Lists.",
        mindsetShift: "In SharePoint, sharing externally is clunky and insecure for structured workflows. Power Pages gives you a branded external web portal backed directly by your Dataverse tables.",
        practice: [
          "Provision a Power Pages developer site in your environment.",
          "Create a 'Candidate Pre-Boarding Portal' page that embeds a Dataverse Basic Form on 'New Hire' (or 'Equipment Request') for candidates to confirm their shipping address and laptop preference.",
          "Style the page with your portal theme and preview it."
        ],
        interviewQ: "How does Power Pages licensing differ from internal Canvas/Model-Driven licensing?",
        interviewA: "Internal apps require per-user or per-app Power Apps licenses. Power Pages uses capacity-based licensing based on Authenticated Users per month or Anonymous Users per month, making it cost-effective for thousands of external candidates or vendors.",
        selfCheck: [
          { q: "Does Power Pages store data in its own database?", a: "No, it reads and writes directly to Dataverse tables." },
          { q: "Can Power Pages reuse Dataverse Main/Basic Forms?", a: "Yes, Basic Forms and Multistep Forms are built directly from Dataverse table forms." }
        ]
      },
      {
        id: "day-20",
        label: "Day 20",
        title: "Power Pages Security (Table Permissions & Web Roles)",
        concept: "Power Pages security does NOT use internal Dataverse Security Roles. Instead, it uses Web Roles (Anonymous, Authenticated, Custom) combined with Table Permissions (Global, Contact, Account, Self scope) to control row-level access.",
        mindsetShift: "Never expose a Dataverse table on Power Pages with Global Read to Anonymous users! Always lock down Table Permissions to Contact-scoped or Parent-scoped relationships.",
        practice: [
          "Configure a Web Role 'External Candidate' in Power Pages Management.",
          "Create a Table Permission on 'New Hire' (or 'Equipment Request') with 'Contact' access scope so a signed-in candidate can ONLY view and update their own record.",
          "Review authentication options (Microsoft Entra External ID / Azure AD B2C vs. local sign-in)."
        ],
        interviewQ: "A consultant built a Power Pages list of New Hires, and anyone on the internet can see all employees' emails. What went wrong?",
        interviewA: "They likely assigned a Table Permission with 'Global' Read access to the 'Anonymous Users' Web Role. Fix it immediately by removing Anonymous access, requiring authentication, and setting Table Permissions to 'Contact' scope.",
        selfCheck: [
          { q: "What are the two building blocks of Power Pages data security?", a: "Web Roles + Table Permissions." },
          { q: "Which Table Permission scope restricts a user to only records linked to their Contact?", a: "Contact scope." }
        ]
      },
      {
        id: "lab-2",
        label: "Weekend Lab 2",
        title: "Build the Onboarding Model-Driven App + External Candidate Portal",
        isLab: true,
        duration: "4 Hours",
        concept: "Assemble the full internal HR/IT Model-Driven App (Forms, Views, Interactive Dashboard, BPF, Power Fx Command Bar, Custom Page) and connect an external Power Pages candidate intake form.",
        mindsetShift: "You now have a complete converged enterprise solution—internal back-office + external portal—running on a single Dataverse source of truth.",
        practice: [
          "Finalize the 'Employee Onboarding Hub' Model-Driven App with HR and IT Site Map areas.",
          "Verify Main Form tabs, Quick View for Department, Quick Create for Tasks, and the 3-stage Business Process Flow.",
          "Test the 'Mark Ready for Day 1' Power Fx Command button and 'Quick Equipment Wizard' Custom Page.",
          "Publish your Power Pages Candidate Pre-Boarding page with Contact-scoped Table Permissions.",
          "Record a 2-minute walkthrough of the end-to-end flow: Candidate submits laptop choice -> HR sees it in Model-Driven App -> advances BPF stage."
        ],
        interviewQ: "Explain how your converged architecture handles both internal HR staff and external candidates securely on one database.",
        interviewA: "Internal HR and IT use the Model-Driven App governed by Dataverse Business Units, Security Roles, and Column-Level Security. External candidates access Power Pages authenticated via Entra External ID, restricted by Web Roles and Contact-scoped Table Permissions—writing to the exact same Dataverse tables with zero sync jobs.",
        selfCheck: [
          { q: "Can an internal HR user advance the BPF and bulk-create equipment via the Custom Page?", a: "Test end-to-end in the played Model-Driven App." },
          { q: "Are Power Pages Table Permissions scoped to Contact (not Global Anonymous)?", a: "Verify in Power Pages Security -> Table Permissions." }
        ]
      }
    ]
  }
];
