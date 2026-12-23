import assert from "node:assert/strict";
import { test } from "node:test";
import { CONTACT_EMAIL } from "./contact.js";

test("the contact e-mail is a single, valid address", () => {
  assert.match(CONTACT_EMAIL, /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
});
