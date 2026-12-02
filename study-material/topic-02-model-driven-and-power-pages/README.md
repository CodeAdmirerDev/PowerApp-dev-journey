# Topic 2: Model-Driven Apps & Power Pages (Weeks 3–4 · Days 11–20 + Weekend Lab 2)

**Level:** Beginner (From Scratch) → Converged Enterprise App Architect  
**Duration:** 2 Weeks (1.5–2 hours/weekday + 4-hour Weekend Lab)  
**Prerequisites:** [Topic 1 (Dataverse Architecture)](../topic-01-dataverse/README.md) completed (`EmployeeOnboardingHub` solution with 4 tables & sample data)  
**Capstone Milestone:** Build the internal HR/IT **Model-Driven App** (Forms, Views, Interactive Dashboard, BPF, Power Fx Command Bar, Custom Page) + external **Power Pages Candidate Portal** on the same Dataverse tables.

---

## Why This Topic Matters (Coming from Canvas Apps)

If you've spent 5 years building **Canvas Apps**, you're used to manually placing every gallery, text input, header, and navigation button on a blank screen.
- **Model-Driven Apps** flip that model: you design the **Dataverse tables, Forms, Views, and Site Map**, and Power Platform automatically renders a responsive, accessible, Excel-exportable enterprise UI in hours instead of weeks.
- **Converged Apps (Custom Pages + Modern Commanding)** let you embed Canvas-style pixel-perfect UI and Power Fx buttons *inside* Model-Driven Apps—giving you the best of both worlds.
- **Power Pages** extends your exact same Dataverse tables to **external users** (job candidates, vendors, partners) with Web Roles and row-level Table Permissions.

---

## How to Prepare Before Starting Day 11

1. **Verify Topic 1 Lab Data:** Confirm your `EmployeeOnboardingHub` solution in `make.powerapps.com` has your 4 tables (`Department`, `New Hire`, `Onboarding Task`, `Equipment Request`) and at least 2–3 sample rows.
2. **Understand 4 Model-Driven Building Blocks:**
   - **Site Map:** Left-hand navigation menu (`Area → Group → Subarea`).
   - **Forms:** Record detail screens (`Main`, `Quick Create`, `Quick View`, `Card`).
   - **Views:** Saved server-side tables/queries (`Public`, `Associated`, `Lookup`).
   - **BPF (Business Process Flow):** Guided stage bar at the top of a record.
3. **Browser Tip:** Keep **DevTools (F12)** handy for Day 18 (JavaScript Client API) and an **Incognito/InPrivate** browser window for Days 19–20 (testing Power Pages as an external candidate).

---

## 2-Week Schedule

| Day | Focus Area | Capstone Deliverable |
|---|---|---|
| [Day 11](./day-11.md) | Model-Driven App Architecture & Site Map Navigation | `Employee Onboarding Hub` Model-Driven App + HR/IT Areas |
| [Day 12](./day-12.md) | Forms (Main, Quick Create, Quick View, Card) | Multi-tab `New Hire` Main Form, Task Quick Create, Dept Quick View |
| [Day 13](./day-13.md) | Views (System, Public, Associated, Custom Filters) | `Starting This Month` & `My Overdue Tasks` Views |
| [Day 14](./day-14.md) | Charts & Interactive Dashboards | `HR Operations Dashboard` with live click-to-filter streams |
| [Day 15](./day-15.md) | Business Process Flows (BPF) & Branching | 3-Stage Onboarding BPF + Contractor branch |
| [Day 16](./day-16.md) | Modern Commanding with Power Fx | `Mark Ready for Day 1` Command Bar button |
| [Day 17](./day-17.md) | Custom Pages (Canvas UI inside Model-Driven) | `Quick Equipment Wizard` Custom Page (bulk create with `ForAll`) |
| [Day 18](./day-18.md) | Client-Side Scripting (`executionContext`, `OnLoad`/`OnSave`) | `obh_newhire_form.js` blocking personal email domains on save |
| [Day 19](./day-19.md) | Power Pages Fundamentals (External Portals) | `Candidate Pre-Boarding Portal` connected to Dataverse |
| [Day 20](./day-20.md) | Power Pages Security (Table Permissions & Web Roles) | `External Candidate` Web Role + `Contact`-scoped Table Permissions |
| [Weekend Lab 2](./weekend-lab-2.md) | End-to-End Converged App + External Portal | Tested internal Model-Driven App + external Power Pages flow |

---

## Topic 2 Mastery Checklist

- [ ] You can explain when to choose **Model-Driven + Custom Pages** over a standalone **Canvas App**.
- [ ] You know the difference between **Quick Create**, **Quick View**, and **Main** forms.
- [ ] You can build a **Power Fx Command Bar** button and a **Business Process Flow** with conditional branching.
- [ ] You never use deprecated `Xrm.Page`—always `executionContext.getFormContext()`.
- [ ] You never grant `Global` Read to `Anonymous Users` on sensitive Dataverse tables in **Power Pages**.
