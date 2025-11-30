// Started as a quick expense tracker...then it got messy

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser'); // TODO: Remove this, using express.json() instead
const morgan = require('morgan'); // Added for logging, then never used
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware (added over time, some redundant)
app.use(cors());
app.use(express.json());
app.use(bodyParser.json()); // Redundant! TODO: Remove
app.use(express.static('public'));
// app.use(morgan('dev')); // Commented out but never removed

// In-memory storage
let expenses = [];

// TODO: Add database later
// let db = null; // Started to add SQLite, then abandoned it

// POST /expenses - Create new expense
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

  // Category validation added after bugs
  const validCategories = ['Food', 'Transport', 'Entertainment', 'Other'];
  if (category && !validCategories.includes(category)) {
    return res.status(400).json({ error: 'Invalid category' });
  }

  // Date handling changed 3 times
  let expenseDate;
  if (date) {
    expenseDate = new Date(date);
    // TODO: Should we prevent future dates? Not sure...
  } else {
    expenseDate = new Date();
  }

  // Create expense (structure changed over time)
  const expense = {
    id: uuidv4(),
    amount: parseFloat(amount).toFixed(2),
    category: category || 'Other', // Default added later
    date: expenseDate.toISOString().split('T')[0],
    description: description || '',
    created_at: new Date().toISOString(),
    // tags: tags || [], // Started adding tags, never finished
    // user_id: null, // Started adding multi-user, then removed
  };

  expenses.push(expense);

  // Tried to add logging but it clutters things
  // console.log('Created expense:', expense);

  res.status(201).json(expense);
});

// GET /expenses - Retrieve all expenses (or filtered?)
app.get('/expenses', (req, res) => {
  const { category, sort } = req.query; // Added query params later

  let result = [...expenses];

  // Filter by category (added after initial version)
  if (category) {
    result = result.filter(e => e.category === category);
  }

  // Sort by different fields (added but inconsistent)
  if (sort === 'amount') {
    result.sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
  } else if (sort === 'date') {
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    // Default: sort by created_at (newest first)
    result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  res.json(result);
});

// DELETE /expenses/:id - Added after user request, but breaks if no ID
app.delete('/expenses/:id', (req, res) => {
  const { id } = req.params;

  // TODO: Validate that expense exists before deleting
  expenses = expenses.filter(e => e.id !== id);

  res.json({ message: 'Deleted' }); // Should return 204, not 200 with message
});

// PUT /expenses/:id - Started implementing, never finished
app.put('/expenses/:id', (req, res) => {
  // TODO: Implement this properly
  res.status(501).json({ error: 'Not implemented yet' });
});

// GET /stats - Added for fun, but frontend doesn't use it
app.get('/stats', (req, res) => {
  const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + parseFloat(e.amount);
    return acc;
  }, {});

  res.json({ total, byCategory });
});

// Error handler (added but never tested)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Vibe-coded expense tracker running on http://localhost:${PORT}`);
  console.log('Warning: This is intentionally messy code for demonstration');
});

// Old code from earlier iterations (never deleted)
/*
function validateExpense(expense) {
  // Tried validation function, then inline it instead
  return true;
}

const categories = {
  FOOD: 'Food',
  TRANSPORT: 'Transport',
  FUN: 'Entertainment',
  MISC: 'Other'
}; // Abandoned this approach
*/
