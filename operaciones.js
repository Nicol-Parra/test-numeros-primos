function esPrimo(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function contarPrimos(hasta) {
  let contador = 0;
  for (let i = 2; i <= hasta; i++) {
    if (esPrimo(i)) contador++;
  }
  return contador;
}

function siguientePrimo(n) {
  let num = n + 1;
  while (!esPrimo(num)) {
    num++;
  }
  return num;
}

module.exports = { esPrimo, contarPrimos, siguientePrimo };
