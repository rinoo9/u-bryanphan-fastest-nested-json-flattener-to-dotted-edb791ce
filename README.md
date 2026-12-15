# Fastest Nested JSON Flattener to Dotted CSV

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rinoo9/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rinoo9/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

An entry for the [make.fun](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce) bounty
"Fastest Nested JSON Flattener to Dotted CSV".

`main.ts` runs on Node.js 22 with the standard library only. It reads the
single JSON file in `/input` (an array of objects), flattens nested plain
objects into dotted column names (`user.name`, `a.b.c`), keeps arrays as
compact JSON text, writes `null` and missing fields as empty cells, sorts
every column name lexicographically for the header, preserves the input row
order, and quotes exactly the fields that hold a comma, a double quote, a
line feed or a carriage return. The CSV table is written to `/output` with
LF line ends.

The implementation favours speed: one `JSON.parse`, null-prototype objects
as its maps (so `__proto__` and `constructor` are ordinary column names),
CSV quoting decided once while flattening, and the output assembled with
array joins.
