const esPrimo = require("./sum");

test("7 es un número primo", () => {
  expect(esPrimo(7)).toBe(true);
});

test("10 NO es un número primo", () => {
  expect(esPrimo(10)).toBe(false);
});

test("1 NO es un número primo", () => {
  expect(esPrimo(1)).toBe(false);
});
