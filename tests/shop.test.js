import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchProducts, fetchProductById } from "../src/api/client.js";
import { calculateTotals } from "../src/utils/calculations.js";
import { validatePriceRange, validateEmail, validatePhone } from "../src/utils/validators.js";

test("Цена допускает пустые границы и одинаковые значения", () => {
  for (const [min, max] of [["", ""], ["10", ""], ["", "10"], ["42", "42"]]) {
    assert.equal(validatePriceRange(min, max), "");
  }
  for (const [min, max] of [["1", "0"], ["-1", ""], ["", "-1"], ["abc", ""]]) {
    assert.ok(validatePriceRange(min, max));
  }
});

test("НДС 20% начисляется после скидки, порог скидки строгий", () => {
  assert.deepEqual(calculateTotals([{ price: 25000, quantity: 2 }]), {
    subtotal: 50000, discount: 0, vat: 10000, total: 60000,
  });
  assert.deepEqual(calculateTotals([{ price: 5490, quantity: 1 }, { price: 24990, quantity: 2 }]), {
    subtotal: 55470, discount: 2773.5, vat: 10539.3, total: 63235.8,
  });
});

test("Валидация контактов", () => {
  assert.ok(validateEmail("user@"));
  assert.equal(validateEmail("user@example.com"), "");
  assert.ok(validatePhone("123"));
  assert.equal(validatePhone("+7 (900) 000-00-00"), "");
});

test("Отмена загрузки каталога и карточки через AbortSignal", async () => {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const request = fetchProducts(options);
  controller.abort();
  await assert.rejects(request, { name: "AbortError" });
  await assert.rejects(fetchProductById(1, options), { name: "AbortError" });
});

test("Поиск без учёта регистра и ошибка неизвестного товара", async () => {
  const products = await fetchProducts({ search: "  SoNy " });
  assert.deepEqual(products.map((p) => p.id), [1]);
  await assert.rejects(fetchProductById(999), /Товар не найден/);
});
