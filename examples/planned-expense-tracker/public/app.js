// Phase 1: Create & Retrieve - Frontend Logic

const API_URL = 'http://localhost:3000';

// Elements
const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');

// Set default date to today
document.getElementById('date').valueAsDate = new Date();

// Load expenses on page load
document.addEventListener('DOMContentLoaded', loadExpenses);

// Form submission
expenseForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: document.getElementById('date').value,
        description: document.getElementById('description').value
    };

    try {
        const response = await fetch(`${API_URL}/expenses`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            const error = await response.json();
            alert(`Error: ${error.error}`);
            return;
        }

        const expense = await response.json();

        // Clear form
        expenseForm.reset();
        document.getElementById('date').valueAsDate = new Date();

        // Reload expenses
        await loadExpenses();

    } catch (error) {
        alert('Failed to create expense. Is the server running?');
        console.error(error);
    }
});

// Load expenses from API
async function loadExpenses() {
    try {
        const response = await fetch(`${API_URL}/expenses`);

        if (!response.ok) {
            throw new Error('Failed to load expenses');
        }

        const expenses = await response.json();

        renderExpenses(expenses);

    } catch (error) {
        expenseList.innerHTML = '<p class="empty-state">Failed to load expenses. Check your connection.</p>';
        console.error(error);
    }
}

// Render expenses to DOM
function renderExpenses(expenses) {
    if (expenses.length === 0) {
        expenseList.innerHTML = '<p class="empty-state">No expenses yet. Add your first expense above!</p>';
        return;
    }

    expenseList.innerHTML = expenses.map(expense => `
        <div class="expense-item">
            <div class="info">
                <div class="date">${formatDate(expense.date)}</div>
                <span class="category ${expense.category}">${getCategoryIcon(expense.category)} ${expense.category}</span>
                ${expense.description ? `<div class="description">${expense.description}</div>` : ''}
            </div>
            <div class="amount">$${expense.amount}</div>
        </div>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        'Food': '🍔',
        'Transport': '🚗',
        'Entertainment': '🎬',
        'Other': '📦'
    };
    return icons[category] || '📦';
}
