const tempOrigin = document.getElementById("temp_origin");
const ALLOWED_KEYS = new Set([
  "Backspace",
  "Delete",
  "Tab",
  "Enter",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
]);
tempOrigin.addEventListener("keydown", (evt) => {
  if (ALLOWED_KEYS.has(evt.key) || evt.ctrlKey || evt.metaKey) {
    return;
  }

  // Allow digits (0–9), minus sign (-), and decimal point (.)
  if (!/^[\d.-]$/.test(evt.key)) {
    evt.preventDefault();
  }
});

const unitTarget = document.getElementById("unit_target");
unitTarget.value = "fahrenheit";

const unitOrigin = document.getElementById("unit_origin");

let prevUnitValues = {
  unit_origin: unitOrigin.value,
  unit_target: unitTarget.value,
};

[unitOrigin, unitTarget].forEach((select) => {
  select.addEventListener("change", (e) => {
    const current = e.currentTarget;

    if (unitOrigin.value === unitTarget.value) {
      window.alert("Origin and target units cannot be the same.");
      current.value = prevUnitValues[current.name];
      return;
    }

    prevUnitValues[current.name] = current.value;
  });
});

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

const round2 = (num) => Number(num.toFixed(2));

const celsiusToFahrenheit = (c) => round2((Number(c) * 9) / 5 + 32);
const celsiusToKelvin = (c) => round2(Number(c) + 273.15);
const celsiusToReamur = (c) => round2((Number(c) * 4) / 5);

const fahrenheitToCelsius = (f) => round2(((Number(f) - 32) * 5) / 9);
const fahrenheitToReamur = (f) => round2(((Number(f) - 32) * 4) / 9);
const fahrenheitToKelvin = (f) => round2(((Number(f) - 32) * 5) / 9 + 273.15);

const reamurToCelsius = (r) => round2((Number(r) * 5) / 4);
const reamurToFahrenheit = (r) => round2((Number(r) * 9) / 4 + 32);
const reamurToKelvin = (r) => round2((Number(r) * 5) / 4 + 273.15);

const kelvinToCelsius = (k) => round2(Number(k) - 273.15);
const kelvinToReamur = (k) => round2(((Number(k) - 273.15) * 4) / 5);
const kelvinToFahrenheit = (k) => round2(((Number(k) - 273.15) * 9) / 5 + 32);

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
  console.log(historyData, historyData.length);
  historyData.push({ ...Object.fromEntries(formData), temp_target: res });

  history.replaceChildren();
  for (const h of historyData) {
    console.log("h", h);
    const tempOriginRes = createEl("span", {}, h.temp_origin + " ");
    const unitOriginRes = createEl("span", {}, h.unit_origin + " -> ");
    const tempTargetRes = createEl("span", {}, h.temp_target + " ");
    const unitTargetRes = createEl("span", {}, h.unit_target);
    const newList = createEl("li");

    newList.append(tempOriginRes, unitOriginRes, tempTargetRes, unitTargetRes);
    history.append(newList);
  }
});
