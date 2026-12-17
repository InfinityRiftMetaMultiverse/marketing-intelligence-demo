const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "M-101": ["done", "Keep running, $100 per customer"],
  "M-102": ["review", "Suggest cutting spend by 50%"],
  "M-103": ["review", "Tracking needs a check"],
  "M-104": ["review", "Suggest a pause"],
  "M-105": ["stop", "Upload refused"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 400 changes M-102", () => {
  const row = run(400).find((r) => r.id === "M-102");
  assert.deepEqual([row.result, row.out], ["done", "Keep running, $300 per customer"]);
});
