# Expense Tracker: Complete Planning Example

> **For Instructors:** This is your backup plan for Segment 3's hands-on exercise.
>
> **Use this to:**
> - Demonstrate "what good looks like" if students struggle
> - Reference when explaining vertical slicing vs. layer-by-layer
> - Show as completed example during Segment 4 implementation demo
>
> **Generated using:** GitHub Copilot Plan Mode (Prompt 1: Complete Planning Workflow)

---

## Product Requirements Document

### Core Features (MVP — Must Have in v1.0)

1. **Create Expense**
   - User enters: amount (required), category (dropdown), date (default: today), description (optional)
   - Form validation: amount must be positive decimal, date cannot be future
   - Submit button saves expense and clears form

2. **List Expenses**
   - Display all expenses in reverse chronological order (newest first)
   - Show: date, category icon/badge, amount, description
   - Update automatically when new expense is added

3. **Categorize Expenses**
   - Pre-defined categories: Food, Transport, Entertainment, Other
   - Category displayed as colored badge for visual scanning
   - Cannot add custom categories in MVP (defer to v2.0)

4. **Filter Expenses**
   - Filter by category (dropdown: "All", "Food", "Transport", etc.)
   - Filter by date range (start date, end date)
   - Filters work independently and in combination
   - Clear filters button resets to "show all"

### Future Enhancements (Defer to v2.0+)

**Explicitly Out of Scope for MVP:**
- Multi-user support with authentication (requires user accounts, login system)
- Budget tracking and alerts (requires budget entity, notification system)
- Receipt photo uploads (requires file storage, image handling)
- Advanced analytics (spending by category over time, trends)
- Recurring expenses (requires scheduling system)
- Mobile app (MVP is web-only)

**Rationale:** These features require architectural changes (auth, file storage, scheduled jobs) that would triple implementation time. MVP proves core value: "track expenses quickly."

### Data Model

**Entity: Expense**

| Field | Type | Constraints | Example |
|-------|------|-------------|---------|
| `id` | UUID | Primary key, auto-generated | `"3f2a...b7c9"` |
| `amount` | Decimal | Required, > 0, 2 decimal places | `45.99` |
| `category` | Enum | Required, one of: Food, Transport, Entertainment, Other | `"Food"` |
| `date` | Date | Required, cannot be future, default: today | `"2025-11-30"` |
| `description` | String | Optional, max 200 characters | `"Lunch at café"` |
| `created_at` | Timestamp | Auto-generated, immutable | `"2025-11-30T14:23:15Z"` |

**Relationships:**
- None (single-user MVP, no user entity)

**Constraints:**
- Amount precision: Always 2 decimal places (currency)
- Date validation: `date <= today`
- Category validation: Must match enum (prevent invalid categories)

**Why This Model?**
- Simple: One entity, no joins, fast queries
- Complete: Captures all MVP features
- Extensible: Can add `user_id` foreign key in v2.0 without breaking existing data

### Technology Stack

**Frontend: Plain HTML/CSS/JavaScript (no framework)**

**Rationale:**
- **Why:** Zero build step, immediate feedback, runs anywhere with a browser
- **Why not React?** Overkill for MVP; 4 simple forms don't need component library
- **Why not Vue/Svelte?** Same reason; adds complexity without value
- **Trade-off:** Will need refactor for v2.0 if adding complex interactivity (charts, real-time updates)
- **Acceptable because:** MVP is intentionally simple; refactor to React is ~2 days if needed

**Backend: Node.js + Express**

**Rationale:**
- **Why:** JavaScript end-to-end (same language as frontend), simple REST API, fast prototyping
- **Why not Python (Flask/Django)?** Different language; Django is heavyweight for 4 endpoints
- **Why not Go/Rust?** Overkill; no performance requirement in MVP
- **Trade-off:** Node.js single-threaded; performance caps at ~10K requests/sec
- **Acceptable because:** Single-user MVP; no scaling requirement

**Database: SQLite (file-based)**

**Rationale:**
- **Why:** Zero setup, portable (single `.db` file), sufficient for single-user
- **Why not PostgreSQL?** Over-engineering for MVP; requires server setup, connection pooling
- **Why not MongoDB?** Overkill; relational data fits SQL better; no need for schema flexibility
- **Trade-off:** SQLite has limited concurrency (write locks), no multi-user support
- **Acceptable because:** Explicitly single-user MVP; will migrate to PostgreSQL in v2.0

