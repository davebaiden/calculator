const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
const operators = document.querySelectorAll('.operator button');
const equalButton = document.getElementById('equal');

let currentInput = "";

// Handle number + special buttons
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "C") {
      currentInput = "";
    } 
    else if (value === "DEL") {
      currentInput = currentInput.slice(0, -1);
    } 
    else if (value === "=") {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
    } 
    else {
      currentInput += value;
    }

    display.value = currentInput;
  });
});

// Handle operators (+ - * /)
operators.forEach(btn => {
  btn.addEventListener("click", () => {
    const op = btn.textContent;
    currentInput += op;
    display.value = currentInput;
  });
});