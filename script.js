// LOGIN SIMULATION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    window.location.href = "home.html";
  });
}

// DATA
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// ADD TRANSACTION
const transactionForm = document.getElementById("transactionForm");

if (transactionForm) {
  transactionForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const type = document.getElementById("type").value;

    const transaction = {
      amount: Number(amount),
      type: type
    };

    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    transactionForm.reset();
    displayTransactions();
  });
}

// DISPLAY TRANSACTIONS
function displayTransactions() {
  const list = document.getElementById("transactionList");
  if (!list) return;

  list.innerHTML = "";

  transactions.forEach(t => {
    const div = document.createElement("div");
    div.classList.add("transaction-item");
    div.innerHTML = `
      <span>${t.type.toUpperCase()}</span>
      <span>$${t.amount}</span>
    `;
    list.appendChild(div);
  });

  updateDashboard();
}

// UPDATE DASHBOARD
function updateDashboard() {
  const incomeEl = document.getElementById("totalIncome");
  const expenseEl = document.getElementById("totalExpense");
  const balanceEl = document.getElementById("balance");

  // If we are not on the dashboard page, stop.
  if (!incomeEl || !expenseEl || !balanceEl) return;

  let income = 0;
  let expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") {
      income += Number(t.amount);
    } else {
      expense += Number(t.amount);
    }
  });

  incomeEl.textContent = "$" + income;
  expenseEl.textContent = "$" + expense;
  balanceEl.textContent = "$" + (income - expense);
}


// RUN ON LOAD

document.addEventListener("DOMContentLoaded", function () {
  displayTransactions();
  updateDashboard();
});

