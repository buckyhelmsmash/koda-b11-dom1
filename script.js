const unitTarget = document.getElementById("unit_target");
unitTarget.value = "fahrenheit";
const form = document.getElementById("temperature-converter");
const resultDisplay = document.getElementById("result");
const history = document.getElementById("history");

function createEl(tag, attrs = {}, text = "") {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  if (text) {
    el.textContent = text;
  }
  return el;
}

const celsiusToFahrenheit = (c) => Math.floor((Number(c) * 9) / 5 + 32);
const celsiusToKelvin = (c) => Math.floor(Number(c) + 273.15);
const celsiusToReamur = (c) => Math.floor((Number(c) * 4) / 5);

const fahrenheitToCelsius = (f) => Math.floor(((Number(f) - 32) * 5) / 9);
const fahrenheitToReamur = (f) => Math.floor(((Number(f) - 32) * 4) / 9);
const fahrenheitToKelvin = (f) =>
  Math.floor(((Number(f) - 32) * 5) / 9 + 273.15);

const reamurToCelsius = (r) => Math.floor((Number(r) * 5) / 4);
const reamurToFahrenheit = (r) => Math.floor((Number(r) * 9) / 4 + 32);
const reamurToKelvin = (r) => Math.floor((Number(r) * 5) / 4 + 273.15);

const kelvinToCelsius = (k) => Math.floor(Number(k) - 273.15);
const kelvinToReamur = (k) => Math.floor(((Number(k) - 273.15) * 4) / 5);
const kelvinToFahrenheit = (k) =>
  Math.floor(((Number(k) - 273.15) * 9) / 5 + 32);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { temp_origin, unit_origin, unit_target } = e.target;

  let res = "";

  if (unit_origin.value === "celcius") {
    if (unit_target.value === "fahrenheit")
      res = String(celsiusToFahrenheit(temp_origin.value));
    if (unit_target.value === "kelvin")
      res = String(celsiusToKelvin(temp_origin.value));
    if (unit_target.value === "reamur")
      res = String(celsiusToReamur(temp_origin.value));
  }

  if (unit_origin.value === "fahrenheit") {
    if (unit_target.value === "celcius")
      res = String(fahrenheitToCelsius(temp_origin.value));
    if (unit_target.value === "kelvin")
      res = String(fahrenheitToKelvin(temp_origin.value));
    if (unit_target.value === "reamur")
      res = String(fahrenheitToReamur(temp_origin.value));
  }

  if (unit_origin.value === "reamur") {
    if (unit_target.value === "celcius")
      res = String(reamurToCelsius(temp_origin.value));
    if (unit_target.value === "kelvin")
      res = String(reamurToKelvin(temp_origin.value));
    if (unit_target.value === "fahrenheit")
      res = String(reamurToFahrenheit(temp_origin.value));
  }

  if (unit_origin.value === "kelvin") {
    if (unit_target.value === "celcius")
      res = String(kelvinToCelsius(temp_origin.value));
    if (unit_target.value === "reamur")
      res = String(kelvinToReamur(temp_origin.value));
    if (unit_target.value === "fahrenheit")
      res = String(kelvinToFahrenheit(temp_origin.value));
  }
  console.log("result", res);

  resultDisplay.textContent = res;
  const tempOrigin = createEl("span", {}, temp_origin.value + " ");
  const unitOrigin = createEl("span", {}, unit_origin.value + " -> ");
  const tempTarget = createEl("span", {}, res + " ");
  const unitTarget = createEl("span", {}, unit_target.value);
  const newList = createEl("li");

  newList.append(tempOrigin, unitOrigin, tempTarget, unitTarget);
  history.append(newList);
});
