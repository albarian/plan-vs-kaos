# Post-Masterclass Assignment: Plan Your Own Project

**Due:** [Instructor sets date - recommend 1 week]
**Format:** Submit plan (no code required)
**Tool:** GitHub Copilot Plan Mode
**Points:** 100 (+ 10 bonus for optional implementation)

---

## Assignment Overview

You will plan a software project using the **plan-driven methodology** from the masterclass:
1. Generate PRD (Product Requirements Document)
2. Review architecture (justify tech choices, consider alternatives)
3. Create vertical-slice implementation phases
4. Confidence check (honest assessment of plan quality)
5. Reflection (what did planning protect you from?)

**Important:** You will **NOT implement the project** (yet). This assignment tests your **planning discipline**, not your coding speed.

---

## Project Options

### Option 1: Continue Expense Tracker

Build on the plan from Segment 3's hands-on exercise:

**Task:** Add 2-3 new phases beyond Phase 4 (which completed MVP)

**Example phases you could add:**
- **Phase 5: User Authentication** (multi-user support)
  - Add login/signup pages
  - JWT tokens for session management
  - User-specific expenses

- **Phase 6: Budget Tracking & Alerts**
  - Users set monthly budgets by category
  - Alert when approaching budget limit
  - Dashboard showing budget vs. actual spending

- **Phase 7: Receipt Photo Uploads**
  - Users attach receipt images to expenses
  - Store images (local file system or S3)
  - Display thumbnails in expense list

**Deliverable:** Updated plan with Phases 5-7 (or Phases 5-6, depending on scope)

---

### Option 2: Plan a New Project (Recommended)

Choose one of these projects and plan it from scratch:

#### **A. Task Manager**
Users can:
- Create tasks with title, description, due date, priority
- Mark tasks as complete
- Filter tasks by status (pending/complete) or priority
- Organize tasks into lists/projects

**Scope:** 4-6 phases, ~8-12 hours of coding

---

#### **B. Note-Taking App**
Users can:
- Create notes with title and markdown content
- Organize notes into folders
- Search notes by keyword
- Export notes to markdown files

**Scope:** 4-6 phases, ~8-12 hours of coding

---

#### **C. Recipe Organizer**
Users can:
- Add recipes (name, ingredients, instructions)
- Tag recipes by cuisine (Italian, Mexican, etc.)
- Search recipes by ingredient
- Scale recipe quantities (2x, 0.5x servings)

**Scope:** 4-6 phases, ~8-12 hours of coding

---

#### **D. Reading Tracker**
Users can:
- Log books (title, author, pages, start/finish dates)
- Track reading progress (current page, % complete)
- Rate and review finished books
- View reading stats (books per month, average rating)

**Scope:** 4-6 phases, ~8-12 hours of coding

---

### Option 3: Your Own Idea

**Constraints:**
- Must be completable in **8-12 hours of coding** (realistic MVP)
- Must have **4-6 vertical-slice phases** (not too simple, not too complex)
- **Get instructor approval** on project scope before starting your plan

**How to get approval:**
- Email instructor with: 1-2 sentence project description + list of 4-6 core features
- Wait for approval before spending time on detailed planning

---

## Deliverables

### 1. Product Requirements Document

**Include:**
- **Core Features (MVP):** 4-6 features that must be in v1.0
- **Future Enhancements:** 2-3 features deferred to v2.0+ (and why)
- **Data Model:** What entities exist? Relationships? Constraints?
  - Example: `Task` entity has `id`, `title`, `description`, `due_date`, `status`, `created_at`
- **Technology Stack:** Frontend framework (if any), backend language/framework, database choice
  - For each choice, explain **why** (not just "React" - why React for THIS project?)
- **Success Criteria:** Measurable goals
  - ✅ Good: "User can create task in <3 clicks", "List loads in <100ms with 1,000 tasks"
  - ❌ Bad: "Works well", "Fast enough"

---

### 2. Architecture Review

**Include:**
- **Primary Trade-Offs:** What did you optimize for? Speed? Scalability? Simplicity?
  - Example: "Chose SQLite over PostgreSQL: Optimized for simplicity (zero setup) over scalability (single-user only)"
- **Alternative Architectures Considered:** List 2-3 alternatives and why you rejected them
  - Example:
    - **React + PostgreSQL:** Rejected - overkill for MVP, 3x implementation time
    - **LocalStorage only:** Rejected - data loss risk, no server backup
    - **Firebase:** Rejected - vendor lock-in, pricing concerns
- **Biggest Risk Identified:** What could go wrong?
  - Example: "SQLite won't scale to multi-user in v2.0"
- **Mitigation Strategy:** How will you address the risk?
  - Example: "Use ORM (Sequelize) from Day 1 so database migration is easier"
- **When to Revisit Architecture:** What triggers an architectural change?
  - Example: "If >3 users need access → Migrate to PostgreSQL + add authentication"

---

### 3. Implementation Plan (Vertical Slice Phases)

