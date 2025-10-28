const display = document.getElementById('display');

function appendNumber(num) {
  display.value += num;
}

function appendOperator(operator) {
  if (display.value === '') return;
  const lastChar = display.value[display.value.length - 1];
  if ('+-*/%'.includes(lastChar)) return;
  display.value += operator;
}

function clearDisplay() {
  display.value = '';
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculateResult() {
  try {
    display.value = eval(display.value.replace('÷', '/').replace('×', '*'));
  } catch (error) {
    display.value = 'Error';
  }
}
