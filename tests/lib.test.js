const { calculateTotal, validateInput } = require('../lib');

test('calculateTotal correctly sums amounts', () => {
  const expenses = [{ amount: 100 }, { amount: 50 }];
  expect(calculateTotal(expenses)).toBe(150);
});

test('validateInput returns false for invalid data', () => {
  expect(validateInput('', 100)).toBe(false);
  expect(validateInput('Food', -10)).toBe(false);
});

test('validateInput returns true for valid data', () => {
  expect(validateInput('Food', 50)).toBe(true);
});
