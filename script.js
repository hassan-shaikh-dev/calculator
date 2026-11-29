const screen = document.getElementById('screen');

let current = '0';   // number being typed
let previous = null; // first number
let operator = null; // + - * / %
let justEvaluated = false;

function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
    case '%': return b === 0 ? NaN : a % b;
    default: return b;
  }
}

function format(n) {
  if (Number.isNaN(n)) return 'Error';
  return String(Math.round(n * 1e10) / 1e10); // avoid 0.1 + 0.2 style noise
}

function update() { screen.textContent = current; }

function inputNumber(d) {
  if (justEvaluated) { current = '0'; justEvaluated = false; }
  if (d === '.' && current.includes('.')) return;
  current = current === '0' && d !== '.' ? d : current + d;
}

function chooseOperator(op) {
  if (current === 'Error') return;
  if (operator && !justEvaluated) {
    current = format(calculate(parseFloat(previous), parseFloat(current), operator));
  }
  previous = current;
  operator = op;
  justEvaluated = true; // next digit starts a new number
}

function equals() {
  if (!operator || current === 'Error') return;
  current = format(calculate(parseFloat(previous), parseFloat(current), operator));
  operator = null;
  previous = null;
  justEvaluated = true;
}

function clearAll() { current = '0'; previous = null; operator = null; justEvaluated = false; }

function backspace() {
  if (justEvaluated || current === 'Error') return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
}

document.querySelector('.keys').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.num !== undefined) inputNumber(b.dataset.num);
  else if (b.dataset.op) chooseOperator(b.dataset.op);
  else if (b.dataset.action === 'equals') equals();
  else if (b.dataset.action === 'clear') clearAll();
  else if (b.dataset.action === 'back') backspace();
  update();
});

update();
