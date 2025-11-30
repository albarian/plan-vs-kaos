# Expense Tracker Implementation Plan

> This is the plan that guided the implementation of this expense tracker.
> Created using GitHub Copilot Plan Mode **before writing any code**.

---

## Phase 1: Create & Retrieve Expense (End-to-End MVP)

**Duration:** 2-3 hours
**Status:** ✅ COMPLETE

**User-Facing Deliverable:** User opens `index.html`, fills expense form, submits, sees expense appear in list below form.

### Files Created
```
expense-tracker/
├── server.js                 # Express server with in-memory array (no database yet)
├── package.json              # Dependencies: express, cors, uuid
└── public/
    ├── index.html            # Form (amount, category, date, description) + list view
    ├── style.css             # Basic styling (no framework, clean and readable)
    └── app.js                # Fetch API calls to POST /expenses and GET /expenses
```

### Dependencies Installed
```bash
npm install express cors uuid
```

### API Endpoints (In-Memory Only)
- **POST /expenses**
  - Body: `{ amount, category, date, description }`
  - Response: `{ id, amount, category, date, description, created_at }`
  - Stores in JavaScript array (lost on server restart)

- **GET /expenses**
  - Response: `[ { id, amount, category, date, description, created_at }, ... ]`
  - Returns all expenses, sorted by `created_at` descending (newest first)

### Acceptance Criteria
- [x] Form validates: amount must be positive number, date cannot be future
- [x] Submit button POSTs to `/expenses` and clears form
- [x] List auto-updates with new expense (no page refresh)
- [x] List displays: date, category badge (colored), amount, description
- [x] API returns proper JSON (`Content-Type: application/json`)
- [x] CORS enabled (frontend can call API)

### What This Phase Proved
- **End-to-end functionality:** User can interact with form, see result immediately
- **Vertical slice:** Both frontend AND backend working together (not "build all backend, then frontend")
- **Foundation for Phase 2:** Adding database = swap array for Sequelize model (minimal code change)

### Estimated Effort: 2.5 hours
- 1 hour: Express server + in-memory array
- 1 hour: HTML form + list view
- 0.5 hours: Connect frontend to backend, test

---

## Phase 2: Add Database Persistence

**Duration:** 1-2 hours
**Status:** 🔜 PLANNED (not yet implemented)

**User-Facing Deliverable:** Expenses survive server restart (no data loss).

### Files to Modify
- **server.js**: Replace in-memory array with Sequelize ORM + SQLite database
- **package.json**: Add `sequelize` and `sqlite3` dependencies

### New Files to Create
```
expense-tracker/
├── models/
│   └── Expense.js            # Sequelize model defining expense schema
├── config/
│   └── database.js           # Sequelize connection to SQLite
└── database.sqlite           # Auto-created by Sequelize (git-ignore this)
```

### Dependencies to Install
```bash
npm install sequelize sqlite3
```

### API Changes
- **POST /expenses**: Now calls `Expense.create(...)` instead of `array.push(...)`
- **GET /expenses**: Now calls `Expense.findAll({ order: [['created_at', 'DESC']] })`

### Acceptance Criteria
- [ ] Server restart preserves all expenses
- [ ] Database file (`database.sqlite`) auto-created on first run
- [ ] All CRUD operations still work (no regressions from Phase 1)
- [ ] Sequelize migrations run automatically (schema versioning)
- [ ] Database enforces constraints (amount > 0, valid category, date not future)

---

## Phase 3: Add Categories & Filtering

**Duration:** 2 hours
**Status:** 🔜 PLANNED

**User-Facing Deliverable:** User can filter expenses by category OR date range; filters work together.

### Files to Modify
- **public/index.html**: Add filter controls above expense list
- **public/app.js**: Add filter logic
- **server.js**: Add query parameter handling to `GET /expenses`

### API Changes
- `GET /expenses?category=Food` - Returns only Food expenses
- `GET /expenses?start_date=X&end_date=Y` - Returns expenses in date range
- `GET /expenses?category=Transport&start_date=X` - Combines filters

---

## Phase 4: Export & Polish

**Duration:** 1-2 hours
**Status:** 🔜 PLANNED

**User-Facing Deliverable:** User can export expenses to CSV; UI is responsive (works on mobile).

### New Features
- **GET /expenses/export** - Returns CSV file
- Responsive CSS for mobile devices
- Loading states during API calls
- Error handling with user-friendly messages

---

## Architecture Decisions (Made Before Coding)

### Tech Stack Justification

**Frontend: Plain HTML/CSS/JavaScript**
- **Why:** Zero build step, immediate feedback, runs anywhere
- **Why not React:** Overkill for MVP; 4 simple forms don't need component library
- **Trade-off:** Will need refactor for v2.0 if adding complex interactivity

**Backend: Node.js + Express**
- **Why:** JavaScript end-to-end, simple REST API, fast prototyping
- **Why not Python:** Different language; Django too heavyweight for 4 endpoints
- **Trade-off:** Single-threaded; performance caps at ~10K requests/sec (acceptable for single-user)

**Database: SQLite (Phase 2)**
- **Why:** Zero setup, portable, sufficient for single-user
- **Why not PostgreSQL:** Over-engineering for MVP; requires server setup
- **Trade-off:** Limited concurrency; will migrate to PostgreSQL in v2.0 for multi-user

### Primary Trade-Offs

1. **Simplicity over Scalability**
   - Decision: SQLite instead of PostgreSQL
   - Result: 5-minute setup, but locked to single-user

2. **Speed over Polish**
   - Decision: Plain HTML/CSS instead of React
   - Result: No build step, but basic UI

3. **Portability over Performance**
   - Decision: File-based SQLite instead of in-memory
   - Result: Data persists, but ~20% slower (acceptable)

---

## Confidence Assessment

| Dimension | Score | Rationale |
|-----------|-------|-----------|
| **Clarity** | 0.92 | MVP scope crystal clear; minor: DELETE not specified |
| **Feasibility** | 0.88 | Phase 1 realistic for intermediate dev; slight risk: SQLite migration |
| **Sequencing** | 0.95 | True vertical slices; each phase end-to-end |
| **Completeness** | 0.85 | All MVP features covered; DELETE deferred (acceptable) |

**Overall Confidence:** **0.90** (Ready for Implementation)

---

## Ready for Implementation? YES ✓

**Why We're Ready:**
- Scope is locked (MVP vs. v2.0 clearly separated)
- Architecture is justified (every choice has "why" and "why not")
- Phases are implementable (each 1-3 hours, testable)
- Risks are mitigated (SQLite migration addressed with ORM)

**Next Steps:**
1. ✅ Implement Phase 1 (COMPLETE)
2. 🔜 Implement Phase 2 (Add database)
3. 🔜 Implement Phase 3 (Add filtering)
4. 🔜 Implement Phase 4 (Export + polish)

---

**Plan created:** Before any code was written
**Plan followed:** Exactly (no deviations in Phase 1)
**Result:** Clean, working implementation with zero refactoring needed

See [../../masterclass/instructor-resources/expense_tracker_plan_example.md](../../masterclass/instructor-resources/expense_tracker_plan_example.md) for the complete detailed plan.
