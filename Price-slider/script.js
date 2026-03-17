// Dual-range price slider behaviour with full country list + Intl formatting
const minRange = document.getElementById('minRange');
const maxRange = document.getElementById('maxRange');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const rangeTrack = document.querySelector('.range-track');
const applyBtn = document.getElementById('applyBtn');
const resetBtn = document.getElementById('resetBtn');
const countrySelect = document.getElementById('countrySelect');

function clamp(v, a, b){ return Math.min(Math.max(v, a), b); }

// Heuristic for default max if not provided per-country
const zeroDecimalCurrencies = new Set(['JPY','KRW','VND','IDR','CLP','UGX','GNF','PYG','KMF']);

function setRangeForCountry(country){
  const max = country.max || (zeroDecimalCurrencies.has(country.currency) ? 10000000 : 100000);
  // sensible step based on magnitude
  let step = 1;
  if (max > 1000000) step = 1000;
  else if (max > 100000) step = 100;
  else if (max > 10000) step = 10;
  minRange.min = 0; maxRange.min = 0;
  minRange.max = max; maxRange.max = max;
  minRange.step = step; maxRange.step = step;
  // set default values to 25% and 75%
  minRange.value = Math.floor(max * 0.25);
  maxRange.value = Math.floor(max * 0.75);
}

function formatWithIntl(value, country){
  try{
    return new Intl.NumberFormat(country.locale || undefined, { style: 'currency', currency: country.currency, maximumFractionDigits: 0 }).format(value);
  }catch(e){
    // fallback to a simple formatted string
    return `${country.currency} ${value.toLocaleString()}`;
  }
}

function updateUI(){
  const MIN = Number(minRange.min);
  const MAX = Number(minRange.max);
  let a = Number(minRange.value);
  let b = Number(maxRange.value);
  if(a > b){ if(this === minRange) a = b; else b = a; }
  a = clamp(a, MIN, MAX); b = clamp(b, MIN, MAX);
  const country = countries.find(c=> c.code === countrySelect.value) || countries.find(c=> c.code === 'US');
  minPrice.textContent = formatWithIntl(a, country);
  maxPrice.textContent = formatWithIntl(b, country);
  const range = MAX - MIN || 1;
  const p1 = ((a - MIN) / range) * 100;
  const p2 = ((b - MIN) / range) * 100;
  rangeTrack.style.background = `linear-gradient(90deg, rgba(255,255,255,0.06) ${p1}%, rgba(124,58,237,0.9) ${p1}%, rgba(6,182,212,0.9) ${p2}%, rgba(255,255,255,0.06) ${p2}% )`;
}

function onInput(e){
  let a = Number(minRange.value); let b = Number(maxRange.value);
  if(a > b){ if(e.target === minRange){ minRange.value = b; a = b; } else { maxRange.value = a; b = a; } }
  updateUI.call(e.target);
}

minRange.addEventListener('input', onInput);
maxRange.addEventListener('input', onInput);
minRange.addEventListener('change', updateUI);
maxRange.addEventListener('change', updateUI);

applyBtn.addEventListener('click', ()=>{
  alert(`Applied price range: ${minPrice.textContent} — ${maxPrice.textContent}`);
});

resetBtn.addEventListener('click', ()=>{
  const max = Number(minRange.max);
  minRange.value = Math.floor(max * 0.25);
  maxRange.value = Math.floor(max * 0.75);
  updateUI();
});

// Populate the country selector from countries.js
function populateCountries(){
  if(!Array.isArray(countries)) return;
  countries.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c.code;
    opt.textContent = `${c.name} (${c.currency})`;
    countrySelect.appendChild(opt);
  });
  // choose a reasonable default: US
  const defaultIndex = countries.findIndex(c=> c.code === 'US');
  countrySelect.selectedIndex = defaultIndex >= 0 ? defaultIndex : 0;
  // initialize ranges for selected country
  const current = countries[countrySelect.selectedIndex];
  setRangeForCountry(current);
  updateUI();
}

countrySelect.addEventListener('change', ()=>{
  const c = countries.find(x=> x.code === countrySelect.value);
  if(!c) return;
  const prevMin = Number(minRange.value); const prevMax = Number(maxRange.value);
  setRangeForCountry(c);
  // try to preserve approximate proportion if possible
  const newMax = Number(minRange.max);
  // scale previous values proportionally
  const scaledMin = Math.floor((prevMin / (prevMax || 1)) * newMax * 0.25) || Math.floor(newMax * 0.25);
  const scaledMax = Math.floor((prevMax / (prevMax || 1)) * newMax * 0.75) || Math.floor(newMax * 0.75);
  minRange.value = clamp(scaledMin, 0, newMax);
  maxRange.value = clamp(scaledMax, 0, newMax);
  updateUI();
});

// initial population
populateCountries();

// Accessibility focus styles
[minRange, maxRange, countrySelect].forEach(el=>{
  el.addEventListener('focus', ()=> el.style.boxShadow = '0 6px 18px rgba(12,17,30,0.45)');
  el.addEventListener('blur', ()=> el.style.boxShadow = 'none');
});
