// Run: node --test src/components/protections/ProtectionTypeCard/ProtectionTypeCard.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_TAP, flatten, render, slop, touchableFor } from "../tapTargetHarness.mjs";

const { ProtectionTypeCard } = await import("./ProtectionTypeCard.tsx");

const onPressCta = () => {};
const onFindVault = () => {};
const root = render(ProtectionTypeCard, {
  title: "Vault",
  description: "Move funds to a vault you control.",
  ctaLabel: "Set up",
  onPressCta,
  onFindVault,
});
const cta = touchableFor(root, onPressCta);
const ctaStyle = flatten(cta.props.style);
const pill = cta.children.find((c) => c.type === "View");
const pillHeight = flatten(pill.props.style).height;
const card = root.children[0];
const cardGap = flatten(card.props.style).gap;

test("hub Set up: the pressable itself is ≥44 high, pill still draws 36", () => {
  assert.equal(pillHeight, 36);
  const pressable =
    pillHeight + (ctaStyle.paddingTop ?? 0) + (ctaStyle.paddingBottom ?? 0);
  assert.ok(pressable >= MIN_TAP, `pressable height ${pressable}`);
  assert.equal(cta.props.hitSlop, undefined, "height comes from padding, not hitSlop");
  // Width: the pressable is a stretched child of the card (no width/alignSelf),
  // so it spans the card — not measurable here; see Storybook check.
  assert.equal(ctaStyle.width, undefined);
  assert.equal(ctaStyle.alignSelf, undefined);
});

test("hub Set up: card layout footprint unchanged (padding cancelled by margin)", () => {
  const footprint =
    pillHeight +
    (ctaStyle.paddingTop ?? 0) + (ctaStyle.paddingBottom ?? 0) +
    (ctaStyle.marginTop ?? 0) + (ctaStyle.marginBottom ?? 0);
  assert.equal(footprint, pillHeight);
});

test("hub Set up does not overlap the Find-it-now row's hit area below", () => {
  const find = touchableFor(root, onFindVault);
  const ctaGrowsDown = (ctaStyle.paddingBottom ?? 0) + slop(cta).bottom;
  const ctaGrowsUp = ctaStyle.paddingTop ?? 0;
  assert.ok(ctaGrowsDown + slop(find).top <= cardGap, "Set up / Find it now overlap");
  assert.ok(ctaGrowsUp <= cardGap, "Set up grows past the gap above it");
});
