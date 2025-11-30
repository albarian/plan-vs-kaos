// Vibe-coded expense tracker frontend
// Warning: Global variables everywhere!

var API_URL = 'http://localhost:3000'; // Should be const
var expenses = []; // Redundant - storing locally AND fetching from API
var currentFilter = ''; // Never used

// Set default date on page load (added later)
window.onload = function() {
    document.getElementById('date').valueAsDate = new Date();
    loadExpenses();
    // loadStats(); // Started adding stats, commented out
};

// Form submission (rewritten 3 times)
document.getElementById('expenseForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    var amount = document.getElementById('amount').value;
    var category = document.getElementById('category').value;
    var date = document.getElementById('date').value;
    var description = document.getElementById('description').value;

    // Validation (should be on backend, duplicated here)
    if (!amount || amount <= 0) {
        alert('Amount must be positive!');
        return;
    }

    // TODO: Validate date is not in future

    var data = {
        amount: amount,
        category: category,
        date: date,
        description: description
        // tags: [], // Started adding tags
    };

    try {
        var response = await fetch(API_URL + '/expenses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('Failed to create expense');
        }

        var expense = await response.json();

        // Clear form (but not the date field - bug!)
        document.getElementById('expenseForm').reset();
        document.getElementById('date').valueAsDate = new Date(); // Added to fix the date bug

        // Reload expenses
        loadExpenses();

        // Show success message (added then commented out)
        // alert('Expense added!');

    } catch (error) {
        console.error('Error:', error);
        alert('Failed to add expense. Is the server running?');
    }
});

// Load expenses from API (changed implementation 4 times)
async function loadExpenses() {
    var filterCategory = document.getElementById('filterCategory').value;

    var url = API_URL + '/expenses';
    if (filterCategory) {
        url += '?category=' + filterCategory;
    }

    try {
        var response = await fetch(url);
        if (!response.ok) throw new Error('Failed to load');

        expenses = await response.json(); // Storing in global variable

        renderExpenses(expenses);
    } catch (error) {
        console.error(error);
        document.getElementById('expenses').innerHTML = '<p style="color: red;">Failed to load expenses</p>';
    }
}

// Render expenses (DOM manipulation, no template)
function renderExpenses(expenseList) {
    var container = document.getElementById('expenses');

    if (!expenseList || expenseList.length === 0) {
        container.innerHTML = '<p style="color: #999; font-style: italic;">No expenses yet</p>';
        return;
    }

    var html = '';
    for (var i = 0; i < expenseList.length; i++) {
        var expense = expenseList[i];

        // Date formatting (should be a helper function)
        var dateObj = new Date(expense.date + 'T00:00:00');
        var formattedDate = dateObj.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        // Category icon (hardcoded, should be in a map)
        var icon = '📦';
        if (expense.category === 'Food') icon = '🍔';
        if (expense.category === 'Transport') icon = '🚗';
        if (expense.category === 'Entertainment') icon = '🎬';

        html += '<div class="expense-item">';
        html += '<div style="margin-bottom: 8px; color: #777; font-size: 14px;">' + formattedDate + '</div>';
        html += '<span class="category-badge ' + expense.category + '">' + icon + ' ' + expense.category + '</span>';
        if (expense.description) {
            html += '<div style="margin-top: 8px; color: #555;">' + expense.description + '</div>';
        }
        html += '<div style="font-size: 24px; font-weight: bold; margin-top: 8px; color: #333;">$' + expense.amount + '</div>';

        // Delete button (added later, inline handler)
        html += '<button onclick="deleteExpense(\'' + expense.id + '\')" style="background: #dc3545; margin-top: 10px; padding: 8px 16px; font-size: 14px;">Delete</button>';

        html += '</div>';
    }

    container.innerHTML = html;
}

// Delete expense (added after user request)
async function deleteExpense(id) {
    if (!confirm('Are you sure?')) return; // Basic confirmation

    try {
        var response = await fetch(API_URL + '/expenses/' + id, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete');

        loadExpenses(); // Reload all expenses (inefficient)

    } catch (error) {
        console.error(error);
        alert('Failed to delete expense');
    }
}

// Load stats (never finished this feature)
/*
async function loadStats() {
    try {
        var response = await fetch(API_URL + '/stats');
        var stats = await response.json();

        var html = '<p>Total: $' + stats.total.toFixed(2) + '</p>';
        // TODO: Show breakdown by category

        document.getElementById('statsContent').innerHTML = html;
    } catch (error) {
        console.error('Stats error:', error);
    }
}
*/

// Utility function started but never used
/*
function formatCurrency(amount) {
    return '$' + parseFloat(amount).toFixed(2);
}
*/

// TODO: Add edit functionality
// TODO: Add export to CSV
// TODO: Add dark mode toggle
// TODO: Make responsive for mobile
