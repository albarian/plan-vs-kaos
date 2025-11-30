# Planned Expense Tracker (Plan-Driven Development)

This is the **plan-driven** version of the expense tracker, built by following a detailed plan created **before writing any code**.

## What This Demonstrates

**Plan-Driven Development:**
- ✅ Plan was created first using GitHub Copilot Plan Mode
- ✅ Phase 1 implemented exactly as planned (no deviations)
- ✅ Code matches plan's architecture decisions
- ✅ Clean, organized structure with clear separation of concerns
- ✅ No refactoring needed (plan prevented architectural changes)

## Implementation Details

**Current Status:** Phase 1 Complete ✓

**Phase 1: Create & Retrieve Expense (End-to-End MVP)**
- User can create expenses and see them in a list
- In-memory storage (no database yet)
- Form validation (positive amounts, no future dates)
- Clean, responsive UI

**What Was Planned:**
See [PLAN.md](PLAN.md) for the complete plan that guided this implementation.

## Project Structure

```
planned-expense-tracker/
├── server.js              # Express server with in-memory array
├── package.json           # Dependencies: express, cors, uuid
├── public/
│   ├── index.html        # Form + list view
│   ├── style.css         # Clean, professional styling
│   └── app.js            # Fetch API calls to backend
├── PLAN.md               # The plan that was followed
└── README.md             # This file
```

## How to Run

```bash
# Install dependencies
npm install

# Start server
npm start

# Open browser
http://localhost:3000
```

## Key Code Quality Indicators

**Clean Structure:**
- Server code is clear and focused (POST /expenses, GET /expenses)
- Frontend is modular (separate HTML, CSS, JS files)
- No mixing of concerns

**No Technical Debt:**
- Zero TODO comments
- No unused code or dependencies
- Every line serves a purpose

**Follows Plan Exactly:**
- Uses in-memory array (as planned for Phase 1)
- Has exact validation rules from plan
- Implements only Phase 1 features (no scope creep)

## What Planning Prevented

1. **No Database Migration Hell**
   - Plan specified: "Phase 1 = in-memory, Phase 2 = database"
   - Result: No mid-implementation database changes

2. **No Feature Creep**
   - Plan deferred: authentication, budgets, DELETE operation to v2.0
   - Result: Focused MVP in 2-3 hours (as estimated)

3. **No Architectural Refactoring**
   - Plan chose: Plain HTML/CSS/JS over React
   - Result: Zero framework overhead, instant dev setup

4. **No Integration Surprises**
   - Plan specified: vertical slice (frontend + backend together)
   - Result: Phase 1 was testable immediately

## Compare This To

See [../vibe-coded-expense-tracker/](../vibe-coded-expense-tracker/) for the **vibe-coded** version (same features, chaotic implementation).

**Side-by-side comparison:**
- [../README.md](../README.md) - Full comparison analysis

## Time to Implement

- **Planning:** 25 minutes (using Copilot Plan Mode)
- **Phase 1 Implementation:** 2.5 hours
  - 1 hour: Backend (server.js)
  - 1 hour: Frontend (HTML/CSS/JS)
  - 0.5 hours: Testing and refinement

**Total:** 2 hours 55 minutes

**No refactoring needed** (plan prevented it)

## Next Steps (Phase 2)

According to the plan:
- Add database persistence (Sequelize + SQLite)
- Expenses survive server restart
- Estimated: 1-2 hours

See [PLAN.md](PLAN.md) for full Phase 2 specifications.

---

**Built as part of:** GitHub Copilot Plan Mode Masterclass
**Demonstrates:** Professional plan-driven development workflow
**Plan reference:** [../../masterclass/instructor-resources/expense_tracker_plan_example.md](../../masterclass/instructor-resources/expense_tracker_plan_example.md)
