const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
const keys = document.querySelector('#keys');
let input = '0', justEvaluated = false, error = false;
const render = () => { display.textContent = error ? 'Error' : input; };
function append(value) {
  if (error) clear();
  if (/\d/.test(value)) {
    if (justEvaluated) input = '0';
    input = input === '0' ? value : input + value;
    justEvaluated = false;
  } else if (value === '.') {
    if (justEvaluated) input = '0';
    const current = input.split(/[+−×÷]/).pop();
    if (!current.includes('.')) input += current === '' ? '0.' : '.';
    justEvaluated = false;
  } else {
    if (justEvaluated) justEvaluated = false;
    if (/[+−×÷]$/.test(input)) input = input.slice(0,-1) + value;
    else input += value;
  }
  render();
}
function tokenize(source) {
  const tokens = source.match(/(?:\d+\.?\d*|\.\d+)|[+−×÷]/g);
  if (!tokens || tokens.join('') !== source) throw Error('Invalid expression');
  return tokens;
}
function calculate(source) {
  const t = tokenize(source); let i = 0;
  function factor() {
    let sign = 1;
    if (t[i] === '−') { sign = -1; i++; }
    else if (t[i] === '+') i++;
    const n = Number(t[i++]);
    if (!Number.isFinite(n)) throw Error('Invalid number');
    return sign*n;
  }
  function term() {
    let value = factor();
    while (t[i] === '×' || t[i] === '÷') {
      const op=t[i++], right=factor();
      if (op === '÷' && right === 0) throw Error('Cannot divide by zero');
      value = op === '×' ? value*right : value/right;
    }
    return value;
  }
  function sum() {
    let value=term();
    while (t[i] === '+' || t[i] === '−') {
      const op=t[i++], right=term();
      value = op === '+' ? value+right : value-right;
    }
    return value;
  }
  const result=sum();
  if (i !== t.length || !Number.isFinite(result)) throw Error('Invalid expression');
  return Number(result.toPrecision(12)).toString();
}
function clear(){input='0';expression.textContent='';error=false;justEvaluated=false;render();}
function backspace(){if(error){clear();return;}input=input.length>1?input.slice(0,-1):'0';if(input==='')input='0';render();}
function equals(){if(error)return;try{const answer=calculate(input);expression.textContent=input+' =';input=answer;justEvaluated=true;render();}catch(e){expression.textContent=e.message;error=true;display.textContent='Error';}}
keys.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.action==='clear')clear();else if(b.dataset.action==='backspace')backspace();else if(b.dataset.action==='equals')equals();else append(b.dataset.value);});
document.addEventListener('keydown',e=>{if(/\d/.test(e.key))append(e.key);else if(e.key==='.'){append('.');}else if(e.key==='+')append('+');else if(e.key==='-')append('−');else if(e.key==='*')append('×');else if(e.key==='/'){e.preventDefault();append('÷');}else if(e.key==='Enter'||e.key==='=')equals();else if(e.key==='Backspace')backspace();else if(e.key==='Escape')clear();});
render();