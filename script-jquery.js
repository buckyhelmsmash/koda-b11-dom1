const tempOrigin = $("#temp_origin");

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
tempOrigin.on("keydown", (evt) => {
  if (ALLOWED_KEYS.has(evt.key) || evt.ctrlKey || evt.metaKey) {
    return;
  }

  // Allow digits (0–9), minus sign (-), and decimal point (.)
  if (!/^[\d.-]$/.test(evt.key)) {
    evt.preventDefault();
  }
});

const unitTarget = $("#unit_target");
unitTarget.val("fahrenheit");

const unitOrigin = $("#unit_origin");

let prevUnitValues = {
  unit_origin: unitOrigin.val(),
  unit_target: unitTarget.val(),
};

$("#unit_origin, #unit_target").on("change", function () {
  const $current = $(this);
  const key = this.id;
  console.log(key);

  if (unitOrigin.val() === unitTarget.val()) {
    window.alert("Origin and target units cannot be the same.");
    $current.val(prevUnitValues[key]);
    return;
  }

  prevUnitValues[key] = $current.val();
});

const form = $("#temperature-converter");
const resultDisplay = $("#result");
const history = $("#history");

const historyData = [];

form.on("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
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

  resultDisplay.text(res);

  historyData.push({ ...Object.fromEntries(formData), temp_target: res });

  history.empty();
  for (const h of historyData) {
    const newList = $("<li>");
    $("<span>", { text: h.temp_origin + " " }).appendTo(newList);
    $("<span>", { text: h.unit_origin + " 👉️ " }).appendTo(newList);
    $("<span>", { text: h.temp_target + " " }).appendTo(newList);
    $("<span>", { text: h.unit_target }).appendTo(newList);

    newList.appendTo(history);
  }
});