**ORM: Sequelize**

**Rationale:**
- **Why:** Abstracts database layer; makes PostgreSQL migration easier in v2.0
- **Why not raw SQL?** Harder to migrate; SQL injection risk; schema management manual
- **Why not Prisma?** Newer, less mature; Sequelize has more StackOverflow answers
- **Trade-off:** Slight performance overhead vs. raw SQL (~10-15%)
- **Acceptable because:** Not a bottleneck for <10K expense records

### Success Criteria (How Do We Know This Is "Done"?)

1. **User Experience:**
   - Creating an expense takes < 3 clicks
   - List loads in < 100ms with 1,000 expenses
   - Filters respond instantly (< 50ms perceived lag)

2. **Technical:**
   - All CRUD operations work without errors
   - Form validation prevents bad data (no negative amounts, no future dates)
   - Database persists data across server restarts

3. **Deployment:**
   - Application runs on localhost with `npm start` in < 5 minutes (no complex setup)
   - No external dependencies (Redis, message queues, etc.)

4. **Code Quality:**
   - No TODO comments in production code
   - No unused dependencies in `package.json`
   - Each endpoint has a single, clear responsibility

---

## Architecture Review & Justification

### Primary Trade-Offs

**1. Simplicity over Scalability**
- **Decision:** SQLite (file-based) instead of PostgreSQL (client-server)
- **Why:** Enables 5-minute setup; no database server to configure
- **Consequence:** Locked to single-user; will require migration for v2.0
- **Acceptable because:** MVP explicitly single-user; v2.0 is future enhancement

**2. Speed over Polish**
- **Decision:** Plain HTML/CSS instead of React with design system
- **Why:** No build step, no framework learning curve, deploy = copy files
- **Consequence:** UI won't be as polished; no animations, no component reuse
- **Acceptable because:** MVP focuses on functionality ("does it work?"), not aesthetics

**3. Portability over Performance**
- **Decision:** File-based SQLite instead of in-memory database
- **Why:** Data persists across restarts; can copy `.db` file to backup
- **Consequence:** ~20% slower than in-memory; write locks on concurrent access
- **Acceptable because:** Single-user = no concurrency; 1,000 expense records perform fine

### Alternatives Considered & Rejected

**Alternative 1: Full Stack (React + PostgreSQL + Docker Compose)**

**Why Considered:**
- Industry-standard production stack
- Scales to multi-user immediately
- Resume-worthy technologies

**Why Rejected:**
- **Complexity:** 3x implementation time for MVP
- **Setup friction:** Docker Compose, PostgreSQL server, build step = 30-minute setup
- **Over-engineering:** Building for hypothetical scale, not current requirements

**Decision:** If v2.0 needs multi-user, refactor then. Don't pre-optimize.

---

**Alternative 2: No Database (LocalStorage only)**

**Why Considered:**
- Simplest possible solution
- No backend needed; pure frontend app

**Why Rejected:**
- **Data loss risk:** Clearing browser cache = lose all expenses
- **No export:** Can't backup expenses to server
- **No multi-device:** Expenses locked to one browser on one computer

**Decision:** Database is non-negotiable; persistence is core value.

---

**Alternative 3: Backend-as-Service (Firebase/Supabase)**

**Why Considered:**
- No backend code to write; use Firebase SDK
- Built-in auth, database, file storage

**Why Rejected:**
- **Vendor lock-in:** Hard to migrate off Firebase later
- **Learning curve:** Firebase SDK + quirks (Firestore query limits, pricing)
- **Overkill:** Paying for auth, file storage, real-time when MVP needs none

**Decision:** Self-hosted Node.js gives more control; avoid vendor lock-in for learning project.

---

### Biggest Risk: Database Migration for v2.0

**Risk Description:**
When we add multi-user support in v2.0, we'll need to migrate from SQLite (file-based) to PostgreSQL (client-server). This could be painful if not planned.

**Mitigation Strategy:**
1. **Use ORM from Day 1:** Sequelize abstracts database layer; changing DB = change connection string
2. **Write migration scripts:** When schema changes (add tables, columns), write Sequelize migration
3. **Don't use SQLite-specific features:** Avoid `ATTACH DATABASE`, temp tables, or SQLite pragmas
4. **Test migration early:** In Phase 2, test switching from SQLite to PostgreSQL with dummy data

