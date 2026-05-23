(function () {
  const display = document.getElementById('display');
  let expression = '';
  let justCalculated = false;

  function updateDisplay(val) {
    display.textContent = val === '' ? '0' : val;
  }

  function normalizeExpression(expr) {
    return expr.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');
  }

  function pressKey(val) {
    if (val === 'C') {
      clear();
      return;
    }

    if (val === 'backspace') {
      if (justCalculated) {
        clear();
        return;
      }
      expression = expression.slice(0, -1);
      updateDisplay(expression || '0');
      return;
    }

    if (val === '=') {
      calculate();
      return;
    }

    const isOperator = ['+', '−', '×', '÷', '%'].includes(val);

    if (justCalculated) {
      if (isOperator) {
        justCalculated = false;
      } else {
        expression = '';
      }
      justCalculated = false;
    }

    if (isOperator && expression === '') return;

    // Prevent double operators
    const lastChar = expression.slice(-1);
    const lastIsOp = ['+', '−', '×', '÷'].includes(lastChar);
    if (isOperator && lastIsOp) {
      expression = expression.slice(0, -1);
    }

    // Prevent multiple decimals in current number
    if (val === '.') {
      const parts = expression.split(/[+\-×÷]/);
      const current = parts[parts.length - 1];
      if (current.includes('.')) return;
    }

    expression += val;
    updateDisplay(expression);
  }

  function calculate() {
    if (expression === '') return;
    try {
      const normalized = normalizeExpression(expression);
      // eslint-disable-next-line no-eval -- controlled numeric expression
      let result = Function('"use strict"; return (' + normalized + ')')();
      if (!isFinite(result)) {
        updateDisplay('Error');
        expression = '';
        return;
      }
      result = parseFloat(result.toPrecision(12));
      expression = String(result);
      updateDisplay(expression);
      justCalculated = true;
    } catch (e) {
      updateDisplay('Error');
      expression = '';
    }
  }

  function clear() {
    expression = '';
    justCalculated = false;
    updateDisplay('0');
  }

  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => pressKey(btn.dataset.value));
  });

  document.addEventListener('keydown', e => {
    if (e.key >= '0' && e.key <= '9') pressKey(e.key);
    else if (e.key === '+') pressKey('+');
    else if (e.key === '-') pressKey('−');
    else if (e.key === '*') pressKey('×');
    else if (e.key === '/') { e.preventDefault(); pressKey('÷'); }
    else if (e.key === '.') pressKey('.');
    else if (e.key === '%') pressKey('%');
    else if (e.key === 'Enter' || e.key === '=') pressKey('=');
    else if (e.key === 'Escape') clear();
    else if (e.key === 'Backspace') pressKey('backspace');
  });

  updateDisplay('0');
})();