# Masterclass Slide Notes & Presenter Guide

Use these detailed notes while presenting each segment. Notes include talking points, timing, and interactive elements.

---

## SEGMENT 1: PROBLEM DEMO (10 minutes)

### Slide: 🎨 Vibe Coding Chaos

**What Students See:**
- Provocative title emphasizing chaos
- Four code comments showing the typical vibe-coding progression
- Pulsing "Technical Debt: Growing Exponentially" indicator

**Presenter Talking Points (5–6 min talk, 3–4 min demo):**

**Talk Track:**

> "You've probably done this: You're excited to build something, so you open up Copilot Chat and start saying 'build me a to-do app.' Copilot starts generating code. Things happen fast. You've got a form, you've got a database query, things work...
>
> But around hour 2 or 3, you realize: 'Wait, I need to store user authentication. Does my database schema even support that? Should I use JWT or sessions? How do I refactor the API to include users?'
>
> You ask Copilot again. It gives you code. You paste it in. Now you've got two contradictory API designs.
>
> Hour 4: 'Actually, I should use PostgreSQL instead of SQLite.'
>
> Hour 5: You've written 2,000 lines of code, and you don't even know what you built anymore. You're refactoring constantly. Technical debt is accumulating.
>
> This is vibe coding. And it *feels* fast at first. But I want to show you how planning changes everything."

**Demo (3–4 min):**

Show a snippet of messy, contradictory code (from an actual vibe-coded project, if you have one):
- API responses that don't match frontend assumptions
- Database schema that doesn't support the features you're trying to add
- Repeated refactoring of the same function because requirements weren't clear

**Student Activity:**
- Ask students: "Has anyone experienced this? Where did it go wrong?"
- Let them call out pain points (usually: unclear requirements, contradictory decisions, constant refactoring)

**Key Emotional Takeaway:**
"Vibe coding is frustrating. Planning prevents that frustration."

---

## SEGMENT 2: SOLUTION DEMO (10 minutes)

### Slide: ✅ Copilot Plan Mode

**What Students See:**
- Comparison table: Vibe Coding vs. Plan Mode
- 3 dimensions: workflow, risk, scalability
- Red X's on vibe coding side; green checkmarks on Plan Mode side

**Presenter Talking Points (6–7 min talk, 3 min demo):**

**Talk Track:**

> "Now, what if I told you there's a discipline that prevents all of this? It's called Prompt-Driven Development, or PDD. And GitHub Copilot now has a specific feature for this: Plan Mode.
>
> Here's the key insight: The human makes architectural decisions. The AI implements them. Not the other way around.
>
> In vibe coding, you're asking the AI 'what should I build?' and hoping it makes sense.
>
> In Plan Mode, you're saying 'Here's exactly what I'm building, here's the architecture, here are the phases—now implement it.'
>
> The plan becomes the source of truth. Copilot's code generation is now constrained by that plan. No more contradictions, no more ad-hoc decisions.
>
> And this scales. Why? Because when you have a team of 3 developers, they all reference the same plan. They coordinate. It's clear what each person is supposed to build.
>
> Versus vibe coding on a team, where everyone is making different assumptions and the codebase devolves into chaos."

**Demo (3 min):**

1. **Show the Plan Mode Interface** in GitHub Copilot / VS Code
   - Open Copilot Chat with Plan Mode enabled
   - Show the toggle/setting

2. **Generate a Simple Plan** live (e.g., "Build a note-taking app")
   - Copilot generates a markdown plan
   - Point out: PRD, phases, tech stack justification
   - Show the JSON scratchpad behind the scenes (for students interested in the mechanics)

3. **Highlight the Key Difference**:
   - "This plan is machine-readable. Copilot uses it to constrain its code generation. No deviations."

**Student Activity:**
- Ask: "What's the biggest difference you notice between vibe coding and this?"
- Expected answers: clarity, intentionality, documentation, structure

**Key Emotional Takeaway:**
"Planning isn't bureaucracy. It's professional discipline that saves time."

---

## SEGMENT 3: HANDS-ON PLANNING EXERCISE (30 minutes)

### Slide: 📋 Your Turn: Planning Exercise

**What Students See:**
- 4 steps for planning the expense tracker
- Animated step-by-step instructions

**Presenter Talking Points & Facilitation (2 min intro, 25 min hands-on, 3 min wrap-up):**

**Intro Talk (2 min):**

