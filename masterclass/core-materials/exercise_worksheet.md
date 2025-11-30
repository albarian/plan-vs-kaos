# Planning Exercise Worksheet: Expense Tracker

> **For Students:** Use this worksheet during Segment 3 (30-minute planning exercise with your pair)
>
> **Work in pairs:** One person drives the Copilot conversation, the other takes notes and asks critical questions
>
> **Time Budget:** 25 minutes planning + 5 minutes confidence check & reflection

---

## Your Challenge

Build a simple **expense tracker** where users can:
- Create expenses with amount, category, and date
- View a list of all expenses
- Filter expenses by category

**Important:** You're planning only (no coding yet). We're testing your discipline: Can you resist the urge to "just start coding"?

---

## Step 1: Generate PRD (0-5 minutes)

### What You're Doing
Use GitHub Copilot Plan Mode (Prompt 1) to generate a Product Requirements Document.

### Instructions
1. Open GitHub Copilot Chat
2. **Ensure Plan Mode is enabled** (look for Plan Mode toggle/setting)
3. Use **Prompt 1 from `copilot_student_prompts.md`** (Complete Planning Workflow)
4. Fill in the project description:

```
I want to build: A simple expense tracker where users can create expenses
(with amount, category, and date), view a list of all expenses, and filter
expenses by category.

[Continue with rest of Prompt 1...]
```

