# Masterclass Prompt Template: GitHub Copilot Plan Mode & Structured Development

**Purpose:** Teach AI degree students how to use GitHub Copilot Plan Mode to replace "vibe coding" with disciplined, structured planning before implementation.

**Context:** This template is designed for instructor use in a masterclass setting—both for demonstrating best practices to students and for students to use in hands-on exercises.

---

## Part 1: The Masterclass Framework

### Learning Objectives (What Students Will Understand)

By the end of this masterclass, students will:

1. **Recognize the problem:** Understand why "vibe coding" (reactive, unplanned LLM-assisted development) produces technical debt and fragile systems
2. **Adopt the methodology:** Learn structured planning-before-implementation as the foundation for professional AI-assisted development
3. **Master the tool:** Use Copilot Plan Mode to generate actionable, hierarchical implementation plans
4. **Practice the workflow:** Execute a real project using Plan Mode, from PRD → Plan → Implementation
5. **Evaluate the impact:** Compare plan-driven vs. unplanned development on code quality, velocity, and team collaboration

### Key Concepts to Convey

**Vibe Coding vs. Prompt-Driven Development (PDD):**

| Aspect | Vibe Coding | Plan-Driven Development |
|--------|------------|----------------------|
| **Workflow** | "Chat with AI, see what happens" | "Plan first, then implement against plan" |
| **Risk** | High (accumulating technical debt, architectural contradictions) | Low (intentional decisions, documented trade-offs) |
| **Scalability** | Breaks down at ~5,000 LOC or multi-developer teams | Scales to enterprise systems |
| **Teachability** | Junior developers internalize bad habits | Junior developers learn how professionals work |
| **When appropriate** | Prototype / weekend project | Production code, team environments, educational projects |

**Why Plan Mode Matters:**

Copilot Plan Mode enforces the human decision-making gate before code generation. It generates a machine-readable JSON plan that both:
- Shows the human exactly what will be built (transparency)
- Constrains the LLM's implementation to follow that plan (coherence)

This is the key difference from plain Chat: **the plan becomes the source of truth**, reducing hallucination and architectural drift.

---

## Part 2: Instructor Demo Prompt

Use this when demonstrating to students how to structure a project from scratch.

```
[MASTERCLASS_CONTEXT]
You are teaching a class of AI degree students about professional AI-assisted development.
We're demonstrating how GitHub Copilot Plan Mode enforces discipline and prevents technical debt.

[TASK]
Let's plan a full-stack web application: a Simple Task Management System.

High-level requirement: Users can create, list, update, and delete tasks. Tasks have a title, 
description, due date, and completion status. The system must be deployable and documented.

[PLANNING_GATE_FIRST]
Before generating any code, we will create a detailed plan.
This plan is non-negotiable—all implementation follows it.

[PRD_GENERATION]
First, generate a Product Requirements Document that includes:
1. Feature list (MVP + future enhancements)
2. User workflows (happy path + edge cases)
3. Data model (entities, relationships, constraints)
4. Architecture decision: frontend stack (HTML/CSS/JS vs. React?), backend (Node/Express vs. Python/Flask?), database
5. Success criteria: what makes this "done"?

[PLAN_GENERATION]
Then, create a step-by-step implementation plan using a modified vertical-slice approach:
- Phase 1: Minimal viable product (basic CRUD, in-memory storage, static frontend)
- Phase 2: Persistence (database integration)
- Phase 3: Frontend polish & validation
- Phase 4: Deployment setup

For each phase:
- Concrete deliverables (e.g., "User can create a task via form submission")
- Files to create/modify
- Dependencies needed
- Estimated effort

[PEDAGOGICAL_SIGNAL]
After generating the plan, explicitly address:
1. How does this plan prevent vibe coding?
2. What would happen if we skipped this planning step?
3. How would this plan help a team of 3 developers coordinate?
4. Where would an unplanned approach likely accumulate tech debt?

[OUTPUT_FORMAT]
## Product Requirements Document
### Features
### User Workflows
### Data Model
### Architecture Decisions
### Success Criteria

## Implementation Plan (Vertical Slice)
### Phase 1: MVP
- Deliverables
- Files
- Dependencies
- Effort estimate

### Phase 2: Persistence
[Continue pattern...]

## Pedagogical Reflection
[Address questions above]
```

