const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');
const chartCanvas = document.getElementById('expense-chart');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function renderExpenses() {
  expenseList.innerHTML = '';
  let total = 0;
  expenses.forEach((exp, index) => {
    total += exp.amount;
    const li = document.createElement('li');
    li.innerHTML = `${exp.desc} - ₹${exp.amount} <em>(${exp.category})</em>
    <button onclick="deleteExpense(${index})">❌</button>`;
    expenseList.appendChild(li);
  });
  totalDisplay.textContent = total.toFixed(2);
  localStorage.setItem('expenses', JSON.stringify(expenses));
  renderChart();
}

function addExpense() {
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  if (!desc || isNaN(amount) || amount <= 0) {
    alert('Enter valid expense details.');
    return;
  }
  expenses.push({ desc, amount, category });
  descInput.value = '';
  amountInput.value = '';
  renderExpenses();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

function renderChart() {
  const categoryTotals = {};
  expenses.forEach(exp => {
    categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
  });
  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [{
      label: 'Expenses by Category',
      data: Object.values(categoryTotals),
      backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF']
    }]
  };
  new Chart(chartCanvas, {
    type: 'pie',
    data
  });
}

addBtn.addEventListener('click', addExpense);
renderExpenses();