**Contingency Plan:**
If migration is too complex, acceptable to:
- Keep SQLite for single-user mode
- Add PostgreSQL for multi-user mode
- Let users choose on setup ("How many users? 1 = SQLite, 2+ = PostgreSQL")

**When to Revisit Architecture:**

| Trigger | Action |
|---------|--------|
| **> 3 users needed** | Migrate to PostgreSQL + add authentication |
| **> 10,000 expense records** | Add pagination, database indexing, query optimization |
| **Mobile access needed** | Build React Native app OR make responsive CSS |
| **Budget alerts needed** | Add background job scheduler (node-cron or Bull) |
| **Receipt uploads needed** | Add file storage (AWS S3 or local file system) |

**Until then:** Keep it simple. Don't add infrastructure we don't need.

---

## Implementation Plan (Vertical Slice Phases)

### Phase 1: Create & Retrieve Expense (End-to-End MVP)
**Duration:** 2-3 hours
**User-Facing Deliverable:** User opens `index.html`, fills expense form, submits, sees expense appear in list below form.

#### Files to Create
```
expense-tracker/
├── server.js                 # Express server with in-memory array (no database yet)
├── package.json              # Dependencies: express, cors
└── public/
    ├── index.html            # Form (amount, category, date, description) + list view
    ├── style.css             # Basic styling (no framework, clean and readable)
    └── app.js                # Fetch API calls to POST /expenses and GET /expenses
```

#### Dependencies to Install
```bash
npm init -y
npm install express cors
```

#### API Endpoints (In-Memory Only)
- **POST /expenses**
  - Body: `{ amount, category, date, description }`
  - Response: `{ id, amount, category, date, description, created_at }`
  - Stores in JavaScript array (lost on server restart)

- **GET /expenses**
  - Response: `[ { id, amount, category, date, description, created_at }, ... ]`
  - Returns all expenses, sorted by `created_at` descending (newest first)

#### Acceptance Criteria
- [ ] Form validates: amount must be positive number, date cannot be future
- [ ] Submit button POSTs to `/expenses` and clears form
- [ ] List auto-updates with new expense (no page refresh)
- [ ] List displays: date, category badge (colored), amount, description
- [ ] API returns proper JSON (`Content-Type: application/json`)
- [ ] CORS enabled (frontend can call API)

#### What This Phase Proves
- **End-to-end functionality:** User can interact with form, see result immediately
- **Vertical slice:** Both frontend AND backend working together (not "build all backend, then frontend")
- **Foundation for Phase 2:** Adding database = swap array for Sequelize model (minimal code change)

#### Estimated Effort: 2.5 hours
- 1 hour: Express server + in-memory array
- 1 hour: HTML form + list view
- 0.5 hours: Connect frontend to backend, test

---

### Phase 2: Add Database Persistence
**Duration:** 1-2 hours
**User-Facing Deliverable:** Expenses survive server restart (no data loss).

#### Files to Modify
- **server.js**: Replace in-memory array with Sequelize ORM + SQLite database
- **package.json**: Add `sequelize` and `sqlite3` dependencies

#### New Files to Create
```
expense-tracker/
├── models/
│   └── Expense.js            # Sequelize model defining expense schema
├── config/
│   └── database.js           # Sequelize connection to SQLite
└── database.sqlite           # Auto-created by Sequelize (git-ignore this)
```

#### Dependencies to Install
```bash
npm install sequelize sqlite3
```

#### Database Schema (Sequelize Model)
```javascript
// models/Expense.js
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Expense', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0.01 } },
    category: { type: DataTypes.ENUM('Food', 'Transport', 'Entertainment', 'Other'), allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW },
    description: { type: DataTypes.STRING(200), allowNull: true }
  }, {
    timestamps: true,          // Auto-adds created_at, updated_at
    createdAt: 'created_at',   // Map to snake_case
    updatedAt: false           // We don't track updates in MVP
  });
};
```

#### API Changes
- **POST /expenses**: Now calls `Expense.create(...)` instead of `array.push(...)`
- **GET /expenses**: Now calls `Expense.findAll({ order: [['created_at', 'DESC']] })`

#### Acceptance Criteria
- [ ] Server restart preserves all expenses
- [ ] Database file (`database.sqlite`) auto-created on first run
- [ ] All CRUD operations still work (no regressions from Phase 1)
- [ ] Sequelize migrations run automatically (schema versioning)
- [ ] Database enforces constraints (amount > 0, valid category, date not future)