**How to Use in Class:**

1. **Present the PRD:** Show students the feature list, data model, architecture
   - *Ask:* "What would happen if we started coding before this? What decisions would we have to make ad-hoc?"

2. **Present the Plan:** Show the phased breakdown
   - *Ask:* "Why vertical slices instead of layer-by-layer (all backend, then all frontend)? How does this benefit LLM-assisted development?"

3. **Execute Phase 1:** Have students (or narrate yourself) use Copilot to implement MVP
   - *Observation:* Show how following the plan keeps Copilot aligned
   - *Compare:* Show a snippet of what would happen if you said "build this without a plan"

---

## Part 3: Student Exercise Prompt Template

Provide this template to students for hands-on lab work. They fill in their own project requirements.

```
[CONTEXT]
You are a professional software engineer planning a project using GitHub Copilot Plan Mode.
You understand that planning *before* coding prevents architectural chaos and technical debt.

[YOUR_PROJECT]
Describe what you want to build: [fill in]

Example: "A note-taking app where users can organize notes into folders, search by keyword, 
and export to markdown."

[PLANNING_DISCIPLINE]
You will NOT write any code until you have:
1. A clear PRD
2. An approved, phased plan
3. Explicit confidence that this plan is sound

Skipping this step = vibe coding = technical debt.

[STEP_1_REQUIREMENTS]
Generate a PRD that covers:
- Core features (what must exist for v1)
- Future enhancements (what's deferred)
- Data model: What entities? What relationships?
- Tech stack: Frontend? Backend? Database?
- Success metrics: How do you know this is done?

[STEP_2_ARCHITECTURE_REVIEW]
Before generating the plan, review the architecture:
- Is the tech stack justified? (Why this DB and not that one?)
- Are there alternatives? Why did you reject them?
- What's the biggest risk in this architecture? How will you mitigate it?

[STEP_3_PLAN_GENERATION]
Generate a vertical-slice implementation plan:
- Slice 1: Simplest end-to-end feature (user creates a note, stores it, retrieves it)
- Slice 2: Add search/filtering
- Slice 3: Add folders/organization
- Slice 4: Export + polish

For each slice:
- Specific user-facing deliverable (e.g., "User can create a note via form")
- What code files need to exist
- What dependencies to install
- Estimated effort (in 1-hour increments)

[STEP_4_CONFIDENCE_CHECK]
Before proceeding to implementation, rate your confidence (0-1):
- **Clarity:** Do I fully understand what needs to be built in Slice 1?
- **Feasibility:** Can I implement Slice 1 in a reasonable timeframe (e.g., 2–4 hours)?
- **Sequencing:** Are later slices dependent on earlier slices in a sensible order?

If any confidence < 0.80, refine the plan before moving to Step 5.

[STEP_5_IMPLEMENTATION]
NOW (and only now) use Copilot to implement Slice 1:
- Reference the plan explicitly: "According to our plan, Slice 1 requires [...]"
- If Copilot suggests deviations from the plan, flag them
- After implementation, verify: "Does this match the plan?"

[STEP_6_REFLECTION]
After completing Slice 1:
1. What did the plan protect you from?
2. Where did Copilot try to deviate? Why?
3. How would an unplanned approach have felt different?
4. Would it have been faster? Cleaner? Why or why not?

[ANTI-PATTERN_WATCH]
Catch yourself if you:
- "Just quickly add a feature not in the plan"
- "The API should probably do X instead of Y" (mid-implementation decision-making)
- "Let's refactor this layer" (architecture changes after Phase 1)

These are vibe-coding tells. Instead: update the plan first, then code to the plan.
```

