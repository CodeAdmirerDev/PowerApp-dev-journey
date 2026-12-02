# Day 20: Power Pages Security (Table Permissions & Web Roles)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Power Pages security does NOT use internal Dataverse Security Roles. Instead, it uses Web Roles (Anonymous, Authenticated, Custom) combined with Table Permissions (Global, Contact, Account, Self scope) to control row-level access.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never expose a Dataverse table on Power Pages with Global Read to Anonymous users! Always lock down Table Permissions to Contact-scoped or Parent-scoped relationships.

## 2. Hands-On Practice Task (45–60 mins)

1. Configure a Web Role 'External Candidate' in Power Pages Management.
2. Create a Table Permission on 'New Hire' (or 'Equipment Request') with 'Contact' access scope so a signed-in candidate can ONLY view and update their own record.
3. Review authentication options (Microsoft Entra External ID / Azure AD B2C vs. local sign-in).

## 3. Senior Interview Q&A (15 mins)

**Question:** A consultant built a Power Pages list of New Hires, and anyone on the internet can see all employees' emails. What went wrong?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

They likely assigned a Table Permission with 'Global' Read access to the 'Anonymous Users' Web Role. Fix it immediately by removing Anonymous access, requiring authentication, and setting Table Permissions to 'Contact' scope.

</details>

## 4. Quick Self-Check

- **What are the two building blocks of Power Pages data security?**  
  *Answer:* Web Roles + Table Permissions.
- **Which Table Permission scope restricts a user to only records linked to their Contact?**  
  *Answer:* Contact scope.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
