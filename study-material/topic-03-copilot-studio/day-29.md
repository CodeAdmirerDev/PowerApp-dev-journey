# Day 29: Authentication & Security (Microsoft Entra ID)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 6)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 28 completed

---

## 1. Concept Guide (From Scratch)

### The 3 Authentication Options in Copilot Studio
Under **Settings → Security → Authentication**, you choose how users sign in:
1. **No authentication:** Anyone with the link can chat. *(NEVER use this for internal HR/IT bots with SharePoint or Dataverse connected!)*
2. **Authenticate with Microsoft (Recommended for Teams/M365):** Zero-config SSO using Microsoft Entra ID. Automatically populates `System.User.Email`, `System.User.DisplayName`, and `System.User.Id`—and passes the user's identity to SharePoint Knowledge Sources!
3. **Authenticate manually:** Used when deploying to custom external websites or requiring custom Entra ID App Registration scopes (e.g., calling a custom protected API on behalf of the user).

### Why Entra ID Auth Protects SharePoint
Because `New Hire Buddy` is grounded on your `HR Onboarding Policies` SharePoint library, **Authenticate with Microsoft** ensures **security trimming**: if a confidential `Executive_Comp.pdf` sits in SharePoint with restricted permissions, regular employees **cannot** trick the bot into reading it!

---

## 2. Common Beginner Mistakes to Avoid

1. **Setting Authentication to `No authentication` while testing SharePoint Knowledge:** SharePoint Knowledge Sources won't return restricted internal files without a valid Entra ID user token.
2. **Hardcoding a user's email in Topic tests instead of using `System.User.Email`:** In production Teams chats, `System.User.Email` gives you the signed-in employee's email automatically!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Enforce Entra ID Auth & Personalize Greetings
1. Open `New Hire Buddy` → **Settings → Security → Authentication**.
2. Verify **Authenticate with Microsoft** is selected → **Save**.
3. Open **Topics → System → Greeting** (or Conversation Start):
   - Personalize the welcome message using `System.User.DisplayName`:
     `"Hi {System.User.DisplayName}! I'm New Hire Buddy. Ask me about HR onboarding policies, check your onboarding status, or request IT equipment."`
4. In `Check Onboarding Status` (Day 23), optionally pre-fill `Global.EmployeeEmail` or offer a quick-reply button (`"Check my own status ({System.User.Email})"` vs. `"Check another hire"`).
5. **Save** and test in the Test Pane (when signed in, verify `System.User.DisplayName` resolves to your name!).

**Expected Outcome:** `New Hire Buddy` enforces Microsoft Entra ID authentication, personalizes greetings via `System.User.DisplayName`, and security-trims SharePoint Knowledge queries.

---

## 4. Quick Self-Check

1. **Which system variable holds the signed-in user's email when Entra ID auth is enabled?**  
   *Answer:* `System.User.Email`.
2. **Why is `Authenticate with Microsoft` mandatory when grounding on internal SharePoint libraries?**  
   *Answer:* It provides the user's Entra ID token so SharePoint enforces document-level permissions (security trimming).

---

## 5. Senior Interview Q&A

**Q:** *Why is `Authenticate with Microsoft` required when grounding an agent on internal SharePoint document libraries?*

> **Model Answer:**  
> "SharePoint knowledge grounding relies on the signed-in user's delegated Microsoft Entra ID token to enforce document-level security trimming. Without Entra ID authentication, the agent cannot verify user identity and cannot safely serve permission-restricted SharePoint files."
