// Phase 1: Create & Retrieve Expense (End-to-End MVP)
// In-memory storage (no database yet - that's Phase 2)

const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage (will be replaced with database in Phase 2)
let expenses = [];

// POST /expenses - Create new expense
app.post('/expenses', (req, res) => {
  const { amount, category, date, description } = req.body;

  // Validation
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }

  if (!category || !['Food', 'Transport', 'Entertainment', 'Other'].includes(category)) {
    return res.status(400).json({ error: 'Category must be Food, Transport, Entertainment, or Other' });
  }

  const expenseDate = date ? new Date(date) : new Date();

  // Prevent future dates
  if (expenseDate > new Date()) {
    return res.status(400).json({ error: 'Date cannot be in the future' });
  }

  // Create expense object
  const expense = {
    id: uuidv4(),
    amount: parseFloat(amount).toFixed(2),
    category,
    date: expenseDate.toISOString().split('T')[0], // YYYY-MM-DD format
    description: description || '',
    created_at: new Date().toISOString()
  };

  // Add to in-memory array
  expenses.push(expense);

  res.status(201).json(expense);
});

// GET /expenses - Retrieve all expenses
app.get('/expenses', (req, res) => {
  // Sort by created_at descending (newest first)
  const sortedExpenses = [...expenses].sort((a, b) =>
    new Date(b.created_at) - new Date(a.created_at)
  );

  res.json(sortedExpenses);
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Planned Expense Tracker running on http://localhost:${PORT}`);
  console.log('Phase 1: Create & Retrieve (In-Memory Storage)');
  console.log('');
  console.log('API Endpoints:');
  console.log('  POST /expenses - Create new expense');
  console.log('  GET  /expenses - Retrieve all expenses');
});
