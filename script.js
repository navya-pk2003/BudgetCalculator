let salary = 0;
  let expenses = [];

  function addSalary() {
    const salaryInput = document.getElementById("salary").value;
    salary = parseFloat(salaryInput) || 0;
    document.getElementById("totalSalary").textContent = salary;
    updateSummary();
  }

  function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = parseFloat(document.getElementById("expenseAmount").value);

    if (name && amount > 0) {
      expenses.push({ name, amount });
      displayExpenses();
      updateSummary();
      document.getElementById("expenseName").value = "";
      document.getElementById("expenseAmount").value = "";
    } else {
      alert("Please enter valid expense details.");
    }
  }

  function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";
    expenses.forEach((exp, index) => {
      list.innerHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          ${exp.name}: $${exp.amount}
          <button class="btn btn-sm btn-danger" onclick="deleteExpense(${index})">X</button>
        </li>`;
    });
  }

  function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
    updateSummary();
  }

  function getTotalExpenses() {
    return expenses.reduce((total, exp) => total + exp.amount, 0);
  }

  function updateSummary() {
    const totalExpenses = getTotalExpenses();
    document.getElementById("totalExpenses").textContent = totalExpenses;
    document.getElementById("remainingBalance").textContent = salary - totalExpenses;
  }