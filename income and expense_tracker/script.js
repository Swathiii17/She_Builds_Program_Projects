const STORAGE_KEY = "pennywise-transactions-v1";

const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEdit");
const transactionList = document.getElementById("transactionList");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const sortOrder = document.getElementById("sortOrder");

let transactions = loadTransactions();
let editingId = null;

const today = new Date();
dateInput.value = formatDateForInput(today);
document.getElementById("todayLabel").textContent = today.toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});

function formatDateForInput(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read saved transactions:", error);
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 2
  }).format(value);
}

function formatDisplayDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}

function updateSummary() {
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  document.getElementById("totalIncome").textContent = formatCurrency(income);
  document.getElementById("totalExpenses").textContent = formatCurrency(expenses);
  document.getElementById("balance").textContent = formatCurrency(income - expenses);
  renderCategoryChart();
}

function getVisibleTransactions() {
  const query = searchInput.value.trim().toLowerCase();
  const type = filterType.value;
  const direction = sortOrder.value === "newest" ? -1 : 1;

  return [...transactions]
    .filter(item => type === "all" || item.type === type)
    .filter(item => `${item.description} ${item.category}`.toLowerCase().includes(query))
    .sort((a, b) => direction * (a.date.localeCompare(b.date) || b.createdAt - a.createdAt));
}

function renderTransactions() {
  const visible = getVisibleTransactions();
  document.getElementById("transactionCount").textContent =
    `${visible.length} transaction${visible.length === 1 ? "" : "s"}`;

  if (visible.length === 0) {
    const hasAny = transactions.length > 0;
    transactionList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon" aria-hidden="true">${hasAny ? "⌕" : "✳"}</span>
        <strong>${hasAny ? "No matching transactions" : "Your list is looking fresh!"}</strong>
        <p>${hasAny ? "Try changing your search or filter." : "Add your first transaction to get started."}</p>
      </div>`;
    return;
  }

  transactionList.innerHTML = visible.map(item => {
    const isIncome = item.type === "income";
    return `
      <article class="transaction-item ${item.type}">
        <span class="transaction-symbol" aria-hidden="true">${isIncome ? "↗" : "↘"}</span>
        <div class="transaction-info">
          <p class="transaction-name">${escapeHTML(item.description)}</p>
          <p class="transaction-meta">${escapeHTML(item.category)} · ${formatDisplayDate(item.date)}</p>
        </div>
        <div class="transaction-right">
          <span class="transaction-amount">${isIncome ? "+" : "−"}${formatCurrency(item.amount)}</span>
          <div class="item-actions">
            <button type="button" data-action="edit" data-id="${item.id}" aria-label="Edit ${escapeHTML(item.description)}" title="Edit">✎</button>
            <button type="button" data-action="delete" data-id="${item.id}" aria-label="Delete ${escapeHTML(item.description)}" title="Delete">×</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

function renderCategoryChart() {
  const expenses = transactions.filter(item => item.type === "expense");
  const totals = expenses.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + item.amount;
    return result;
  }, {});
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const chart = document.getElementById("categoryChart");

  if (!sorted.length) {
    chart.innerHTML = '<p class="chart-empty">Add an expense to see your category breakdown.</p>';
    return;
  }

  const highest = sorted[0][1];
  chart.innerHTML = sorted.map(([category, amount]) => `
    <div class="chart-row">
      <span class="chart-name">${escapeHTML(category)}</span>
      <div class="chart-track" role="img" aria-label="${escapeHTML(category)}: ${formatCurrency(amount)}">
        <div class="chart-fill" style="width:${(amount / highest) * 100}%"></div>
      </div>
      <span class="chart-amount">${formatCurrency(amount)}</span>
    </div>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function resetForm() {
  form.reset();
  dateInput.value = formatDateForInput(new Date());
  editingId = null;
  submitButton.innerHTML = "<span>＋</span> Add transaction";
  cancelEditButton.classList.add("hidden");
  document.getElementById("formTitle").textContent = "Add transaction";
  formMessage.textContent = "";
}

function renderApp() {
  updateSummary();
  renderTransactions();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!description || !amountInput.value || !category || !date) {
    formMessage.textContent = "Please complete every field.";
    return;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    formMessage.textContent = "Amount must be a number greater than zero.";
    amountInput.focus();
    return;
  }
  if (!["income", "expense"].includes(type)) {
    formMessage.textContent = "Please choose a valid transaction type.";
    return;
  }

  if (editingId) {
    transactions = transactions.map(item => item.id === editingId
      ? { ...item, description, amount, type, category, date } : item);
  } else {
    transactions.push({
      id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
      description, amount, type, category, date, createdAt: Date.now()
    });
  }

  saveTransactions();
  resetForm();
  renderApp();
});

transactionList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = transactions.find(transaction => transaction.id === button.dataset.id);
  if (!item) return;

  if (button.dataset.action === "delete") {
    if (!window.confirm(`Delete "${item.description}"?`)) return;
    transactions = transactions.filter(transaction => transaction.id !== item.id);
    if (editingId === item.id) resetForm();
    saveTransactions();
    renderApp();
  } else if (button.dataset.action === "edit") {
    editingId = item.id;
    descriptionInput.value = item.description;
    amountInput.value = item.amount;
    typeInput.value = item.type;
    categoryInput.value = item.category;
    dateInput.value = item.date;
    submitButton.innerHTML = "Save changes";
    cancelEditButton.classList.remove("hidden");
    document.getElementById("formTitle").textContent = "Edit transaction";
    formMessage.textContent = "";
    descriptionInput.focus();
    document.querySelector(".form-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

cancelEditButton.addEventListener("click", resetForm);
[searchInput, filterType, sortOrder].forEach(control =>
  control.addEventListener("input", renderTransactions)
);

document.getElementById("exportButton").addEventListener("click", () => {
  if (!transactions.length) {
    window.alert("There are no transactions to export yet.");
    return;
  }
  const headings = ["Description", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map(item => [
    item.description, item.amount.toFixed(2), item.type, item.category, item.date
  ]);
  const csv = [headings, ...rows]
    .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pennywise-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  document.getElementById("themeIcon").textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("pennywise-theme", isDark ? "dark" : "light");
});

if (localStorage.getItem("pennywise-theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeIcon").textContent = "☀";
  themeToggle.setAttribute("aria-label", "Switch to light mode");
}

renderApp();
