# DOM Temperature Converter with Form

An interactive temperature converter built with vanilla JavaScript and HTML forms to practice input filtering, reactive select validation with state rollback, form event handling, multi-scale temperature calculation, and dynamic DOM manipulation with conversion history tracking.

![DOM Temperature Converter Preview](./preview.gif)

## How It Works: Step-by-Step Process

### 1. Guarding Numeric Input (Keydown Validation)

A `keydown` listener intercepts key presses on `input#temp_origin`, permitting navigation/editing keys (via an `ALLOWED_KEYS` set or keyboard shortcuts) while blocking any character outside digits, a minus sign, or a decimal point:

```javascript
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
```

### 2. Initialization & Reactive Select Validation (State Rollback)

When the page loads, the target unit is defaulted to **Fahrenheit** and initial values are stored in `prevUnitValues`. A `change` listener is attached to both dropdowns (`unit_origin` and `unit_target`). If a user selects identical units, an alert is shown and the selection immediately rolls back to its previous valid value:

```javascript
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
```

### 3. Intercepting Submit & Reading Form Data

When the user clicks **Convert**, the form fires a `submit` event. Calling `e.preventDefault()` halts the default browser reload. Form values are extracted using modern `FormData`, backed by a final guard check before proceeding:

```javascript
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const tempOrigin = formData.get("temp_origin");
  const unitOrigin = formData.get("unit_origin");
  const unitTarget = formData.get("unit_target");

  if (unitTarget === unitOrigin) {
    window.alert(
      `'Scuse me? who's converting ${unitOrigin.toUpperCase()} to ${unitTarget.toUpperCase()}`,
    );
    return;
  }
  // ...
});
```

### 4. Calculating with Two-Decimal Precision

The input temperature is routed to conversion formulas across Celsius, Fahrenheit, Reamur, and Kelvin. Results are rounded to two decimal places using a `round2` helper (`num.toFixed(2)`):

```javascript
const round2 = (num) => Number(num.toFixed(2));

const celsiusToFahrenheit = (c) => round2((Number(c) * 9) / 5 + 32);
const celsiusToKelvin = (c) => round2(Number(c) + 273.15);
const celsiusToReamur = (c) => round2((Number(c) * 4) / 5);

let res = "";

if (unitOrigin === "celcius") {
  if (unitTarget === "fahrenheit")
    res = String(celsiusToFahrenheit(tempOrigin));
  if (unitTarget === "kelvin") res = String(celsiusToKelvin(tempOrigin));
  if (unitTarget === "reamur") res = String(celsiusToReamur(tempOrigin));
}
// Handles other source scales (fahrenheit, reamur, kelvin)...
```

### 5. Displaying Result & State-Driven History Re-render

Once computed, the result text is written to `#result`. The calculation is stored in the `historyData` state array using `Object.fromEntries(formData)`. The UI is cleared with `history.replaceChildren()` and rebuilt from the updated state array:

```javascript
resultDisplay.textContent = res;
historyData.push({ ...Object.fromEntries(formData), temp_target: res });

history.replaceChildren();
for (const h of historyData) {
  const tempOriginRes = createEl("span", {}, h.temp_origin + " ");
  const unitOriginRes = createEl("span", {}, h.unit_origin + " -> ");
  const tempTargetRes = createEl("span", {}, h.temp_target + " ");
  const unitTargetRes = createEl("span", {}, h.unit_target);
  const newList = createEl("li");

  newList.append(tempOriginRes, unitOriginRes, tempTargetRes, unitTargetRes);
  history.append(newList);
}
```

## Key Concepts & Implementation

- **Input Filtering (`keydown`)**: Restricts keyboard events to numbers, negative signs, decimals, and navigation keys using a `Set` lookup and regex validation.
- **Reactive Select Validation & Rollback**: Attaches `change` listeners across dropdown controls, validating distinct units and restoring previous selections (`prevUnitValues`) upon conflict.
- **Form Data Management (`FormData`)**: Extracts form field values and converts them into structured objects with `Object.fromEntries()`.
- **Precision Math**: Two-decimal rounding precision using `Number(num.toFixed(2))` across all 4 temperature scales.
- **State-Driven DOM Updates**: Manages conversion logs in an in-memory `historyData` array and syncs the UI using `replaceChildren()`, `createElement()`, and `.append()`.
