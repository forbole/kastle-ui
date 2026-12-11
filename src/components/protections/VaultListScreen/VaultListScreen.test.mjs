// Run: node --test src/components/protections/VaultListScreen/VaultListScreen.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_TAP, render, tapBox, touchableWithIcon } from "../tapTargetHarness.mjs";

const { VaultListScreen } = await import("./VaultListScreen.tsx");

for (const hidden of [false, true]) {
  test(`balance eye toggle (${hidden ? "Eye" : "EyeOff"}) is ≥44×44`, () => {
    const root = render(VaultListScreen, {
      vaults: [],
      totalLabel: "Total balance",
      totalAmount: "$1.00",
      defaultBalanceHidden: hidden,
    });
    const eye = touchableWithIcon(root, "Eye", "EyeOff");
    const icon = eye.children.find((c) => c.type === "Eye" || c.type === "EyeOff");

    // Drawn size unchanged: a bare 20pt icon, no padding on the touchable.
    assert.equal(icon.props.size, 20);
    assert.equal(eye.props.style, undefined);

    const box = tapBox(eye, { width: icon.props.size, height: icon.props.size });
    assert.ok(box.width >= MIN_TAP, `width ${box.width}`);
    assert.ok(box.height >= MIN_TAP, `height ${box.height}`);
  });
}