**Create 4-6 phases** where each phase is a **vertical slice** (end-to-end feature, not a layer).

**For each phase, include:**

**Phase [Number]: [Name]**

- **User-Facing Deliverable:** "User can [do something specific]"
  - ✅ Good: "User can create task and see it in list"
  - ❌ Bad: "Backend is ready"

- **Files to Create/Modify:** Be concrete
  - ✅ Good: `server.js`, `models/Task.js`, `public/index.html`
  - ❌ Bad: "Backend files"

- **Dependencies to Install:** Specific packages
  - ✅ Good: `npm install express sequelize sqlite3`
  - ❌ Bad: "Install packages"

- **Estimated Effort:** In hours (be realistic)
  - Phase 1 should be **2-4 hours max**
  - If >4 hours, break it down further

- **How it builds on previous phase:** What changed from Phase N-1?
  - Example: "Phase 2 adds database persistence to Phase 1's in-memory storage"

**Remember:** Vertical slices, not layers!
- ✅ Good: Phase 1 = Create task + retrieve task (both frontend AND backend)
- ❌ Bad: Phase 1 = Build all backend endpoints (just one layer)

---

### 4. Confidence Assessment

Rate your confidence (0.0 - 1.0 scale) on these dimensions:

| Dimension | Score | Rationale (Why this score? Why not higher?) |
|-----------|-------|---------------------------------------------|
| **Clarity** | _______ | Is the MVP scope crystal clear? Do I fully understand what Phase 1 requires? |
| **Feasibility** | _______ | Can I realistically implement Phase 1 in 2-4 hours? Do I have the skills needed? |
| **Sequencing** | _______ | Does each phase build logically on the previous one? No skipped dependencies? |
| **Completeness** | _______ | Is anything critical missing from the plan? Will this result in a working MVP? |

**Decision Rules:**
- **All scores ≥ 0.80:** Ready for implementation
- **Any score < 0.80:** Refine the plan before submitting (explain what you refined)

**Important:** Not all scores need to be 1.0! Honest assessment (e.g., Clarity = 0.92) shows critical thinking.

**If you refined the plan:**
- Document what was unclear (e.g., "Feasibility was 0.65 because Phase 1 seemed too large")
- Explain what you changed (e.g., "Split Phase 1 into Phases 1a and 1b")
- Show updated confidence scores (e.g., "After refinement, Feasibility = 0.85")

---

### 5. Reflection (250-500 words)

Answer these questions:

**1. What did planning protect you from?**
- Example: "Planning prevented me from choosing MongoDB (nosql) for relational data. I would have realized this halfway through implementation and had to refactor."

**2. Where did Copilot try to suggest features outside your MVP?**
- Example: "Copilot suggested adding user authentication in Phase 1. I deferred it to v2.0 because it would triple the implementation time for MVP."

**3. What was hardest about planning before coding?**
- Example: "Resisting the urge to 'just start coding'. Planning felt slow, but I know it prevents refactoring later."

**4. How would this plan help if you were working with a team?**
- Example: "With this plan, I could split work: I do Phase 1, teammate does Phase 2 in parallel (because Phase 2 builds on Phase 1's foundation)."

**5. What would you do differently if you vibe-coded this project?**
- Example: "I would have started with React, then realized I don't need it for 4 simple forms. Planning helped me choose plain HTML/CSS for speed."

---

## Submission Format

**Filename:** `[your_name]_[project_name]_plan.md`

**Example:** `jane_doe_task_manager_plan.md`

**Structure:**
```markdown
# [Project Name]: Complete Plan

**Student Name:** [Your name]
**Project:** [Option 1/2/3 - briefly describe]
**Date:** [Submission date]

---

## Product Requirements Document

### Core Features (MVP)
1. ...
2. ...

### Future Enhancements (v2.0+)
1. ...
2. ...

### Data Model
[Entities, relationships, constraints]

### Technology Stack
- Frontend: [Choice] - Why: [Justification]
- Backend: [Choice] - Why: [Justification]
- Database: [Choice] - Why: [Justification]

### Success Criteria
1. ...
2. ...

---

## Architecture Review & Justification

### Primary Trade-Offs
- [What you optimized for and why]

### Alternatives Considered
1. **[Alternative 1]:** Rejected because [reason]
2. **[Alternative 2]:** Rejected because [reason]

### Biggest Risk
- [What could go wrong]

### Mitigation Strategy
- [How you'll address the risk]

### When to Revisit
- [Triggers for architectural changes]

---

## Implementation Plan (Vertical Slice Phases)

### Phase 1: [Name]
**User-Facing Deliverable:** [What user can do]
**Files to Create:** [Specific files]
**Dependencies:** [npm packages]
**Estimated Effort:** [X hours]
**Builds On:** N/A (first phase)

### Phase 2: [Name]
[Same structure]

[Continue for all phases...]

---

## Confidence Assessment

| Dimension | Score | Rationale |
|-----------|-------|-----------|
| Clarity | ___ | [Why this score?] |
| Feasibility | ___ | [Why this score?] |
| Sequencing | ___ | [Why this score?] |
| Completeness | ___ | [Why this score?] |

[If you refined the plan, document what and why]

---

## Reflection

[250-500 words answering the 5 questions above]

---

**Copilot Prompt Used:**
[Copy-paste the Copilot Plan Mode prompt you used]
```

