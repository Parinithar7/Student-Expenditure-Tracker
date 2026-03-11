let expenses = [];

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseDate = document.getElementById("expenseDate");
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#expenseTable tbody");
const totalAmount = document.getElementById("totalAmount");

let pieChart, barChart;

addBtn.addEventListener("click", () => {
  const name = expenseName.value.trim();
  const amount = parseFloat(expenseAmount.value);
  const date = expenseDate.value;

  if (!name || isNaN(amount) || !date) {
    alert("Please fill all fields correctly!");
    return;
  }

  const newExpense = { name, amount, date };
  expenses.push(newExpense);
  updateTable();
  updateCharts();
  clearInputs();
});

function updateTable() {
  tableBody.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${exp.name}</td>
      <td>₹${exp.amount}</td>
      <td>${exp.date}</td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });

  totalAmount.textContent = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  updateTable();
  updateCharts();
}

function clearInputs() {
  expenseName.value = "";
  expenseAmount.value = "";
  expenseDate.value = "";
}

// --- CHARTS ---
function updateCharts() {
  const ctxPie = document.getElementById("pieChart").getContext("2d");
  const ctxBar = document.getElementById("barChart").getContext("2d");

  const labels = expenses.map(e => e.name);
  const data = expenses.map(e => e.amount);

  if (pieChart) pieChart.destroy();
  if (barChart) barChart.destroy();

  pieChart = new Chart(ctxPie, {
    type: "pie",
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: [
          "#6c63ff", "#74ebd5", "#f38181", "#fce38a", "#95e1d3", "#f9ed69"
        ]
      }]
    }
  });

  barChart = new Chart(ctxBar, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Amount (₹)",
        data,
        backgroundColor: "#6c63ff"
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}