---

## Part 4: GitHub Copilot Plan Mode Mechanics (Technical Deep-Dive)

### What Plan Mode Does Under the Hood

When you submit a request to Copilot Plan Mode:

1. **Request Analysis:** Copilot reads your request and determines if it requires multiple steps
2. **Markdown Plan:** Generates a human-readable plan with goals and phases
3. **JSON Scratchpad:** Creates an internal `plan-{sessionId}.json` that Copilot uses to track:
   - Step-by-step breakdown
   - Completion status
   - Reasoning and observations
   - Adaptive adjustments

4. **Available Tools (in Plan Mode):**
   - `plan`: Generate initial structured plan
   - `adapt_plan`: Refine based on feedback
   - `update_plan_progress`: Mark steps as done
   - `record_observation`: Log runtime insights
   - `finish_plan`: Complete and summarize

### How to Activate Plan Mode

**In VS Code / JetBrains / Xcode / Eclipse:**

1. Open Copilot Chat
2. Select "Plan mode" from the agents dropdown
3. Describe your task in natural language
4. Click Submit; Copilot generates a markdown plan + starts execution
5. Review before proceeding; refine the plan if needed
6. Approve "Start Implementation" or "Open in Editor"

**For This Masterclass:**

Show students the checkbox in VS Code: Settings → GitHub → Copilot → Enable Planning

---

## Part 5: The Masterclass Narrative Arc

### Slide/Demo Sequence

**Segment 1: The Problem (10 min)**
- Demo: Show what "vibe coding" looks like (stream-of-consciousness chat, no plan)
  - Request: "Build a task app"
  - Copilot starts generating code without architectural clarity
  - Midway: "Actually, let me use a different database" (Copilot breaks structure)
  - Result: Messy, contradictory code
- **Student observation task:** Identify where decisions were made ad-hoc

**Segment 2: The Solution (10 min)**
- Demo: Show Plan Mode on the same task
  - Same request, but use Plan Mode
  - Copilot generates PRD, phases, data model first
  - Show the markdown plan + JSON scratchpad
  - Now all code generation flows from the plan
  - Result: Coherent, intentional code

