import assert from "node:assert/strict";
import { test } from "node:test";
import { errorsOfStep, validate } from "./VALIDATION.ts";

test("alan başına ilk hata kalır ve mesaj değerle dolar", () => {
  const params = [
    {
      key: "name" as const,
      shape: [
        { type: "required" as const, message: "Zorunlu" },
        { type: "minimum" as const, value: 3, message: "En az {0}" },
      ],
    },
  ];
  assert.deepEqual(validate({ name: " " }, params), { name: "Zorunlu" });
  assert.deepEqual(validate({ name: "ab" }, params), { name: "En az 3" });
  assert.deepEqual(validate({ name: "abc" }, params), {});
});

test("biçim kuralları", () => {
  const run = (type: "phone" | "email" | "iban" | "account-number", value: string) =>
    "v" in validate({ v: value }, [{ key: "v", shape: [{ type, message: "x" }] }]);
  assert.equal(run("phone", "(532) 000 00 00"), false);
  assert.equal(run("phone", "12"), true);
  assert.equal(run("email", "a@b.co"), false);
  assert.equal(run("email", "a@b"), true);
  assert.equal(run("iban", `TR${"0 ".repeat(24)}`), false);
  assert.equal(run("account-number", ""), true);
});

test("tarih, sayı ve sıfır boş sayılmaz", () => {
  const required = [{ type: "required" as const, message: "x" }];
  assert.deepEqual(validate({ date: new Date(), count: 0 }, [{ key: "date", shape: required }, { key: "count", shape: required }]), {});
});

test("iç alan, dizi ve where", () => {
  const shape = [{ type: "required" as const, message: "x" }];
  assert.deepEqual(validate({ address: { home: {} } }, [{ key: "address", subkey: "home.city", shape }]), { city: "x" });
  assert.deepEqual(
    validate({ rows: [{ trackByValue: 7, name: "" }, { trackByValue: 8, name: "a" }] }, [{ key: "rows", subkey: "name", shape }]),
    { name_7: "x" },
  );
  assert.deepEqual(validate({ a: 1, b: 2 }, [{ key: "a", where: (data) => data.a < data.b, shape }]), { a: "x" });
});

test("adım hataları önekle ayrılır", () => {
  const shape = [{ type: "required" as const, message: "x" }];
  const errors = validate({ a: "", b: "" }, [{ key: "a", step: 1, shape }, { key: "b", step: 12, shape }]);
  assert.deepEqual(errors, { "1_a": "x", "12_b": "x" });
  assert.deepEqual(errorsOfStep(errors, 1), { a: "x" });
  assert.deepEqual(errorsOfStep(errors, 2), {});
});
