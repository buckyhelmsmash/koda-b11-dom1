# DOM Temperature Converter with Form

An interactive temperature converter built with vanilla JavaScript and HTML forms to practice form event handling, multi-scale temperature calculation, and dynamic DOM manipulation with conversion history tracking.

![DOM Temperature Converter Preview](./preview.gif)

## How It Works: Step-by-Step Process

### 1. Setting the Stage (Initialization)

When the page loads, the script prepares the interface by caching references to primary elements and pre-selecting **Fahrenheit** as the default target unit so the user can calculate right away:

```javascript
const unitTarget = document.getElementById("unit_target");
unitTarget.value = "fahrenheit";

const form = document.getElementById("temperature-converter");
const resultDisplay = document.getElementById("result");
const history = document.getElementById("history");
```

### 2. Intercepting User Submission

When the user enters a temperature and clicks **Convert**, the form fires a `submit` event. Calling `e.preventDefault()` halts the default browser reload, keeping application state intact. Form inputs are destructured directly from `e.target`:

```javascript
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { temp_origin, unit_origin, unit_target } = e.target;
  // ...
});
```

### 3. Routing & Calculating the Temperature

The script evaluates the source and target unit pairing, routing the input through specialized conversion formulas across Celsius, Fahrenheit, Reamur, and Kelvin, rounding the final value down with `Math.floor()`:

```javascript
const celsiusToFahrenheit = (c) => Math.floor((Number(c) * 9) / 5 + 32);
const celsiusToKelvin = (c) => Math.floor(Number(c) + 273.15);
const celsiusToReamur = (c) => Math.floor((Number(c) * 4) / 5);

let res = "";

if (unit_origin.value === "celcius") {
  if (unit_target.value === "fahrenheit")
    res = String(celsiusToFahrenheit(temp_origin.value));
  if (unit_target.value === "kelvin")
    res = String(celsiusToKelvin(temp_origin.value));
  if (unit_target.value === "reamur")
    res = String(celsiusToReamur(temp_origin.value));
}
// Handles other combinations (fahrenheit, reamur, kelvin)...
```

### 4. Displaying the Immediate Result

The computed result is immediately written into `#result` using `.textContent`, giving the user instant visual feedback on screen:

```javascript
resultDisplay.textContent = res;
```

### 5. Crafting & Appending the History Log

To record the calculation, the script uses a helper function (`createEl`) to instantiate `<span>` elements for each piece of data, nests them inside a new `<li>` element, and appends it to `<ul id="history">` without refreshing the page:

```javascript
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

const tempOrigin = createEl("span", {}, temp_origin.value + " ");
const unitOrigin = createEl("span", {}, unit_origin.value + " -> ");
const tempTarget = createEl("span", {}, res + " ");
const unitTarget = createEl("span", {}, unit_target.value);
const newList = createEl("li");

newList.append(tempOrigin, unitOrigin, tempTarget, unitTarget);
history.append(newList);
```

## Key Concepts & Implementation

- **Form Event Handling**: Captures the `submit` event on `<form id="temperature-converter">`, prevents standard browser reload with `e.preventDefault()`, and accesses form controls directly via `e.target`.
- **Multi-Scale Conversion**: Custom arrow functions covering bidirectional conversion between Celsius, Fahrenheit, Reamur, and Kelvin.
- **Dynamic Element Generation**: A reusable `createEl(tag, attrs, text)` helper that encapsulates `document.createElement()`, `setAttribute()`, and `textContent`.
- **DOM Insertion**: Uses `.append()` to update the live UI result and push conversion history items into `<ul id="history">`.