**Submit via:** [Instructor specifies: LMS, GitHub repo, email, etc.]

---

## Tips for Success

### ✅ Do These Things

- **Use Prompt 1 from `copilot_student_prompts.md`** as your starting point
- **Challenge Copilot's suggestions:** Ask "why SQLite and not PostgreSQL?"
- **Break Phase 1 down** until it's implementable in 2-4 hours (not 6+ hours)
- **Be honest in confidence scoring:** Scores <1.0 are professional, not failure
- **Reference the expense tracker example** (`expense_tracker_plan_example.md`) as a model

### ❌ Don't Do These Things

- **Don't skip confidence check** and hope for the best (scores <0.80 = refine, not submit)
- **Don't accept Copilot's first suggestion** without questioning it
- **Don't plan layer-by-layer:** "Phase 1 = all backend, Phase 2 = all frontend" is wrong
- **Don't add features to Phase 1 that aren't in MVP** (save them for later phases)
- **Don't plan more than you can code in 8-12 hours total** (this is an MVP, not a product)

---

## Extension Opportunity (Optional, +10 bonus points)

**Implement Phase 1** of your plan and submit:

1. **Working code** that matches your plan
2. **Git commit** showing Phase 1 completion (commit message: "Implement Phase 1: [description]")
3. **100-word reflection:** "Did my plan match reality? What changed during implementation?"

**Bonus Criteria:**
- **Code matches plan exactly:** +5 points
  - Files created match plan
  - Dependencies installed match plan
  - Features implemented match plan's deliverables

- **Plan required no changes during implementation:** +5 points
  - If plan changed, document why and update the plan (+3 points instead)
  - Example: "Confidence on Feasibility was 0.88, and I was right - Phase 1 took exactly 2.5 hours as estimated"

---

## Common Mistakes to Avoid

### Mistake 1: "I'll just code it"
**Symptom:** Skipping the planning, going straight to implementation
**Why it's wrong:** This defeats the purpose of the assignment - we're testing planning discipline
**Fix:** Force yourself to plan. Resist the urge to code. The plan IS the deliverable.

### Mistake 2: Vague phases
**Symptom:** "Phase 1: Set up project structure"
**Why it's wrong:** That's not a user-facing feature (it's a layer, not a slice)
**Fix:** "Phase 1: User can create task and see it in list" (end-to-end feature)

### Mistake 3: No justification
**Symptom:** "Tech stack: React, Node.js, PostgreSQL" (just lists, no explanation)
**Why it's wrong:** Professionals justify choices, they don't just list tools
**Fix:** "React: Need component reuse for 10+ UI screens. Node.js: JavaScript end-to-end. PostgreSQL: Relational data + future multi-user support."

### Mistake 4: All confidence scores = 1.0
**Symptom:** Clarity: 1.0, Feasibility: 1.0, Sequencing: 1.0, Completeness: 1.0
**Why it's wrong:** Unrealistic; shows lack of critical thinking
**Fix:** Be honest. "Clarity: 0.92 (MVP clear, but DELETE operation not specified - acceptable for v1.0)"

### Mistake 5: Shallow reflection
**Symptom:** "Planning is good because it helps you think before coding."
**Why it's wrong:** Generic, no specific examples, no depth
**Fix:** "Planning prevented me from choosing MongoDB for relational data. I would have realized this in Phase 2 and had to refactor. Planning saved 2 hours of refactoring."

---

## FAQ

**Q: Can I use a different tool instead of Copilot Plan Mode?**
A: No. The assignment requires Copilot Plan Mode because we're learning this specific tool. However, you can supplement with other planning methods (sketches, diagrams, etc.).

**Q: What if my confidence score is <0.80 on one dimension?**
A: Refine your plan until all scores ≥0.80. Document what you refined and why. This shows professional discipline.

**Q: Can I plan more than 6 phases?**
A: Yes, but keep total estimated implementation time to 8-12 hours. More phases = smaller phases. Don't over-plan.

**Q: What if Copilot suggests a tech stack I don't know?**
A: Good! Part of planning is researching tools. But if you're not confident (Feasibility <0.80), choose a stack you know or plan extra time to learn.

**Q: Can I change my plan after submission?**
A: For this assignment, no (it's graded as-is). In real projects, yes - plans evolve. That's professional.

**Q: Does my reflection need to be exactly 250-500 words?**
A: Aim for that range. 200-600 words is acceptable if you're providing deep insights. Don't pad it with fluff to hit word count.

---

**End of Assignment**

**Remember:** This assignment isn't about proving you can code (you already can). It's about proving you can **plan before coding** - a skill that separates prototype hackers from production engineers.

Good luck!
