const test = require("node:test");
const assert = require("node:assert");
const { findFinePrint } = require("./detector.js");

const labels = (text) => findFinePrint(text).map((r) => r.label);

test("finds each type of fine print", () => {
  assert.deepEqual(labels("Your plan automatically renews each month."), ["Auto-renewal"]);
  assert.deepEqual(labels("After your free trial ends, you will be charged $12.99."), ["Free trial turns paid"]);
  assert.deepEqual(labels("A $5 processing fee applies."), ["Extra fee"]);
  assert.deepEqual(labels("You must call us to cancel."), ["Hard to cancel or refund"]);
  assert.deepEqual(labels("Prices may change at any time."), ["Price can change"]);
});

test("ignores normal text", () => {
  assert.deepEqual(labels("Welcome! Read our blog. Free shipping on all orders."), []);
});

test("does not repeat the same sentence", () => {
  assert.equal(labels("All sales are non-refundable.\nAll sales are non-refundable.").length, 1);
});

test("handles an empty page", () => {
  assert.deepEqual(findFinePrint(""), []);
});