### Checkpoint Questions (2-3 minutes into this step)
- [ ] Do we have a clear list of **MVP features**? (What's v1.0 vs. v2.0?)
- [ ] Is the **data model** defined? (What entities, fields, constraints?)
- [ ] Have we chosen a **tech stack** and justified each choice?
- [ ] Are **success criteria** measurable? (Not "works well" but "loads in <100ms")

**🚩 Red Flag:** If you can't answer all checkpoints with confidence, ask Copilot to refine the PRD before moving on.

**Pair Check:** Does your partner understand the PRD? If they're confused, the PRD isn't clear enough.

---

## Step 2: Review Architecture (5-12 minutes)

### What You're Doing
**Challenge Copilot's suggestions.** Don't blindly accept the tech stack—question it.

### Critical Questions to Ask

#### About the Database
- **Copilot suggested:** [SQLite / PostgreSQL / MongoDB / other]
- **Why this database and not another?** (Ask: "Why SQLite instead of PostgreSQL?")
- **What's the trade-off?** (What do we gain? What do we lose?)

#### About the Tech Stack
- **Frontend:** [Plain HTML/CSS/JS / React / Vue / other]
  - Why this and not a framework?
  - If Copilot suggested React: Is it overkill for an MVP?

- **Backend:** [Node.js / Python / Go / other]
  - Why this language?
  - What alternatives did we consider?

#### About Architecture Risks
- **What's the biggest risk in this architecture?**
- **When would we need to refactor?**
- **Example:** "SQLite works for 1 user, but what if we need multi-user in v2.0?"

### Checkpoint Questions (10-12 minutes into exercise)
- [ ] Can we justify **each tech choice in 1 sentence**?
- [ ] Have we **considered 2-3 alternatives** and explained why we rejected them?
- [ ] Do we know the **biggest risk** and how to mitigate it?
- [ ] Is the risk **acceptable for MVP**, or do we need to change the architecture?

**🚩 Red Flag:** If you're choosing React "because everyone uses it" or MongoDB "because it's popular," that's not a justification. Ask Copilot: "Why React for this specific project? What problem does it solve?"

**Instructor will ask:** "Why did you choose [X] over [Y]?" Be ready to answer.

---

## Step 3: Create Phases (12-20 minutes)

### What You're Doing
Break your expense tracker into **4 vertical-slice phases**.

### What's a Vertical Slice?
**Vertical Slice:** End-to-end feature that delivers user value
- ✅ **Good:** "Phase 1: User can create expense AND see it in list"
- ❌ **Bad:** "Phase 1: Set up database"

**Layer-by-Layer:** Building one layer at a time (backend, then frontend)
- ❌ **Bad:** "Phase 1: Build all API endpoints" (no user-facing value)
- ❌ **Bad:** "Phase 2: Build frontend" (can't test until Phase 2 is done)

### For Each Phase, Define:

**Phase [Number]: [Name]**

**User-Facing Deliverable:** "User can [do something specific]"
- Example: "User can create an expense and see it appear in the list"

**Files to Create/Modify:** Be concrete
- ✅ Good: `server.js`, `public/index.html`, `public/app.js`
- ❌ Bad: "Backend files" (too vague)

**Dependencies to Install:** Specific packages
- ✅ Good: `npm install express cors`
- ❌ Bad: "Install packages" (which ones?)

**Estimated Effort:** In hours (be realistic)
- Phase 1 should be **2-4 hours max**
- If Phase 1 >4 hours, it's too big—break it down

**How it builds on previous phase:** What changed from Phase N-1?

### Example of Good Phases

**Phase 1: Create & Retrieve Expense (End-to-End)**
- **User-Facing:** User fills form, submits, sees expense in list
- **Files:** `server.js` (in-memory array), `public/index.html`, `public/app.js`
- **Dependencies:** `express`, `cors`
- **Effort:** 2-3 hours
- **Builds on:** N/A (first phase)

**Phase 2: Add Database Persistence**
- **User-Facing:** Expenses survive server restart
- **Files:** Modify `server.js`, add `models/Expense.js`, `config/database.js`
- **Dependencies:** `sequelize`, `sqlite3`
- **Effort:** 1-2 hours
- **Builds on:** Swaps in-memory array (Phase 1) for database

**Phase 3: Add Filtering**
- **User-Facing:** User can filter expenses by category
- **Files:** Modify `public/index.html` (add filter dropdown), `public/app.js`, `server.js`
- **Dependencies:** None (uses existing packages)
- **Effort:** 2 hours
- **Builds on:** Adds query parameters to Phase 2's API

**Phase 4: Export & Polish**
- **User-Facing:** User can export to CSV, UI works on mobile
- **Files:** Modify all `public/*` files, add `/expenses/export` endpoint
- **Dependencies:** None
- **Effort:** 1-2 hours
- **Builds on:** Adds export + responsive CSS to Phase 3

### Copilot Pro Tip
If Copilot gives you vague phases, say:
> "For Phase 1, what specific files do I need? Be concrete. What exact npm packages?"

### Checkpoint Questions (18-20 minutes into exercise)
- [ ] Is **Phase 1 a complete, working feature** (not just backend setup)?
- [ ] Can **Phase 1 be implemented in 2-4 hours**? (If >4 hours, break it down)
- [ ] Does **each phase build incrementally** on the previous one?
- [ ] Are phases **independently testable**? (Can you test Phase 1 before Phase 2?)

**🚩 Red Flag:** If Phase 1 is "Set up database schema" with no user-facing feature, that's **layer-by-layer, not vertical**. Redo it as: "User can create expense and see it in list (using in-memory array, no database yet)."

**Pair Check:** Could you start implementing Phase 1 right now? If not, the phase isn't concrete enough.

---

## Step 4: Confidence Check (20-25 minutes)

### What You're Doing
Honestly assess your plan's quality using **confidence scoring** (0-1 scale).

### Rate Your Confidence (0.0 - 1.0)

| Dimension | Your Score | Rationale (Why this score?) |
|-----------|------------|----------------------------|
| **Clarity** | _______ | Do I fully understand what Phase 1 requires? Is the MVP scope crystal clear? |
| **Feasibility** | _______ | Can I realistically implement Phase 1 in 2-4 hours? Do I have the skills? |
| **Sequencing** | _______ | Does each phase build logically on the previous one? No dependencies skipped? |
| **Completeness** | _______ | Is anything critical missing from the plan? Do I know what to build? |

### Decision Rules

**✅ All scores ≥ 0.80:** You're ready to code! (Tell instructor: "We're at 0.80+")

**⚠️ Any score < 0.80:** Refine the plan before proceeding
- Ask Copilot: "Please refine [dimension] because [reason]"
- Example: "Please refine Feasibility for Phase 1 because it seems too large (>4 hours)"

### Common Refinements

**Low Clarity (< 0.80):**
- Problem: "I don't understand the data model" or "MVP scope is fuzzy"
- Fix: Ask Copilot: "Clarify the data model. What entities, fields, and constraints?"

**Low Feasibility (< 0.80):**
- Problem: "Phase 1 feels too big" or "I don't know how to implement X"
- Fix: Ask Copilot: "Break Phase 1 into smaller sub-phases" or "How do I implement X in [framework]?"

**Low Sequencing (< 0.80):**
- Problem: "Phase 3 seems to need Phase 4's features" or "Order feels off"
- Fix: Ask Copilot: "Reorder phases to build incrementally. Phase 1 should be simplest."

**Low Completeness (< 0.80):**
- Problem: "What about error handling?" or "How do I deploy this?"
- Fix: Ask Copilot: "What's missing for a working MVP? Add it to the plan."

### What Good Scores Look Like

**Example: Realistic Confidence**
- Clarity: 0.92 (MVP is clear, minor: DELETE operation not specified)
- Feasibility: 0.88 (Phase 1 realistic, slight risk: never used Sequelize before)
- Sequencing: 0.95 (Perfect vertical slices)
- Completeness: 0.85 (Missing DELETE and UPDATE operations, acceptable for MVP)

**Why not all 1.0?** Because honest assessment catches problems early. If everything is "perfect," you're not thinking critically.

**🚩 Red Flag:** All scores = 1.0? You're probably being overconfident. Re-assess honestly.

---

## Wrap-Up (25-30 minutes)

### What You've Accomplished
- [ ] Complete PRD with features, data model, tech stack
- [ ] Architecture justification with alternatives considered
- [ ] 4 vertical-slice phases with concrete deliverables
- [ ] Confidence scores ≥ 0.80 on all dimensions

### Reflection Questions (Discuss with your pair)
1. **What would have happened if you started coding without this plan?**
   - Example: "We'd have built the backend first, then realized the frontend needs different data"

2. **Where did Copilot try to suggest features outside your MVP?**
   - Example: "Copilot suggested user authentication, but we deferred it to v2.0"

3. **How does this plan help if you're working with a teammate?**
   - Example: "We can split phases: I do Phase 1, you do Phase 2 in parallel"

4. **What's the biggest risk you identified?**
   - Example: "SQLite won't scale to multi-user, but we're using an ORM to make migration easier"

### Share with Class (If Time Permits)
**Instructor will ask:** "Who wants to share one trade-off you made?"
- Example answer: "We chose plain HTML over React because the MVP is simple. If we add real-time features in v2.0, we'll refactor to React."

---

## Next Steps (Segment 4)

In Segment 4, you'll watch the instructor implement **Phase 1** using a plan similar to yours. Notice:
- How the **plan guides the code** (no "what do I build next?" confusion)
- When Copilot tries to **deviate from the plan** (instructor corrects it)
- How **vertical slicing** means Phase 1 is fully testable (no integration hell)

**Your job:** Compare your plan to the instructor's plan. What did you do differently? Why?

---

## Anti-Patterns to Avoid (Catch Yourself!)

### Vibe Coding Red Flags
- [ ] "Let's just start coding and see what happens" → **NO!** Plan first.
- [ ] "Copilot suggested authentication, let's add it" → **Is it in your MVP?** If no, defer to v2.0.
- [ ] "I'll refactor the database later" → **Why later?** Plan it now or accept the risk.
- [ ] "Phase 1 is setting up the project structure" → **That's not a user-facing feature.** Redo as vertical slice.

### Professional Habits (Celebrate These!)
- [x] "Our confidence on Feasibility is 0.65; let's refine Phase 1"
- [x] "Copilot suggested MongoDB, but we're using SQLite because [reason]"
- [x] "We deferred user authentication to Phase 5 because it's not MVP"
- [x] "Each phase can be demoed independently"

---

## Instructor Notes (Circulate & Watch For)

### Minutes 0-5: Students open Copilot, use Prompt 1
**Watch for:**
- Students filling in the template (not just copy-pasting Prompt 1)
- **Common question:** "How do we start?" → Answer: "Describe the expense tracker in 1-2 sentences. What does it do?"

### Minutes 5-12: Copilot generates PRD + Architecture
**Watch for:**
- Students **reading the plan critically** (not just accepting everything)
- **Encourage questioning:** "Do you agree with the tech stack? Why?"
- 🚩 **Red flag:** Students just accepting everything without question → Push back: "Why did Copilot choose SQLite? Ask it."

### Minutes 12-20: Students iterate on phases
**Watch for:**
- Students creating **vertical slices** (end-to-end features)
- 🚩 **Red flag:** Layer-by-layer phases ("Phase 1: Database setup") → Stop them immediately:
  - "No, we want vertical slices. Each phase = user can do something. Redo Phase 1."
- **Expected question:** "Are these phases too big?" → Answer: "If you can't implement Phase 1 in 2-4 hours, it's too big. Break it down."

### Minutes 20-25: Confidence checking
**Watch for:**
- Students **scoring honestly** (not all 1.0)
- **Expected question:** "Our confidence is 0.65 on feasibility. What do we do?" → Answer: "You refine the plan until it's ≥0.80. That's the discipline."
- **Celebrate:** "Anyone who's ≥0.80 on all dimensions—you're ready to code. That's professional planning."

### Wrap-Up (last 5 min)
**Say to class:**
> "Look at what you just did. You didn't write a line of code, but you've decided:
> - **What** you're building (PRD)
> - **How** you're building it (Architecture)
> - **The sequence** (Phases)
> - **Whether you're confident** (Confidence Check)
>
> A vibe coder would have started writing code 20 minutes ago. You just prevented an entire afternoon of refactoring."

---

## Quick Reference: Time Allocation

| Time | Activity | Key Output |
|------|----------|-----------|
| **0-5 min** | Generate PRD with Copilot | Clear MVP features, data model, tech stack |
| **5-12 min** | Review architecture, challenge tech choices | Justified architecture with alternatives |
| **12-20 min** | Create 4 vertical-slice phases | Concrete phases with files, dependencies, effort |
| **20-25 min** | Confidence check & refine | All scores ≥ 0.80 |
| **25-30 min** | Reflection & share with class | Insights on trade-offs, risks |

---

## Success Criteria (How Do You Know You're Done?)

✅ **PRD is complete:**
- Core features (MVP) clearly separated from future enhancements (v2.0)
- Data model defines entities, fields, constraints
- Tech stack is justified ("why X" and "why not Y")

✅ **Architecture is justified:**
- At least 2-3 alternatives considered and rejected
- Biggest risk identified with mitigation strategy
- Clear criteria for "when to revisit architecture"

✅ **Phases are vertical slices:**
- Phase 1 delivers end-to-end functionality (not just one layer)
- Each phase builds incrementally on the previous one
- All phases are independently testable

✅ **Confidence is honest:**
- All scores ≥ 0.80 (if any <0.80, you've refined the plan)
- Scores aren't all 1.0 (honest assessment, not perfectionism)
- Rationale explains why each score isn't higher

✅ **You're ready to code:**
- Your pair could start implementing Phase 1 right now
- You know exactly what files to create and what code to write
- You have a clear "done" criteria for Phase 1

---

**End of Exercise Worksheet**

> **For Instructors:** This worksheet aligns with Segment 3 of `presenter_notes.md` (minutes 0-30).
>
> **Key Teaching Moments:**
> - Catch layer-by-layer thinking early (minutes 12-20)
> - Encourage critical questioning of tech choices (minutes 5-12)
> - Celebrate honest confidence scores <1.0 (shows critical thinking)
>
> **Reference Materials:**
> - [copilot_student_prompts.md](copilot_student_prompts.md) - Prompt 1 (Complete Planning Workflow)
> - [expense_tracker_plan_example.md](../instructor-resources/expense_tracker_plan_example.md) - Show if students struggle
