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
