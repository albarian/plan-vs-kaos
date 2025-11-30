# Direct Copilot Plan Mode Prompts for Students

Copy-paste these prompts directly into GitHub Copilot Chat (Plan Mode enabled) to generate plans for your projects.

---

## Prompt 1: Complete Planning Workflow (All-In-One)

**Use this when:** Starting a new project and you want one comprehensive prompt

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I want to build: [YOUR PROJECT DESCRIPTION]

Example: "A note-taking app where users can organize notes into folders, search by keyword, 
and export to markdown."

Before you generate code, I need a complete plan. Follow these steps:

STEP 1: PRODUCT REQUIREMENTS DOCUMENT
Generate a PRD that includes:
- Core features for MVP (must have in v1.0)
- Future enhancements (nice-to-have, defer to v2.0+)
- Data model: What entities exist? What relationships? What constraints?
- Technology stack: Frontend framework (if any), backend language/framework, database choice
- For each tech choice, explain why (don't just list)
- Success criteria: How do I know this project is "done"?

STEP 2: ARCHITECTURE REVIEW
Before I start coding, I need to be confident:
- Is this tech stack justified? Why this database and not another?
- What are 2-3 alternative architectures? Why did you reject them?
- What's the biggest risk in this architecture? How will we mitigate it?

STEP 3: IMPLEMENTATION PLAN (VERTICAL SLICE)
Break this into phases using a vertical-slice approach (not layer-by-layer).
Each phase should deliver an end-to-end feature, not just one layer.

Example: Phase 1 = "User can create a note and retrieve it" (not "build the backend API, then the frontend")

For each phase:
- Phase name and user-facing deliverable (what can a user do?)
- Specific files I'll need to create/modify
- Dependencies to install
- Estimated effort (hours)
- How does this phase build on the previous one?

Make the phases concrete enough that I could implement each one in a focused session.

STEP 4: CONFIDENCE CHECK
After generating the plan, rate your confidence (0-1) on:
- Clarity: Is the MVP crystal clear?
- Feasibility: Can Phase 1 realistically be implemented in 2-4 hours?
- Sequencing: Does each phase build on the prior one?
- Completeness: Is anything critical missing?

If any confidence < 0.80, refine the plan before I proceed to implementation.

STEP 5: OUTPUT FORMAT
Structure your response as:
## Product Requirements Document
[PRD content]

## Architecture Review & Justification
[Architecture choices + alternatives considered]

## Implementation Plan (Vertical Slice Phases)
[Each phase clearly outlined]

## Confidence Assessment
[Scores + notes on any gaps]

## Ready for Implementation?
[Yes/No + reason]

Go.
```

**After Copilot generates the plan:**

1. **Read the PRD**: Does it match what you want to build? If not, refine and regenerate.
2. **Check the phases**: Can you implement Phase 1 in a focused 2–4 hour session?
3. **Verify confidence**: If any score <0.80, ask Copilot: "Please refine Phase X because [reason]"
4. **Approve**: Once confident, say "Let's implement Phase 1" and Copilot will start generating code against this plan.

---

## Prompt 2: Simplified for Quick Projects

**Use this when:** You have a small scope and want a faster planning cycle

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I'm building: [PROJECT]

Generate a quick plan:
1. What are the 3-5 core features?
2. Tech stack (why)?
3. Three phases:
   - Phase 1: Minimal working version
   - Phase 2: Add the next feature
   - Phase 3: Polish
4. For each phase: deliverable + key files + effort estimate

Then rate your confidence (0-1) that this plan is clear and doable.
```

**When to use:** Prototypes, learning projects, hackathons

---

## Prompt 3: Team Collaboration Plan

**Use this when:** You're working with other developers and need a shared plan

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
Our team is building: [PROJECT]

We need a plan that multiple people can work on in parallel.

Generate:
1. FEATURES: The 6-8 most important features
2. TECH STACK: Specific choices (framework version, database, API design)
3. PHASES: 4-5 phases, each with parallel work opportunities
4. For each phase:
   - User-facing deliverable
   - Which components can be built in parallel?
   - Integration points (where does the team need to coordinate?)
   - Success criteria
5. ROLES: Who should own each phase? (backend engineer, frontend engineer, etc.)
6. RISKS: What could derail parallel development? How do we prevent it?

This plan will be shared with the team, so make it clear and unambiguous.
```

**After generation:** Share the plan with your team; discuss in a meeting to ensure alignment before coding.

---

## Prompt 4: Refactoring / Major Change Plan

**Use this when:** You're refactoring an existing system or adding a major feature to existing code

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I want to [REFACTOR / ADD FEATURE] to an existing system.

Current state: [Brief description of existing architecture]

Goal: [What we're trying to achieve]

Generate a plan that:
1. Minimizes disruption to existing code
2. Can be implemented in parallel without breaking the main branch
3. Includes a rollback strategy if something goes wrong
4. Addresses: what new files do we create? What existing files do we modify?

Phases:
- Phase 1: Foundation (what must exist before we can proceed?)
- Phase 2: Implementation (the actual refactoring/feature)
- Phase 3: Migration (move existing code/data over)
- Phase 4: Cleanup (remove old code)

For each phase: what files, what dependencies, estimated effort, and risk.
```

---

## Prompt 5: Data Model / Architecture Deep-Dive

**Use this when:** You're unsure about data structures or system design and need expert guidance before coding

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I'm building: [PROJECT]

I'm specifically uncertain about: [THE UNCLEAR PART]

Example: "How should I structure the database for notes + tags? Can a note have multiple tags? 
Should there be a junction table?"

Before I write any code, I need:

1. MULTIPLE APPROACHES: Show me 2-3 different ways to model this. For each:
   - How it works
   - When it's good (pros)
   - When it breaks (cons)
   - Example code/SQL

2. RECOMMENDATION: Which approach do you recommend and why?

3. IMPLEMENTATION PLAN: How does this design decision affect the phases?
   - Do I build the data layer first, or the API, or together?
   - What testing strategy fits this design?

4. FUTURE-PROOFING: How does this design scale if requirements change?
   - If we later need millions of notes?
   - If we later add collaborative editing?

Then, generate the full implementation plan incorporating the chosen design.
```

---

## Prompt 6: "I Already Have Code; Generate a Plan"

**Use this when:** You have a mess of code without a plan and need to impose order retroactively

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I have existing code for [PROJECT] but it was built without a clear plan (vibe coded).

The codebase structure: [Brief description of files/architecture]

I want to:
1. Understand what this code is actually trying to do
2. Identify technical debt
3. Propose a refactoring plan to make it maintainable

Generate:
1. REVERSE-ENGINEERED PRD: What features does this code actually implement?
2. ARCHITECTURE ANALYSIS: What was the intended design? Where did it diverge?
3. TECHNICAL DEBT INVENTORY: What anti-patterns or issues do you see?
4. REFACTORING PLAN (Vertical Slice):
   - Phase 1: Stabilize (add tests, document current behavior)
   - Phase 2: Refactor (incrementally improve design)
   - Phase 3: Extend (add new features cleanly)

For each phase: what files, what refactorings, estimated effort, risk.
```

---

## Prompt 7: Learning Project (Professor Template for Students)

**Use this when:** You're learning a new technology and want structure while exploring

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
I'm learning [TECHNOLOGY/FRAMEWORK].

I want to build: [PROJECT] to understand how [TECHNOLOGY] works.

Generate a learning plan with:

1. PREREQUISITES: What concepts should I understand first?

2. PROGRESSIVE COMPLEXITY PHASES:
   - Phase 1: Hello World + one simple feature (e.g., static page + basic interaction)
   - Phase 2: Introduce the key concept (e.g., state management, routing, API calls)
   - Phase 3: Combine concepts (e.g., state + API calls + UI updates)
   - Phase 4: Real-world patterns (e.g., error handling, validation, testing)

3. FOR EACH PHASE:
   - What [TECHNOLOGY] feature am I learning?
   - Deliverable I'll build
   - Key code patterns to understand
   - Common mistakes to avoid

4. AFTER EACH PHASE: What should I practice or understand before moving on?

This is a learning project, so the goal is understanding, not shipping fast.
```

---

## Prompt 8: Emergency Triage (When Vibe Coding Went Wrong)

**Use this when:** You have a project in chaos and need to salvage it

**Copy-paste into Copilot Chat (Plan Mode enabled):**

```
TRIAGE: My project is a mess.

Current problems: [List: "API keeps changing shape", "Database schema doesn't match code", etc.]

I need:
1. ROOT CAUSE ANALYSIS: Why did this happen? (Usually: no plan, reactive changes)
2. IMMEDIATE STABILIZATION PLAN: What's the minimum work to make this usable?
3. MEDIUM-TERM REFACTORING: How do we impose structure incrementally?
4. LONG-TERM PREVENTION: What process prevents this next time? (Answer: Plan Mode!)

Generate a phased rescue plan, where each phase is small enough to complete in 1-2 days.
```

---

## How to Iterate on Plans

### If You're Not Confident After Seeing the Plan

**Say to Copilot:**

```
I'm not confident about [SPECIFIC PHASE / DECISION].

Can you:
1. Explain why you chose [choice]? What were the alternatives?
2. Walk me through Phase X step-by-step?
3. What's the biggest risk in this approach?

Then, refine the plan to address my concerns.
```

### If Requirements Change Mid-Project

**Say to Copilot:**

```
NEW REQUIREMENT: [Describe the new feature or change]

How does this affect the original plan? Should we:
1. Add a new phase?
2. Integrate it into an existing phase?
3. Defer it?

Update the plan and tell me the new sequence.
```

### If You Get Stuck During Implementation

**Say to Copilot:**

```
I'm implementing Phase X, but I'm stuck on [PROBLEM].

Let me reference the plan: [COPY THE PHASE FROM THE PLAN]

The issue: [Describe what's not working]

Should I:
1. Adjust the implementation to match the plan?
2. Update the plan because it was incomplete?
3. Skip this and come back to it?

What's the next step?
```

---

## Anti-Pattern Detectors

### If You Find Yourself Saying This... You're Vibe Coding

| Red Flag | What It Means | Fix |
|----------|--------------|-----|
| "Let me just quickly add..." | Feature creep without planning | Stop. Update the plan first. |
| "Actually, let's use a different database" | Architecture thrashing | Revisit the plan's design decision. Why is it wrong? |
| "I'll refactor this later" | Accumulating tech debt | No. Build it right the first time per the plan. |
| "What does this component do again?" | Plan wasn't clear | Regenerate the plan with more detail. |
| "Why did I structure it this way?" | Forgotten reasoning | The plan should document the *why*. |

---

## Templates for Common Projects

### Template: Blog / Content Site

```
I'm building a [blog / documentation / portfolio] site.

Features: Users can [read posts / search / subscribe / comment].

Generate the plan.
```

### Template: Web App / SaaS

```
I'm building a [task manager / expense tracker / calendar] app.

Users: [Who uses it? Single user? Teams?]

Data: [What do they create/modify?]

Sharing: [Can they share data? With whom?]

Generate the plan.
```

### Template: API / Backend Service

```
I'm building an API for [purpose].

Clients: [Who calls this API?]

Data Model: [What does it store/manipulate?]

Scale: [Expected requests per second? Data size?]

Generate the plan.
```

---

## After the Masterclass: Your Workflow

**Every new project should follow this:**

1. **Use Prompt 1 or 2** to generate a plan with Copilot Plan Mode
2. **Review the plan** before touching code (this is non-negotiable)
3. **Implement Phase 1** using Plan Mode to guide code generation
4. **After Phase 1:** Reflect—did the plan hold up?
5. **For Phase 2+:** Reference the plan constantly; update if assumptions change

**The discipline:** Plan → Build to Plan → Reflect → Refine Plan → Repeat

This is professional development. This is how production systems are built.

---

**Version:** 1.0  
**For:** AI Degree Students Completing the Masterclass  
**Last Updated:** 2025-11-30  
**Remember:** Vibe coding feels fast at first. Planning feels slow at first. Over 6 months, planning is 5-10x faster and produces code you don't regret.
