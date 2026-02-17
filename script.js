// DOM Elements
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

// Add Transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === "" || amount.value.trim() === "") {
        alert("Please enter description and amount");
        return;
    }

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: type.value === "expense"
            ? -Math.abs(+amount.value)
            : +amount.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    updateUI();

    text.value = "";
    amount.value = "";
}

form.addEventListener("submit", addTransaction);

// Update UI
function updateUI() {
    list.innerHTML = "";

    transactions.forEach(transaction => {
        const li = document.createElement("li");

        const amountClass =
            transaction.amount < 0 ? "amount-expense" : "amount-income";

        li.innerHTML = `
            <span>
                ${transaction.text}
                <span class="${amountClass}">
                    ₹${Math.abs(transaction.amount)}
                </span>
            </span>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">
                X
            </button>
        `;

        list.appendChild(li);
    });

    updateValues();
}

// Calculate Values
function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0);

    const inc = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0);

    const exp = amounts
        .filter(item => item < 0)
        .reduce((acc, item) => acc + item, 0);

    balance.innerText = `₹${total}`;
    income.innerText = `₹${inc}`;
    expense.innerText = `₹${Math.abs(exp)}`;

    updateChart(inc, Math.abs(exp));
}

// Delete Transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    updateUI();
}

// Local Storage
function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Chart
function updateChart(incomeValue, expenseValue) {
    const ctx = document.getElementById("financeChart");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [incomeValue, expenseValue],
                backgroundColor: ["#22c55e", "#ef4444"]
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            }
        }
    });
}
updateUI();
