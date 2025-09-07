let num1 = 25;
let num2 = 0;
let operator = "/"; 
let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = "Error: Division by zero!";
    }
    break;
  case "%":
    result = num1 % num2;
    break;
  default:
    result = "Invalid operator!";
}

console.log(`${num1} ${operator} ${num2} = ${result}`);