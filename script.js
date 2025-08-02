// script.js

const display = document.getElementById('display');

// Append value to display when a button is clicked
function appendValue(val) {
  display.value += val;
}

// Clear the entire display
function clearDisplay() {
  display.value = '';
}

// Delete the last character from the display
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate the result using eval (handles BODMAS order)
function calculate() {
  try {
    const result = eval(display.value);
    if (!isFinite(result)) throw new Error("Invalid calculation");
    display.value = result;
  } catch (error) {
    display.value = 'Error';
    setTimeout(() => clearDisplay(), 1500);
  }
}

// Optional: Keyboard input support
document.addEventListener('keydown', function (e) {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'Escape') {
    clearDisplay();
  }
});
