import assert from "node:assert/strict";
import { add } from "./math.js";

assert.equal(add(2, 2), 4, "add(2, 2) should be 4");
assert.equal(add(-1, 1), 0, "add(-1, 1) should be 0");
console.log("all tests passed");
