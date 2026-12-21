# DOM Temperature Converter

A JavaScript demonstration project exploring different Document Object Model (DOM) selection and manipulation methods to calculate and render temperature conversions dynamically.

![DOM Temperature Converter Preview](./snapshot.png)

## DOM Manipulation Techniques

| Target         | Method                                  | Description                                                                                                                        |
| -------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Celsius**    | `document.getElementById("celcius")`    | Selects a single element directly using its unique `id` attribute.                                                                 |
| **Kelvin**     | `document.querySelector("p.kelvin")`    | Uses a CSS selector to match the first `<p>` element with class `kelvin`.                                                          |
| **Fahrenheit** | `document.getElementsByTagName("p")[3]` | Retrieves an `HTMLCollection` of all `<p>` tags and accesses the 4th element by zero-based index.                                  |
| **Reamur**     | `document.querySelectorAll("p")`        | Returns a static `NodeList` of all `<p>` elements, iterated with `.forEach()` to update the matching element based on its content. |

---

## Conversion Formulas

| Scale          | Formula                                      | Input ($40^\circ\text{C}$)                | Result              |
| -------------- | -------------------------------------------- | ----------------------------------------- | ------------------- |
| **Kelvin**     | $K = C + 273$                                | $40 + 273$                                | $313\text{ K}$      |
| **Reamur**     | $R = \frac{4}{5} \times C$                   | $\frac{4}{5} \times 40$                   | $32^\circ\text{R}$  |
| **Fahrenheit** | $F = \left(\frac{9}{5} \times C\right) + 32$ | $\left(\frac{9}{5} \times 40\right) + 32$ | $104^\circ\text{F}$ |

---