> "You're now going to do what professionals do. You're going to plan before you code. This might feel slow. It's not. You're preventing problems, not ignoring them.
>
> You have an expense tracker to build. Here's the requirement: Users should be able to create expenses, see a list, and categorize them.
>
> That's all I'm telling you. The rest is your job. You decide: What's the tech stack? What are the phases? How do we build this end-to-end?
>
> You're working in pairs. One person drives the conversation with Copilot; the other takes notes. Swap halfway.
>
> You have 25 minutes. Your goal: Get to Step 4 (Confidence Check). Don't code yet. We're not writing code this segment."

**Facilitation During Exercise (25 min):**

**Timeline:**
- **Minutes 0–5:** Students open Copilot, use Prompt 1 (Complete Workflow)
  - Circulate: Are they filling in the template?
  - Expected question: "How do we start?"
  - Answer: "Describe the expense tracker in 1–2 sentences. What does it do?"

- **Minutes 5–12:** Copilot generates PRD + Architecture
  - Circulate: Are students reading the plan critically?
  - Encourage questioning: "Do you agree with the tech stack? Why?"
  - Watch for red flag: students just accepting everything without question → push back

- **Minutes 12–20:** Students iterate on phases
  - Expected question: "Are these phases too big?"
  - Answer: "If you can't implement Phase 1 in 2–4 hours, it's too big. Break it down."
  - Watch: Are phases end-to-end slices (complete features) or layer-by-layer (all backend, then frontend)?
  - If layer-by-layer → stop them: "No, we want vertical slices. Each phase = a user can do something."

- **Minutes 20–25:** Confidence checking
  - Each pair rates their confidence: Clarity, Feasibility, Sequencing, Completeness
  - Expected question: "Our confidence is 0.65 on feasibility. What do we do?"
  - Answer: "You refine the plan until it's ≥0.80. That's the discipline."
  - Celebrate: "Anyone who's ≥0.80 on all dimensions—you're ready to code."

**Wrap-Up (3 min):**

> "Look at what you just did. You didn't write a line of code, but you've decided:
> - What you're building (PRD)
> - How you're building it (Architecture)
> - The sequence (Phases)
> - Whether you're confident (Confidence Check)
>
> A vibe coder would have started writing code 20 minutes ago. You just prevented an entire afternoon of refactoring."

---

## SEGMENT 4: IMPLEMENTATION (30 minutes)

### Slide: 🚀 Watch Plan Guide Code

**What Students See:**
- 4 phase cards showing vertical slices
- Emphasis on "completely independent" phases

**Presenter Talking Points & Facilitation (5 min intro, 20 min guided implementation, 5 min observation):**

**Intro Talk (5 min):**

> "Now we're going to implement Phase 1 of the expense tracker. And you're going to watch how Plan Mode guides the code generation.
>
> Key thing to notice: I'm going to reference the plan constantly. Every time Copilot tries to do something outside the plan, I'm going to flag it.
>
> Why? Because the plan is the source of truth. Code should follow the plan, not deviate from it."

**Live Implementation (20 min):**

**Step 1: Set Up Plan Context in Copilot (2 min)**
- Say to Copilot: "Remember our plan from earlier. Let me paste Phase 1 of the expense tracker here."
- Paste the Phase 1 section from the earlier plan
- Say: "Now, implement Phase 1 according to this plan. Don't add anything outside the plan."

**Step 2: Generate Code (5–7 min)**
- Copilot generates the basic CRUD for expenses
- Point out to students: "Notice Copilot is staying within the boundaries we set."
- If Copilot tries to add authentication or user support (not in Phase 1) → flag it
  - "Good suggestion, Copilot, but that's Phase 5. We're only doing Phase 1."
  - Show students: "The plan prevents scope creep."

**Step 3: Review Against Plan (3–5 min)**
- Check: Does the generated code match Phase 1 of the plan?
  - Does it have the database schema we specified?
  - Does it have the 3 endpoints we listed?
  - Does it avoid features from Phase 2+?
- Ask students: "What would happen if Copilot added user authentication here without asking?"
  - Answer: "Phase 2 might conflict with it. The plan prevents that."

**Step 4: Generate Tests (3–5 min)**
- Ask Copilot: "Generate tests for Phase 1 according to the plan."
- Show how tests constrain the code further
- Observation: "Good tests are written against the plan, not against hunches."

**Observation Segment (5 min):**

> "Here's what happened:
> 1. We referenced the plan explicitly. ('Implement Phase 1 according to this plan.')
> 2. Copilot stayed within boundaries. No surprise features.
> 3. We reviewed the code against the plan. It matched.
> 4. We tested against the plan. Confidence up.
>
> This is how professional teams work. The plan is the contract between humans and AI, between team members.
>
> Vibe coder equivalent: 'Build an expense app.' Then spending 3 hours refactoring because the structure was wrong.
> Plan-driven equivalent: 30 minutes to Phase 1 implementation, zero refactoring."

