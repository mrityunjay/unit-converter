// Base units: metre, gram, celsius
const units = {
  length: { Metre: 1, Kilometre: 1000, Centimetre: 0.01, Mile: 1609.34, Foot: 0.3048, Inch: 0.0254 },
  weight: { Gram: 1, Kilogram: 1000, Pound: 453.592, Ounce: 28.3495, Tonne: 1e6 },
  temp: { Celsius: "c", Fahrenheit: "f", Kelvin: "k" },
};

const categoryEl = document.getElementById("category");
const fromEl = document.getElementById("from");
const toEl = document.getElementById("to");

function populate() {
  const cat = categoryEl.value;
  const keys = Object.keys(units[cat]);
  fromEl.innerHTML = keys.map((k) => `<option>${k}</option>`).join("");
  toEl.innerHTML = keys.map((k) => `<option>${k}</option>`).join("");
  if (keys.length > 1) toEl.selectedIndex = 1;
}

function toCelsius(v, unit) {
  if (unit === "Celsius") return v;
  if (unit === "Fahrenheit") return (v - 32) * (5 / 9);
  return v - 273.15;
}

function fromCelsius(v, unit) {
  if (unit === "Celsius") return v;
  if (unit === "Fahrenheit") return v * (9 / 5) + 32;
  return v + 273.15;
}

function convert() {
  const cat = categoryEl.value;
  const value = parseFloat(document.getElementById("value").value) || 0;
  const from = fromEl.value;
  const to = toEl.value;

  let result;
  if (cat === "temp") {
    result = fromCelsius(toCelsius(value, from), to);
  } else {
    const base = value * units[cat][from];
    result = base / units[cat][to];
  }

  document.getElementById("output").textContent =
    Number(result.toFixed(4)) + " " + to;
  document.getElementById("result").hidden = false;
}

categoryEl.addEventListener("change", populate);
document.getElementById("calc").addEventListener("click", convert);
populate();
