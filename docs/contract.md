# Channel performance contract

[Overview](../README.md) · [Rules](../rules.js)

## Most you will pay per new customer

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| $50 | $150 | $400 | 10 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "M-101",
  "in": "Search ads: $4,200 spent, 42 customers",
  "s": 4200,
  "n": 42,
  "ga": 42
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "M-101",
  "result": "done",
  "out": "Keep running, $100 per customer",
  "why": "At or below the $150 target"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
