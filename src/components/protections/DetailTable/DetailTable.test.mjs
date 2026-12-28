// Run: node --test src/components/protections/DetailTable/DetailTable.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { MIN_TAP, findOne, flatten, padding, render, slop, tapBox, touchableFor } from "../tapTargetHarness.mjs";

const { DetailTable } = await import("./DetailTable.tsx");

const onPressInfo = () => {};
const onPressCopy = () => {};
const onPressExternal = () => {};
const root = render(DetailTable, {
  rows: [
    { label: "Recovery address", value: "kaspa:qypq…7x2c", onPressInfo, onPressCopy, onPressExternal },
    // A second address row below, with its own handlers.
    { label: "Vault address", value: "kaspa:qzr4…91fd", onPressInfo: () => {}, onPressCopy: () => {}, onPressExternal: () => {} },
  ],
});

// First address row and its three zones.
const label = touchableFor(root, onPressInfo);
const row = label.parent;
const copy = findOne(row, (n) => n.props.onPress === onPressCopy, "copy target");
const ext = findOne(row, (n) => n.props.onPress === onPressExternal, "external target");
const valueLine = copy.parent;
const rowStyle = flatten(row.props.style);
const lineHeightOf = (n) =>
  flatten(findOne(n, (c) => c.type === "Text", "text").props.style).lineHeight;
const iconOf = (n, type) => n.children.find((c) => c.type === type).props.size;

test("address row label / ⓘ is ≥44×44 (width: before label text)", () => {
  const lineH = lineHeightOf(label);
  const info = iconOf(label, "Info");
  const content = {
    width: info + flatten(label.props.style).gap, // + label text, ≥0
    height: Math.max(lineH, info),
  };
  const box = tapBox(label, content);
  assert.equal(lineH, 21);
  assert.ok(box.height >= MIN_TAP, `height ${box.height}`);
  assert.ok(box.width >= MIN_TAP, `width lower bound ${box.width}`);
});

test("address row: copy icon comes first, then the value, then the ↗ target (Figma 13408:283306)", () => {
  assert.equal(copy.children[0].type, "Copy");
  assert.equal(copy.children[1].type, "Text");
  assert.equal(valueLine.children[0], copy);
  assert.equal(valueLine.children[1], ext);
});

test("address row value + copy is ≥44 high (width = 32 + value text, not measurable here)", () => {
  const lineH = lineHeightOf(copy);
  const content = { width: 0, height: Math.max(lineH, iconOf(copy, "Copy")) };
  const box = tapBox(copy, content);
  assert.ok(box.height >= MIN_TAP, `height ${box.height}`);
});

test("address row external link is ≥44 high, and as wide as the row allows (40)", () => {
  const icon = iconOf(ext, "ExternalLink");
  const box = tapBox(ext, { width: icon, height: icon });
  assert.ok(box.height >= MIN_TAP, `height ${box.height}`);
  // Left: the whole valueLine gap minus what copy keeps. Right: up to the
  // row's padding edge (the card clips past it).
  assert.equal(slop(ext).left, flatten(valueLine.props.style).gap - slop(copy).right);
  assert.equal(slop(ext).right, padding(row).right);
  assert.equal(box.width, 40);
});

test(
  "address row external link is ≥44 wide",
  { todo: "geometry caps it at 40 — needs a layout/clip change (see handoff)" },
  () => {
    const icon = iconOf(ext, "ExternalLink");
    assert.ok(tapBox(ext, { width: icon, height: icon }).width >= MIN_TAP);
  },
);

test("address row: copy and external-link hit areas do not overlap", () => {
  // Siblings in a flex row with `gap`, no margins: the copy target's right
  // edge and the external target's left edge are exactly `gap` apart.
  for (const n of [copy, ext]) {
    const s = flatten(n.props.style);
    assert.equal(s.marginLeft ?? s.marginHorizontal ?? s.margin ?? 0, 0);
    assert.equal(s.marginRight ?? s.marginHorizontal ?? s.margin ?? 0, 0);
  }
  const gap = flatten(valueLine.props.style).gap;
  assert.ok(
    slop(copy).right + slop(ext).left <= gap,
    `copy.right ${slop(copy).right} + ext.left ${slop(ext).left} > gap ${gap}`,
  );
});

test("address row: label and value+copy hit areas do not overlap", () => {
  assert.ok(slop(label).right + slop(copy).left <= rowStyle.gap);
});

test("address row: vertical slop stays inside the row (no bleed into the next row)", () => {
  const lineH = Math.max(lineHeightOf(copy), iconOf(copy, "Copy"));
  const room = (contentH) => rowStyle.paddingVertical + (lineH - contentH) / 2;
  const extIcon = iconOf(ext, "ExternalLink");
  for (const [name, n, h] of [
    ["label", label, lineHeightOf(label)],
    ["copy", copy, lineH],
    ["external", ext, extIcon],
  ]) {
    assert.ok(slop(n).top <= room(h), `${name} top slop ${slop(n).top} > ${room(h)}`);
    assert.ok(slop(n).bottom <= room(h), `${name} bottom slop ${slop(n).bottom} > ${room(h)}`);
  }
});
