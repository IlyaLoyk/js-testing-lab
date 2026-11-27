const assert = require("assert");
const { factorial, isEven } = require("../mathModule");

describe("Тестирование модуля mathModule", function () {
  describe("factorial()", function () {
    it("должен корректно вычислять факториал для 0, 1 и 5", function () {
      assert.strictEqual(factorial(0), 1);
      assert.strictEqual(factorial(1), 1);
      assert.strictEqual(factorial(5), 120);
      assert.strictEqual(factorial(3), 6);
    });

    it("должен выбрасывать RangeError для отрицательных чисел", function () {
      assert.throws(() => factorial(-3), RangeError);
    });

    it("должен выбрасывать TypeError для нецелых чисел и строк", function () {
      assert.throws(() => factorial(2.5), TypeError);
      assert.throws(() => factorial("5"), TypeError);
    });
  });

  describe("isEven()", function () {
    it("должен возвращать true для чётных чисел", function () {
      assert.strictEqual(isEven(2), true);
      assert.strictEqual(isEven(0), true);
      assert.strictEqual(isEven(-6), true);
    });

    it("должен возвращать false для нечётных чисел", function () {
      assert.strictEqual(isEven(3), false);
      assert.strictEqual(isEven(-7), false);
    });

    it("должен выбрасывать TypeError при некорректном типе аргумента", function () {
      assert.throws(() => isEven("4"), TypeError);
    });
  });
});
