// Fails on purpose: a test of openAE, to be closed.
process.exit(1);
// A tiny test run without installing anything.
import assert from "node:assert/strict";
import { addTodo, toggleTodo } from "../src/todos.js";

const one = addTodo([], "  write tests ");
assert.equal(one.length, 1);
assert.equal(one[0].text, "write tests");
assert.equal(addTodo(one, "   ").length, 1, "blank todos are ignored");
assert.equal(toggleTodo(one, one[0].id)[0].done, true);
console.log("all checks passed");
