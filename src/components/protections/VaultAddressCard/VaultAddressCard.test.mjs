// Run: node --test src/components/protections/VaultAddressCard/VaultAddressCard.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_TAP, padding, render, slop, tapBox, touchableFor } from "../tapTargetHarness.mjs";

const { VaultAddressCard } = await import("./VaultAddressCard.tsx");

const onPressCopy = () => {};
const root = render(VaultAddressCard, { address: "kaspa:qypq…7x2c", onPressCopy });
const copy = touchableFor(root, onPressCopy);
const icon = copy.children.find((c) => c.type === "Copy");

test("backup-card copy icon is ≥44×44", () => {
  assert.equal(icon.props.size, 16);
  const box = tapBox(copy, { width: icon.props.size, height: icon.props.size });
  assert.ok(box.width >= MIN_TAP, `width ${box.width}`);
  assert.ok(box.height >= MIN_TAP, `height ${box.height}`);
});

test("backup-card copy slop stays inside the box's own padding (top / right)", () => {
  // The icon sits top-right of the box; top and right slop must not leave it.
  const box = padding(copy.parent);
  assert.ok(slop(copy).top <= box.top, `top slop ${slop(copy).top} > box pad ${box.top}`);
  assert.ok(slop(copy).right <= box.right, `right slop ${slop(copy).right} > box pad ${box.right}`);
});
