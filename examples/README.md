# Vibe Coding vs. Plan-Driven: Side-by-Side Comparison

This directory contains two implementations of the **same expense tracker** app:

1. **[planned-expense-tracker/](planned-expense-tracker/)** - Built with a plan (plan-driven development)
2. **[vibe-coded-expense-tracker/](vibe-coded-expense-tracker/)** - Built without a plan (vibe coding)

Both implement the same features. Only the **process** differs.

---

## The Experiment

### Planned Version
1. Created a plan using GitHub Copilot Plan Mode (25 minutes)
2. Implemented Phase 1 exactly as planned (2.5 hours)
3. **Result:** Clean, working code. Zero refactoring needed.

### Vibe-Coded Version
1. Started coding immediately (no plan)
2. Added features as users requested them (8 hours)
3. **Result:** Working code, but messy. Multiple refactoring cycles.

---

## Side-by-Side Comparison

| Dimension | Planned | Vibe-Coded | Winner |
|-----------|---------|------------|--------|
| **Planning Time** | 25 min | 0 min | Vibe (faster start) |
| **Implementation Time** | 2.5 hrs | 4 hrs | Planned (faster finish) |
| **Refactoring Time** | 0 hrs | 2 hrs | Planned (no waste) |
| **Bug Fixes** | 0.5 hrs | 2 hrs | Planned (fewer bugs) |
| **Total Time** | 3 hrs | 8 hrs | **Planned (62% faster)** |
| | | | |
| **Lines of Code** | 158 | 247 | Planned (37% less code) |
| **Unused Code** | 0% | 40% | **Planned** |
| **TODO Comments** | 0 | 12+ | **Planned** |
| **Unused Dependencies** | 0 | 2 | **Planned** |
| | | | |
| **Database Migrations** | 0 (planned for Phase 2) | 1 (failed, abandoned) | **Planned** |
| **Incomplete Features** | 0 (deferred to v2.0) | 3 (started, abandoned) | **Planned** |
| **Architectural Refactors** | 0 | 2 major | **Planned** |
| | | | |
| **Code Quality** | Clean, organized | Messy, technical debt | **Planned** |
| **Maintainability** | High (no TODOs) | Low (12+ TODOs) | **Planned** |
| **Scalability** | Ready for Phase 2 | Needs refactor | **Planned** |

---

## What's Different?

### Architecture

**Planned:**
- SQLite deferred to Phase 2 (intentional)
- Clean separation: server.js, models/, public/
- Consistent validation strategy (backend only)
- Zero dead code

**Vibe-Coded:**
- Tried SQLite midway, abandoned it (wasted time)
- Everything in server.js (no separation)
- Validation duplicated frontend/backend (inconsistent)
- 40% of code is unused or commented out

---

### Code Quality

**Planned:**
```javascript
// server.js - Clean, focused
app.post('/expenses', (req, res) => {
  const { amount, category, date, description } = req.body;

  // Validation
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Amount must be positive' });
  }

  // Create expense
  const expense = { id: uuidv4(), amount, category, date, description, created_at: new Date() };
  expenses.push(expense);

  res.status(201).json(expense);
});
```

**Vibe-Coded:**
```javascript
// server.js - Messy, TODO-ridden
app.post('/expenses', (req, res) => {
  const { amount, category, date, description, tags } = req.body; // tags field added but never used

  // Validation (added piecemeal, inconsistent)
  if (!amount) {
    return res.status(400).json({ error: 'Amount required' });
  }

  // TODO: Fix this - should validate positive numbers properly
  if (amount < 0) {
    return res.status(400).json({ error: 'Amount must be positive' });
  }

  // ... more TODO comments ...
  // ... commented-out code for abandoned features ...
});
```

---

### Frontend

**Planned:**
- Semantic HTML with external CSS
- Modular JavaScript (no globals)
- Event listeners (no inline handlers)
- Clean, responsive design

**Vibe-Coded:**
- Inline styles mixed with `<style>` block
- Global `var` variables everywhere
- Inline `onclick="deleteExpense(id)"`
- Responsive design incomplete (TODO)

---

### Development Timeline

**Planned:**
```
Hour 0-0.5:  Planning (PRD, architecture, phases)
Hour 0.5-1:  Server implementation (clean)
Hour 1-1.5:  Frontend implementation (clean)
Hour 1.5-2:  Testing & refinement
Hour 2-2.5:  Final polish
------------------------
Total: 2.5 hours (+ 0.5 planning = 3 hours)
Zero refactoring needed
```

**Vibe-Coded:**
```
Hour 0-1:    Basic server (worked!)
Hour 1-2:    Basic frontend (worked!)
Hour 2-3:    User requests filter → Add filter
Hour 3-4:    Realize no database → Try SQLite → Abandon
Hour 4-5:    User requests delete → Add delete
Hour 5-6:    Scope creep: Add tags, stats (never finish)
Hour 6-7:    Refactor validation (3rd time)
Hour 7-8:    Code review: Find 10+ issues
------------------------
Total: 8 hours
2 hours wasted on refactoring & abandoned features
```

