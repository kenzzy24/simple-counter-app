let count = 0;

const counterEl = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
  counterEl.textContent = count;

  counterEl.classList.remove('positive', 'negative', 'zero');
  if (count > 0) counterEl.classList.add('positive');
  else if (count < 0) counterEl.classList.add('negative');
  else counterEl.classList.add('zero');

  counterEl.classList.remove('bump');
  void counterEl.offsetWidth;
  counterEl.classList.add('bump');
  setTimeout(() => counterEl.classList.remove('bump'), 150);
}

incrementBtn.addEventListener('click', () => { count++; updateDisplay(); });
decrementBtn.addEventListener('click', () => { count--; updateDisplay(); });
resetBtn.addEventListener('click', () => { count = 0; updateDisplay(); });

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') { count++; updateDisplay(); }
  if (e.key === 'ArrowDown') { count--; updateDisplay(); }
  if (e.key === 'r' || e.key === 'R') { count = 0; updateDisplay(); }
});

updateDisplay();