#### What This Phase Proves
- **Persistence:** Data survives crashes, restarts
- **ORM abstraction:** Database layer separated from API layer (easier to swap DBs later)
- **Schema enforcement:** Database validates data; API layer trusts it

#### Estimated Effort: 1.5 hours
- 0.5 hours: Sequelize setup + Expense model
- 0.5 hours: Replace array with Sequelize calls
- 0.5 hours: Test persistence, handle edge cases

---

### Phase 3: Add Categories & Filtering
**Duration:** 2 hours
**User-Facing Deliverable:** User can filter expenses by category OR date range; filters work together.

#### Files to Modify
- **public/index.html**: Add filter controls above expense list
  - Category dropdown (All, Food, Transport, Entertainment, Other)
  - Date range pickers (start date, end date)
  - "Clear Filters" button

- **public/app.js**: Add filter logic
  - When dropdown/date changes → call `GET /expenses?category=X&start_date=Y&end_date=Z`
  - Update list view with filtered results

- **server.js**: Add query parameter handling to `GET /expenses`
  - Parse `?category=Food` → Sequelize `where: { category: 'Food' }`
  - Parse `?start_date=X&end_date=Y` → Sequelize `where: { date: { [Op.between]: [X, Y] } }`

#### API Changes
**GET /expenses?category=Food**
- Returns only expenses where `category = 'Food'`

**GET /expenses?start_date=2025-01-01&end_date=2025-01-31**
- Returns only expenses where `date BETWEEN '2025-01-01' AND '2025-01-31'`

**GET /expenses?category=Transport&start_date=2025-11-01&end_date=2025-11-30**
- Combines filters (AND logic)

#### Acceptance Criteria
- [ ] Category dropdown filters list (only selected category shown)
- [ ] Date range filters list (only expenses in range shown)
- [ ] Combining category + date range works (both filters applied)
- [ ] "Clear Filters" button resets to show all expenses
- [ ] Filters persist during session (if user creates expense, filters stay active)
- [ ] Empty result shows helpful message ("No expenses found for Transport in Nov 2025")

#### What This Phase Proves
- **Feature completeness:** All MVP features now implemented
- **Query flexibility:** Backend can handle dynamic filters (extensible to more filters later)
- **UX polish:** Users can narrow down expenses by category/time

#### Estimated Effort: 2 hours
- 1 hour: Frontend filter controls + API call logic
- 0.5 hours: Backend query parameter handling
- 0.5 hours: Edge case handling (no results, invalid dates)

---

### Phase 4: Export & Polish
**Duration:** 1-2 hours
**User-Facing Deliverable:** User can export expenses to CSV; UI is responsive (works on mobile); loading states prevent confusion.

#### Files to Modify
- **public/index.html**:
  - Add "Export to CSV" button
  - Add responsive meta tag (`<meta name="viewport" content="width=device-width, initial-scale=1">`)
  - Improve layout for mobile (stack form inputs vertically)

- **public/style.css**:
  - Add media queries for responsive design (`@media (max-width: 600px)`)
  - Add loading spinner CSS
  - Improve category badges (color-coded: Food=green, Transport=blue, etc.)

- **public/app.js**:
  - Add loading spinner during API calls
  - Add error handling with user-friendly messages
  - Add CSV export function (fetch `/expenses/export`)

- **server.js**:
  - Add `GET /expenses/export` endpoint (returns CSV file)

#### New Features
**GET /expenses/export**
- Returns CSV file with headers: `Date,Category,Amount,Description`
- Respects current filters (if user filtered by category, export only that category)
- Sets `Content-Disposition: attachment; filename=expenses.csv`

#### Acceptance Criteria
- [ ] Export button downloads CSV file with all (filtered) expenses
- [ ] CSV opens correctly in Excel/Google Sheets
- [ ] UI works on mobile (320px width minimum)
- [ ] Loading spinner shows during API calls (user knows app is working)
- [ ] Error messages are helpful ("Failed to load expenses. Check your connection.")
- [ ] No console errors in browser DevTools

#### What This Phase Proves
- **Production-ready:** App is polished enough to show stakeholders
- **User empathy:** Handles errors gracefully, works on all devices
- **Exportability:** Users can backup/analyze data outside the app

#### Estimated Effort: 1.5 hours
- 0.5 hours: CSV export endpoint
- 0.5 hours: Responsive CSS + mobile testing
- 0.5 hours: Loading states + error handling

