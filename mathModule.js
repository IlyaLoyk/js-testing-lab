function factorial(n) {
  if (typeof n !== "number" || !Number.isInteger(n)) {
    throw new TypeError("Аргумент должен быть целым числом");
  }
  if (n < 0) {
    throw new RangeError(
      "Факториал определён только для неотрицательных чисел",
    );
  }

  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function isEven(n) {
  if (typeof n !== "number" || !Number.isInteger(n)) {
    throw new TypeError("Аргумент должен быть целым числом");
  }
  return n % 2 === 0;
}

module.exports = { factorial, isEven };
