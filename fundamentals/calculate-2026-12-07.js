function calculate(a, b, operation) {
  return operation(a, b);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

console.log(calculate(3, 5, add));
console.log(calculate(3, 5, subtract));
console.log(calculate(3, 5, multiply));
console.log(calculate(3, 5, (a, b) => a / b));
