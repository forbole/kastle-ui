// Run: node --test src/components/protections/VaultListScreen/VaultListScreen.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MIN_TAP,
  flatten,
  padding,
  render,
  slop,
  tapBox,
  touchableWithIcon,
} from "../tapTargetHarness.mjs";

const { VaultListScreen } = await import("./VaultListScreen.tsx");

for (const hidden of [false, true]) {
  test(`balance eye toggle (${hidden ? "Eye" : "EyeOff"}) is ≥44×44 inside the screen's top edge`, () => {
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

    // In the app the screen is the first child of an unpadded ScrollView, which
    // drops touches above the screen's top edge. Icon top = balance top pad +
    // the centring offset of the 20pt icon in the label-height row.
    const row = eye.parent;
    const label = row.children.find((c) => c.type === "Text");
    const lineHeight = flatten(label.props.style).lineHeight;
    const iconTop = padding(row.parent).top + (lineHeight - icon.props.size) / 2;
    const s = slop(eye);
    assert.ok(s.top <= iconTop, `top slop ${s.top} > icon top ${iconTop}: target leaves the screen`);
    // Same shape as the backup copy icon: smaller top, the extra goes bottom.
    assert.ok(s.top < s.bottom, `top slop ${s.top} not < bottom ${s.bottom}`);
  });
}
