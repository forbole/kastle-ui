// Run: node --test src/components/protections/CountdownRing/CountdownRing.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_TAP, flatten, render, tapBox, touchableFor } from "../tapTargetHarness.mjs";

const { CountdownRing } = await import("./CountdownRing.tsx");

test("countdown ring ⓘ label row is ≥44×44 for any label text", () => {
  const onPressInfo = () => {};
  const root = render(CountdownRing, { time: "2d:23h:59m", label: "Funds leave in", onPressInfo });
  const tap = touchableFor(root, onPressInfo);
  const row = tap.children[0];
  const info = row.children.find((c) => c.type === "Info");

  // Lower bound without text: the XS label has auto line height and an
  // unmeasurable width, so count only the ⓘ (12) and the row gap (4).
  const content = {
    width: info.props.size + flatten(row.props.style).gap,
    height: info.props.size,
  };
  const box = tapBox(tap, content);
  assert.ok(box.width >= MIN_TAP, `width lower bound ${box.width}`);
  assert.ok(box.height >= MIN_TAP, `height lower bound ${box.height}`);
});
