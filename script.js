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

const historyData = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const tempOrigin = formData.get("temp_origin");
  const unitOrigin = formData.get("unit_origin");
  const unitTarget = formData.get("unit_target");

  let res = "";

  if (unitTarget === unitOrigin) {
    window.alert(
      `'Scuse me? who's converting ${unitOrigin.toUpperCase()} to ${unitTarget.toUpperCase()}`,
    );
    // break the process bellow
    return;
  }

  if (unitOrigin === "celcius") {
    if (unitTarget === "fahrenheit")
      res = String(celsiusToFahrenheit(tempOrigin));
    if (unitTarget === "kelvin") res = String(celsiusToKelvin(tempOrigin));
    if (unitTarget === "reamur") res = String(celsiusToReamur(tempOrigin));
  } else if (unitOrigin === "fahrenheit") {
    if (unitTarget === "celcius") res = String(fahrenheitToCelsius(tempOrigin));
    if (unitTarget === "kelvin") res = String(fahrenheitToKelvin(tempOrigin));
    if (unitTarget === "reamur") res = String(fahrenheitToReamur(tempOrigin));
  } else if (unitOrigin === "reamur") {
    if (unitTarget === "celcius") res = String(reamurToCelsius(tempOrigin));
    if (unitTarget === "kelvin") res = String(reamurToKelvin(tempOrigin));
    if (unitTarget === "fahrenheit")
      res = String(reamurToFahrenheit(tempOrigin));
  } else if (unitOrigin === "kelvin") {
    if (unitTarget === "celcius") res = String(kelvinToCelsius(tempOrigin));
    if (unitTarget === "reamur") res = String(kelvinToReamur(tempOrigin));
    if (unitTarget === "fahrenheit")
      res = String(kelvinToFahrenheit(tempOrigin));
  }
  console.log("result", res);

  resultDisplay.textContent = res;

  historyData.push(formData.entries());

  for (const h of historyData) {
    console.log("h", h[0], h[1]);
  }
  const tempOriginRes = createEl("span", {}, tempOrigin + " ");
  const unitOriginRes = createEl("span", {}, unitOrigin + " -> ");
  const tempTargetRes = createEl("span", {}, res + " ");
  const unitTargetRes = createEl("span", {}, unitTarget);
  const newList = createEl("li");

  newList.append(tempOriginRes, unitOriginRes, tempTargetRes, unitTargetRes);
  history.append(newList);
});
