function calculateTotal(expenses) {
  return expenses.reduce((acc, curr) => acc + curr.amount, 0);
}

function validateInput(desc, amount) {
  if (!desc || isNaN(amount) || amount <= 0) return false;
  return true;
}

if (typeof module !== 'undefined') {
  module.exports = { calculateTotal, validateInput };
}