---

## What Planning Prevented

### 1. Database Migration Hell

**Vibe-Coded:**
- Hour 3: "We need persistence!"
- Hour 4: Tries to add SQLite midway
- Hour 4.5: Realizes it's complex, abandons it
- Result: Dead code, wasted time

**Planned:**
- Plan specifies: "Phase 1 = in-memory, Phase 2 = database"
- No mid-implementation changes
- Clean transition when Phase 2 is needed

---

### 2. Feature Creep

**Vibe-Coded:**
- User: "Can we add tags?"
- Dev: "Sure!" (starts implementing)
- User: "What about stats?"
- Dev: "Why not!" (starts implementing)
- Result: 3 incomplete features, wasted 2 hours

**Planned:**
- PRD defers tags, stats to v2.0
- Developer says: "That's v2.0. Let's finish MVP first."
- Result: Focused MVP, zero wasted time

---

### 3. Refactoring Cycles

**Vibe-Coded:**
- Validation rewritten 3 times (frontend → backend → both)
- Date handling changed 4 times
- Database approach changed 2 times (array → SQLite → array)
- Result: 2 hours of refactoring

**Planned:**
- Architecture review chose: backend-only validation
- Date handling consistent from Day 1
- Database deferred to Phase 2 (no changes needed)
- Result: Zero refactoring

---

### 4. Technical Debt Accumulation

**Vibe-Coded:**
- 12+ TODO comments ("I'll fix this later")
- Unused dependencies (morgan, dotenv)
- Commented-out code (tags, stats, old implementations)
- Result: Codebase becomes unmaintainable

**Planned:**
- Each phase is **done** before moving to next
- No "I'll fix it later" syndrome
- Zero TODO comments
- Result: Production-ready code

---

## The Paradox

### Vibe Coding **Feels** Fast

- No upfront planning (start coding immediately)
- Features appear quickly (no architecture discussions)
- Feels productive ("look how much I coded!")

### But Vibe Coding **Is** Slow

- Constant refactoring (because architecture wasn't planned)
- Feature creep (no PRD to say "that's v2.0")
- Technical debt (TODOs pile up, never get fixed)
- Integration hell (frontend/backend assumptions don't match)

**Total Time:**
- Vibe-coded: 8 hours (felt fast, but spent 2 hours refactoring)
- Planned: 3 hours (felt slow, but zero refactoring)

**Planned was 62% faster.**

---

## Key Takeaways

### What Vibe Coding Produces
- ❌ Technical debt (12+ TODOs)
- ❌ Unused code (40% dead code)
- ❌ Architectural contradictions (validation duplicated, database approach changed)
- ❌ Incomplete features (tags, stats, edit started but abandoned)
- ❌ Refactoring cycles (validation rewritten 3 times)

### What Planning Produces
- ✅ Clean, focused code (zero TODOs)
- ✅ No unused code (every line serves a purpose)
- ✅ Architectural consistency (decisions documented, no contradictions)
- ✅ Scope control (features deferred to v2.0, not abandoned mid-implementation)
- ✅ Zero refactoring (plan prevents it)

---

## The Professional Standard

### Vibe Coding Is Acceptable For:
- Quick proof-of-concept (throwaway code)
- Learning experiments (not production)
- Solo projects with no timeline

### Planning Is Required For:
- **Production code** (used by real users)
- **Team collaboration** (plan aligns teammates)
- **Scalable systems** (plan prevents architectural debt)
- **Maintainable codebases** (plan documents decisions)

---

## Try It Yourself

### 1. Run the Planned Version
```bash
cd planned-expense-tracker
npm install
npm start
# Open http://localhost:3000
```

**Notice:**
- Clean, responsive UI
- Fast load times
- No console errors
- Every feature works as expected

### 2. Run the Vibe-Coded Version
```bash
cd vibe-coded-expense-tracker
npm install
npm start
# Open http://localhost:3000
```

**Notice:**
- Same features as planned version
- But inspect the code:
  - TODOs everywhere
  - Commented-out dead code
  - Redundant dependencies
  - Inline styles mixed with CSS

### 3. Compare the Code
- Open `planned-expense-tracker/server.js` vs. `vibe-coded-expense-tracker/server.js`
- Read `vibe-coded-expense-tracker/notes.txt` (development log showing chaos)
- See how planning prevented **all** the issues in the vibe-coded version

---

## The Bottom Line

> **Vibe coding is a symptom of unclear thinking.**
>
> **Planning is a symptom of professional discipline.**
>
> Both will produce working code.
>
> Only planning will produce working code **on time, with a team, at scale.**

---

**See individual READMEs:**
- [planned-expense-tracker/README.md](planned-expense-tracker/README.md) - Clean implementation
- [vibe-coded-expense-tracker/README.md](vibe-coded-expense-tracker/README.md) - Chaotic implementation

**Part of:** GitHub Copilot Plan Mode Masterclass
**Purpose:** Prove that planning isn't overhead—it's a forcing function for clarity.
