# DOM Temperature Converter with jQuery

An interactive temperature converter rebuilt with **jQuery**, replacing the previous vanilla DOM scripting. The exercise focuses on translating native DOM APIs (`getElementById`, `addEventListener`, `createElement`, `append`) into their jQuery equivalents (`$()`, `.on()`, `.val()`, `.text()`, `.empty()`, `.appendTo()`), while keeping form validation, multi-scale conversion, and conversion history intact.

![DOM Temperature Converter Preview](./preview.gif)

## Project Structure

| File               | Role                                                                  |
| ------------------ | --------------------------------------------------------------------- |
| `index.html`       | Markup + jQuery 4.1.0 loaded from CDN (with SRI `integrity` hash)     |
| `script-util.js`   | Pure conversion functions shared across implementations (no DOM code) |
| `script-jquery.js` | Active jQuery implementation of all DOM interaction                   |
| `script.js`        | Original vanilla JS implementation, kept for comparison               |

## Vanilla JS → jQuery Translation

| Purpose                | Vanilla JS                                       | jQuery                                    |
| ---------------------- | ------------------------------------------------ | ----------------------------------------- |
| Select element         | `document.getElementById("result")`              | `$("#result")`                            |
| Read/write input value | `select.value` / `select.value = x`              | `.val()` / `.val(x)`                      |
| Attach event           | `el.addEventListener("keydown", fn)`             | `$el.on("keydown", fn)`                   |
| Multi-element binding  | `[a, b].forEach(el => el.addEventListener(...))` | `$("#unit_origin, #unit_target").on(...)` |
| Set text               | `el.textContent = res`                           | `$el.text(res)`                           |
| Clear children         | `el.replaceChildren()`                           | `$el.empty()`                             |
| Create element         | `document.createElement("li")`                   | `$("<li>")`                               |
| Create with text       | helper `createEl(tag, attrs, text)`              | `$("<span>", { text: "..." })`            |
| Insert node            | `parent.append(child)`                           | `child.appendTo(parent)`                  |

## How It Works: Step-by-Step Process

### 1. Guarding Numeric Input (`.on("keydown")`)

The keydown filter migrates from `addEventListener` to jQuery's `.on()`. Navigation/editing keys pass through via an `ALLOWED_KEYS` set, while any character outside digits, minus, or decimal point is blocked:

```javascript
const tempOrigin = $("#tempOrigin");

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
```

### 2. Reactive Select Validation with State Rollback

Instead of looping over elements to bind listeners individually, a single grouped selector `$("#unit_origin, #unit_target")` binds both dropdowns at once. Inside the handler, `$(this)` wraps the changed element, `.val()` reads and restores values, and `prevUnitValues` rolls back any selection that duplicates the other unit:

```javascript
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

  if (unitOrigin.val() === unitTarget.val()) {
    window.alert("Origin and target units cannot be the same.");
    $current.val(prevUnitValues[key]);
    return;
  }

  prevUnitValues[key] = $current.val();
});
```

### 3. Intercepting Submit & Reading Form Data

The submit handler binds through `form.on("submit", ...)`. `FormData` stays native — jQuery wraps DOM interaction, not browser APIs — reading fields from `e.currentTarget`, with a final same-unit guard before calculating:

```javascript
const form = $("#temperature-converter");

form.on("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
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

### 4. Calculating with Shared Utility Functions

The conversion math was extracted into `script-util.js` — pure functions with no DOM dependency, reused unchanged by both the vanilla and jQuery versions. Results are rounded to two decimal places via `round2`:

```javascript
// script-util.js
const round2 = (num) => Number(num.toFixed(2));

const celsiusToFahrenheit = (c) => round2((Number(c) * 9) / 5 + 32);
const celsiusToKelvin = (c) => round2(Number(c) + 273.15);
const celsiusToReamur = (c) => round2((Number(c) * 4) / 5);
// ...plus fahrenheit/reamur/kelvin source conversions
```

### 5. Rendering Result & History the jQuery Way

`.text(res)` replaces `textContent`, `.empty()` replaces `replaceChildren()`, and the custom `createEl` helper disappears entirely — jQuery's `$("<span>", { text: ... })` creates elements with content in one call, chained with `.appendTo()`:

```javascript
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
```

## Key Concepts & Implementation

- **jQuery Selection & Events**: `$()` selectors and `.on()` replace `getElementById`/`addEventListener`; grouped selectors bind multiple elements in one call.
- **Value & Text APIs**: `.val()` for form controls and `.text()` for content, replacing direct property assignment.
- **Element Factory Syntax**: `$("<tag>", { text: ... })` + `.appendTo()` eliminates the hand-rolled `createEl` helper.
- **State Rollback Validation**: `change` handlers restore `prevUnitValues` when origin and target units collide.
- **Separation of Concerns**: DOM-free conversion utilities live in `script-util.js`, shared by both implementations.
- **CDN with SRI**: jQuery 4.1.0 loaded with an `integrity` hash and `crossorigin="anonymous"`; app scripts use `defer` to run after parsing.