**Student Activity:**
- Ask: "Anyone spot where Copilot tried to deviate?"
- Discuss why deviations are tempting (they seem helpful) but dangerous (they break the plan)

---

## SEGMENT 5: DEBRIEF (10 minutes)

### Slide: 🤔 Reflection & Takeaways

**What Students See:**
- 4 reflection questions
- Invitation to think critically about planning

**Presenter Talking Points & Discussion Facilitation:**

**Intro (1 min):**

> "You've now experienced planning-before-coding. Let's reflect on what you learned."

**Facilitate Discussion (8 min, roughly 2 min per question):**

**Question 1: "What did planning protect you from?"**
- Expected answers: wrong architecture, feature creep, unclear requirements, contradictions
- If students say "wasted refactoring time" → celebrate this
- Emphasize: "Planning is an investment that pays off immediately."

**Question 2: "Where did Copilot try to deviate?"**
- Expected answers: adding features not in the plan, suggesting different tech stack, proposing authentication early
- Debrief: "Those were good suggestions. In a different context, they'd be valuable. But they were outside our plan. The plan gives us freedom by giving us boundaries."

**Question 3: "How would unplanned development have felt?"**
- Expected answers: faster at first, then chaotic, lots of refactoring, unclear progress
- Debrief: "Vibe coding feels fast because you're not making decisions. Then you're slow because you're constantly refactoring."

**Question 4: "Professional Takeaway"**
- Read aloud: "Plan-driven development scales. Vibe coding doesn't."
- Explain why:
  - Single developer: vibe coding might work for 1–2 days
  - Team of 3: vibe coding = chaos (different assumptions)
  - Codebase >10K LOC: vibe coding = unmaintainable
  - Plan-driven scales because the plan is the coordination mechanism

**Closing Remarks (1 min):**

> "You leave here today with a discipline: Plan before you code. Use Copilot Plan Mode. Reference the plan in every prompt. Build in phases. Celebrate when you finish Phase 1 and it works because the plan was good.
>
> This isn't just for Copilot. This is how professional engineers work. And now you can do it too."

---

## Timing Checklist

- **Segment 1 (Problem):** 10 min ✓
- **Segment 2 (Solution):** 10 min ✓
- **Segment 3 (Exercise):** 30 min ✓
- **Segment 4 (Implementation):** 30 min ✓
- **Segment 5 (Debrief):** 10 min ✓
- **Buffer:** 0 min (tight schedule—stick to it!)

**Total: 90 minutes**

---

## Contingency Plans

**If Exercise Runs Long (Segment 3):**
- Skip the confidence iteration (just acknowledge if scores <0.80, don't refine)
- Move to implementation with the plans as-is
- Learn for next time: give more pre-scoping to save time

**If Implementation Breaks (Segment 4):**
- If Copilot generates broken code: "This is real! Even good plans can surface implementation issues. Let's fix it and move on."
- Don't spend >5 min debugging—the learning is in the process, not the perfect code
- Reframe: "Even mistakes with Plan Mode are clearer than vibe-coding mistakes because we know what we were trying to do."

**If Time Runs Short:**
- Cut Segment 5 (Debrief) to 5 min
- Do 1–2 reflection questions verbally instead of all 4
- Send students home with "After the Masterclass: Your Workflow" from the student prompts

---

## Instructor Prep Checklist

- [ ] Test Copilot Plan Mode on your machine before class
- [ ] Generate a sample expense tracker plan (what you'd expect students to produce)
- [ ] Have a backup live-code file ready (in case Copilot generation is slow)
- [ ] Prepare 2–3 examples of "vibe coded" vs. "plan-driven" code
- [ ] Test the ../../slides/masterclass_slides.html file in your browser
- [ ] Have the student prompt templates ready to share
- [ ] Set up breakout rooms (if hybrid) or pair-programming setup (if in-person)

---

## Post-Masterclass Follow-Up

**Immediately after (while memory is fresh):**
- Ask students: "One word to describe how you feel about planning now?"
- Collect 2–3 feedback points

**Within 1 week:**
- Ask students to use Plan Mode on their next assignment
- Have them submit: PRD + plan (no code needed)
- Provide feedback on planning quality, not implementation

**Within 1 month:**
- Follow-up: Did planning help on your projects?
- Celebrate students who adopted plan-driven development
- Address students who reverted to vibe coding (happen! Normalize it and re-teach the value)

---

**Version:** 1.0  
**For:** Instructors Teaching the Masterclass  
**Last Updated:** 2025-11-30