**Segment 3: Hands-On Exercise (30 min)**
- Students work in pairs using the "Student Exercise Prompt Template" above
- Provide a pre-defined project scope: "Build a simple expense tracker"
- Have them follow steps 1–4 (don't code yet, just plan)
- Circulate and check: Are they resisting the urge to code before planning?

**Segment 4: Execution (30 min)**
- Students move to Step 5 (implementation with Copilot Plan Mode)
- Observe how often Plan Mode prevents architectural inconsistencies
- Have them note deviations Copilot suggests; discuss why

**Segment 5: Debrief (10 min)**
- Group reflection: What did planning protect you from?
- Discussion: When would vibe coding actually be appropriate? (Prototypes, exploration)
- Key takeaway: Professional development = plan-driven; exploration = vibe coding

---

## Part 6: Instructor Talking Points

### On "Vibe Coding"

> "Vibe coding feels fast at first because you skip planning. But you pay for it later: when the architecture breaks, when a junior adds a feature that contradicts an earlier design, when you can't explain to your team why this component does what it does."

### On Plan Mode as a Gate

> "Plan Mode is a forcing function. It says: 'Before I generate code, show me the plan.' This one step—just reviewing the plan before coding—catches 80% of architectural mistakes that would cost weeks to fix later."

### On Vertical Slices

> "Why build end-to-end slices instead of all backend, then all frontend? Because with LLM assistance, we want frequent feedback loops. Slice 1 is a complete, tiny system. Slice 2 builds on it. If Slice 1 is wrong, we catch it before Slice 4 is broken."

### On Teaching vs. Production

> "In a professional team, this is non-negotiable. In a masterclass, even more so—you're learning how professionals think, not shortcuts."

---

## Part 7: Common Student Objections & Responses

| Objection | Response |
|-----------|----------|
| "Isn't planning slow?" | "Planning is 10-15% of total time. Without it, refactoring is 40-60% of time. Net win: 2-5x faster." |
| "Copilot will figure it out as we go" | "Copilot is responding to your prompts, not your architecture. Without a plan, each prompt is isolated; Copilot forgets context." |
| "This feels bureaucratic" | "It's only bureaucratic if you're not building. In 2 hours, you'll have Slice 1 running. That's not bureaucracy; that's intentionality." |
| "Can't I just refactor later?" | "Yes, but refactoring an unplanned system costs 5-10x more than planning upfront. You're not avoiding work; you're choosing when to do it." |
| "What if I get the plan wrong?" | "Then you update it. That's Phase 4 of this template: confidence checking. If confidence <0.80, you refine before coding." |

---

## Part 8: Take-Home Template for Students

Provide this minimal template for students to use in their own projects after the masterclass:

```
# Project Plan Template (Use This After Masterclass)

## 1. What Am I Building?
[One-paragraph description]

## 2. Features (MVP)
- Feature 1
- Feature 2
- Feature 3

## 3. Tech Stack
- Frontend: [Why?]
- Backend: [Why?]
- Database: [Why?]

## 4. Implementation Plan (Vertical Slices)

### Slice 1: [Name]
- Deliverable: [User can...]
- Files: [Which files/folders?]
- Time: [1–2 hours?]

### Slice 2: [Name]
[Repeat]

## 5. Am I Ready to Code?
Rate 0–1 (all must be ≥0.8):
- Clarity: [ ]
- Feasibility: [ ]
- Sequencing: [ ]

## 6. Go Build (Using Plan Mode)
For each slice:
- Reference the plan: "According to my plan, Slice 1 requires..."
- Use Copilot Plan Mode
- After implementation: "Does this match the plan?"
```

---

## Part 09: Recommended GitHub Resources to Share

- **Official Docs:** https://docs.github.com/en/copilot/tutorials/plan-a-project
- **VS Code Planning:** https://code.visualstudio.com/docs/copilot/chat/chat-planning
- **Visual Studio Agent Mode:** https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-mode
- **JetBrains / Eclipse / Xcode:** GitHub Blog changelog link (in resources above)

---

## Part 10: Instructor Notes

### Before the Masterclass

- Test Copilot Plan Mode yourself on the demo task (Task Management System)
- Prepare a "vibe coding" demo that shows architectural chaos—use an actual messy project if possible
- Have the "expense tracker" exercise pre-scoped so students don't waste time on requirement-gathering
- Prepare a breakout room or pair-programming setup for the hands-on segment

### During the Masterclass

- **Emphasize the gate:** Planning happens *before* coding. Full stop.
- **Show the plan:** Make sure students see the markdown and discuss the JSON scratchpad (not all students will know that LLMs need machine-readable state)
- **Observe resistance:** Watch for students trying to "just code" without a plan. Call this out as a teaching moment
- **Normalize refinement:** If a student's confidence is <0.8, this isn't failure; it's the system working. Celebrate refinement

### After the Masterclass

- Provide the take-home template
- Encourage students to use Plan Mode on their next project, even small ones
- Collect reflections: "What surprised you about planning?"

---

## Part 11: Connecting to Broader AI Development Practices

**This masterclass is a building block toward:**

1. **Prompt-Driven Development (PDD):** Planning as the core discipline
2. **LLM-Assisted Architecture:** Using planning to guide AI-generated code at scale
3. **Team Collaboration with AI:** Plans as shared artifacts that coordinate human + AI work
4. **Avoiding Technical Debt:** Intentionality now = maintainability later

---

**Version:** 1.0  
**Designed for:** AI degree students learning professional AI-assisted development  
**Research basis:** GitHub Copilot Plan Mode, Vertical Slice methodology, Prompt-Driven Development, pedagogical AI integration best practices  
**Last updated:** 2025-11-30