---

## Confidence Assessment

| Dimension | Score | Rationale |
|-----------|-------|-----------|
| **Clarity** | 0.92 | MVP scope is crystal clear; data model has no ambiguities; tech stack justified with specific reasons. Minor: DELETE operation not specified (acceptable—can add if needed). |
| **Feasibility** | 0.88 | Phase 1 (2-3 hours) is realistic for intermediate developer; each phase builds incrementally. Slightly lower because SQLite migration risk in v2.0 (mitigated by ORM). |
| **Sequencing** | 0.95 | True vertical slices; each phase delivers end-to-end functionality. Phase 1 = user can create + see expense (not "build backend, then frontend"). Perfect incremental delivery. |
| **Completeness** | 0.85 | All MVP features covered; architecture risks identified. Score not 1.0 because DELETE operation is deferred (not in MVP, okay for v1.0). Could add if needed. |

**Overall Confidence:** **0.90** (Ready for Implementation)

**Why These Scores?**
- **Clarity 0.92 (not 1.0):** DELETE operation not explicitly planned. Acceptable because MVP is "create + view" focused; deletion is nice-to-have. If stakeholder asks, we add Phase 2.5.
- **Feasibility 0.88 (not 1.0):** SQLite → PostgreSQL migration in v2.0 is a risk. Mitigation (use ORM) is solid, but still carries ~10% risk of unexpected migration issues.
- **Sequencing 0.95 (not 1.0):** Phases are excellent vertical slices, but Phase 4 (export + polish) could be split into Phase 4a (export) and 4b (polish) for even clearer deliverables.
- **Completeness 0.85 (not 1.0):** Missing DELETE; missing UPDATE (edit expense). Both are deferred intentionally (MVP = create + read), but affects completeness score.

**Refinement Notes:**
If confidence on Completeness <0.80, we'd refine by:
1. Adding Phase 2.5: "Delete Expense" (0.5 hours)
2. Adding Phase 5: "Edit Expense" (1 hour)
3. Updating confidence to 0.95+ across all dimensions

**For this masterclass exercise: 0.85 is acceptable.** Demonstrates honest assessment, not inflated scores.

---

## Ready for Implementation?

**YES** — All confidence scores ≥ 0.80

**Why We're Ready:**
1. **Scope is locked:** MVP features defined; v2.0 features explicitly deferred (no scope creep)
2. **Architecture is justified:** Every tech choice has a "why" and "why not alternative"
3. **Phases are implementable:** Each phase is 1-3 hours; deliverables are testable
4. **Risks are mitigated:** SQLite migration risk addressed with ORM strategy

**Next Steps:**
1. Create project directory: `mkdir expense-tracker && cd expense-tracker`
2. Initialize npm: `npm init -y`
3. Implement Phase 1 according to plan above
4. Test against acceptance criteria (form validation, list updates, API responds)
5. Only proceed to Phase 2 when Phase 1 is **complete and working**

**Do NOT:**
- Skip Phase 1 and jump to "building the full database"
- Add features not in the plan (authentication, budgets, etc.)
- Refactor Phase 1 before completing Phase 2 (resist perfectionism)
- Change tech stack mid-implementation without updating this plan

**If Plan Diverges from Reality:**
- Document why (what assumption was wrong?)
- Update plan with new approach
- Assess new confidence scores
- Decide: continue or re-plan?

---

## Pedagogical Notes (For Instructors)

### What This Plan Demonstrates

**1. Vertical Slicing in Action**
- **Phase 1:** End-to-end create + retrieve (NOT "build all backend endpoints first")
- **Phase 2:** Adds one concern (persistence) without changing user-facing features
- **Phase 3:** Adds one feature (filtering) building on existing foundation
- **Phase 4:** Adds polish (export, responsive) after core functionality works

**Anti-Pattern (Layer-by-Layer):**
- ~~Phase 1: Set up database~~
- ~~Phase 2: Build all API endpoints~~
- ~~Phase 3: Build frontend~~
- ~~Phase 4: Connect frontend to backend~~

**Why Vertical Slicing Wins:**
- Each phase is **testable** (user can interact, see value)
- Each phase is **demonstrable** (stakeholder can review)
- Each phase **reduces risk** (catch problems early, not at integration)

---

