const { esPrimo, contarPrimos, siguientePrimo } = require("./operaciones");

test("5 es primo", () => {
  expect(esPrimo(5)).toBe(true);
});

test("9 no es primo", () => {
  expect(esPrimo(9)).toBe(false);
});

test("cantidad de primos hasta 10 es 4", () => {
  expect(contarPrimos(10)).toBe(4); // 2,3,5,7
});

test("el siguiente primo después de 10 es 11", () => {
  expect(siguientePrimo(10)).toBe(11);
});