**2. Intentional Trade-Offs**
This plan explicitly documents:
- **SQLite vs PostgreSQL:** Chose simplicity over scalability (justified)
- **Plain JS vs React:** Chose speed over polish (justified)
- **In-memory (Phase 1) vs Database (Phase 2):** Incremental complexity (justified)

**What Students Learn:**
- Professionals **choose** trade-offs consciously (not accidentally)
- Every decision has a "why" and "acceptable because"
- Future risk (SQLite migration) is **acknowledged and mitigated** (use ORM)

**Anti-Pattern:**
- "Let's use MongoDB because it's popular" (no justification)
- "We might need to scale to 1M users" (speculative, not current requirement)

---

**3. Deferred Complexity**
MVP intentionally excludes:
- Authentication (no user accounts)
- DELETE operation (not in scope)
- Budget tracking (v2.0)
- Receipt uploads (v2.0)

**What Students Learn:**
- Saying **"no" to features** is professional discipline
- Defer features to v2.0 = **focus**, not laziness
- MVP proves value; v2.0 adds scale

**Common Student Mistake:**
- "Can we add user authentication in Phase 1?" → Answer: "No. That's Phase 5 (v2.0). We're building Phase 1."

---

**4. Confidence Scoring Shows Honesty**
- **Not all scores are 1.0** (Completeness = 0.85 because DELETE is missing)
- **Refinement notes explain** what would raise score to 0.95+
- **Decision: 0.85 is acceptable** (demonstrates honest assessment)

**What Students Learn:**
- Confidence scoring is **not a test to pass** (perfectionism trap)
- Scores <0.80 = refine; scores ≥0.80 = proceed
- Honest assessment prevents surprises during implementation

**Anti-Pattern:**
- "All scores are 1.0!" → Unrealistic; shows lack of critical thinking

---

### Common Student Mistakes to Watch For

**During Exercise (Segment 3):**

1. **"Let's build the database first, then the frontend"**
   - **Correct:** "No. Phase 1 = end-to-end create + retrieve. Both frontend AND backend."

2. **"Copilot suggested using MongoDB. Should we?"**
   - **Correct:** "Why MongoDB? What problem does it solve that SQLite doesn't? Is it worth the complexity?"

3. **"Our confidence on Feasibility is 0.65 but we want to start coding"**
   - **Correct:** "Stop. Refine the plan until confidence ≥0.80. What's unclear about feasibility?"

4. **"Can we add user authentication to the plan?"**
   - **Correct:** "Is it in your MVP? If no, it's v2.0. Don't scope-creep."

5. **"Phase 1 is 'Set up the project structure'"**
   - **Correct:** "That's not a user-facing feature. Redo Phase 1 as: 'User can create expense and see it in list.'"

---

### Time-Saving Tips for Instructors

**If students struggle during Segment 3:**
- **Option 1:** Show first 10 lines of this plan (PRD section) and say "Yours should look like this"
- **Option 2:** Pair struggling students with students who are progressing well
- **Option 3:** Give them this plan as a reference: "Don't copy-paste, but use it as a template"

**If Copilot generates a bad plan:**
- Common issue: Copilot suggests layer-by-layer ("Phase 1: Database setup")
- **Fix:** Tell students to say to Copilot: "Redo Phase 1 as a vertical slice. I need an end-to-end feature, not a layer."

**If running out of time:**
- Students only need to complete **PRD + Architecture + Phase 1 + Confidence Check** to demonstrate learning
- Phases 2-4 are nice-to-have (show plan completeness, not critical for exercise)

---

### How to Use This During Segment 4 (Implementation Demo)

**Show this plan on screen**, then:
1. Open VS Code
2. Say: "I'm going to implement Phase 1 exactly as planned. Watch how the plan guides the code."
3. Implement Phase 1 in 10-15 minutes (live coding, or pre-recorded)
4. Point out moments where **you reference the plan**:
   - "Phase 1 says I need `POST /expenses`, so I'm writing that endpoint now"
   - "Acceptance criteria says 'form validation required', so I'm adding `amount > 0` check"
5. Show Copilot **generating code from the plan**:
   - Paste acceptance criteria into Copilot → generates validation logic
   - Paste file structure into Copilot → generates boilerplate

**Key Teaching Moment:**
"See? I'm not thinking about what to code next. The plan tells me. That's why planning isn't overhead—it's a **forcing function for clarity**."

---

**End of Expense Tracker Planning Example**
