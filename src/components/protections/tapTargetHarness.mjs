// Test-only harness for the protections tap-target tests.
//
// The repo has no test runner (see formatSubscriptPrice.test.mjs), so these
// tests run on plain `node --test` and render the REAL component source:
//   - .ts/.tsx are transpiled with esbuild (already installed via vite),
//   - `react-native`, `lucide-react-native` and every sibling component are
//     replaced by recording host stubs, so the test sees exactly the props
//     (hitSlop, style, icon size) the component hands to React Native,
//   - config/theme is loaded for real, so token values are the shipped ones.
// There is no layout engine here: a test can read the boxes a component
// declares (icon size, fixed height, padding, lineHeight, hitSlop), not
// text widths. Anything that needs measured layout is called out per test.
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { transformSync } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

export const MIN_TAP = 44;

const STUB = "tap-target-stub:";
const HARNESS = JSON.stringify(import.meta.url);
const KEEP = /^(react|react-dom)(\/|$)/;
const isSource = (url) => /^file:.*\.tsx?$/.test(url ?? "");

const RN_STUB = `
import { host } from ${HARNESS};
export const View = host("View");
export const Text = host("Text");
export const TouchableOpacity = host("TouchableOpacity");
export const Pressable = host("Pressable");
export const ScrollView = host("ScrollView");
export const Image = host("Image");
const flatten = (s) =>
  Array.isArray(s) ? Object.assign({}, ...s.map(flatten)) : s || {};
export const StyleSheet = { create: (s) => s, flatten, hairlineWidth: 1, absoluteFill: {}, absoluteFillObject: {} };
export const Platform = { OS: "ios", select: (o) => ("ios" in o ? o.ios : o.default) };
class Value { constructor(v) { this.v = v; } setValue(v) { this.v = v; } interpolate() { return this; } }
const anim = () => ({ start() {}, stop() {} });
export const Animated = { View: host("Animated.View"), Text: host("Animated.Text"), Value, timing: anim, loop: anim, sequence: anim };
const id = (x) => x;
export const Easing = { linear: id, ease: id, quad: id, cubic: id, in: id, out: id, inOut: id, bezier: () => id };
export const Dimensions = { get: () => ({ width: 390, height: 844 }) };
`;

// Generic stub: one recording host per name the importing file asks for.
function genericStub(spec, fromUrl) {
  const src = readFileSync(fileURLToPath(fromUrl), "utf8");
  const quoted = spec.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`import\\s+([^;]*?)\\s+from\\s+["']${quoted}["']`, "g");
  const names = new Set();
  for (const [, clause] of src.matchAll(re)) {
    const named = clause.match(/\{([^}]*)\}/)?.[1] ?? "";
    for (const part of named.split(",")) {
      const name = part.replace(/^\s*type\s+/, "").split(/\s+as\s+/)[0].trim();
      if (name) names.add(name);
    }
  }
  return [
    `import { host } from ${HARNESS};`,
    `export default host(${JSON.stringify(spec)});`,
    ...[...names].map((n) => `export const ${n} = host(${JSON.stringify(n)});`),
  ].join("\n");
}

registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith(STUB)) return { url: spec, shortCircuit: true };
    if (!isSource(ctx.parentURL) || KEEP.test(spec)) return next(spec, ctx);
    // config/theme is real (token values under test); everything else the
    // component imports is a stub so only this component's output is seen.
    if (spec.startsWith(".") && /\/config\/theme$/.test(spec)) {
      return { url: new URL(`${spec}.ts`, ctx.parentURL).href, shortCircuit: true };
    }
    const url = `${STUB}${spec}?from=${encodeURIComponent(ctx.parentURL)}`;
    return { url, shortCircuit: true };
  },
  load(url, ctx, next) {
    if (url.startsWith(STUB)) {
      const [spec, query] = url.slice(STUB.length).split("?from=");
      const source =
        spec === "react-native" ? RN_STUB : genericStub(spec, decodeURIComponent(query));
      return { format: "module", source, shortCircuit: true };
    }
    if (isSource(url)) {
      const { code } = transformSync(readFileSync(fileURLToPath(url), "utf8"), {
        loader: url.endsWith("x") ? "tsx" : "ts",
        jsx: "automatic",
        format: "esm",
      });
      return { format: "module", source: code, shortCircuit: true };
    }
    return next(url, ctx);
  },
});

// Recording host: each stub pushes { type, props, children, parent } into the
// tree of the render currently in progress.
const Parent = React.createContext(null);

export function host(type) {
  function Host(props) {
    const parent = React.useContext(Parent);
    const node = { type, props, children: [], parent };
    parent?.children.push(node);
    return React.createElement(Parent.Provider, { value: node }, props.children);
  }
  Host.displayName = type;
  return Host;
}

export function render(Component, props) {
  const root = { type: "root", props: {}, children: [], parent: null };
  renderToStaticMarkup(
    React.createElement(Parent.Provider, { value: root }, React.createElement(Component, props)),
  );
  return root;
}

export function findAll(node, pred, out = []) {
  if (pred(node)) out.push(node);
  for (const child of node.children) findAll(child, pred, out);
  return out;
}

export function findOne(node, pred, what) {
  const hits = findAll(node, pred);
  if (hits.length !== 1) throw new Error(`expected exactly one ${what}, found ${hits.length}`);
  return hits[0];
}

/** The TouchableOpacity wired to exactly this handler. */
export const touchableFor = (root, onPress) =>
  findOne(root, (n) => n.type === "TouchableOpacity" && n.props.onPress === onPress, "touchable for handler");

/** The TouchableOpacity that directly contains an icon of one of these types. */
export const touchableWithIcon = (root, ...icons) =>
  findOne(
    root,
    (n) => n.type === "TouchableOpacity" && n.children.some((c) => icons.includes(c.type)),
    `touchable with ${icons.join("/")}`,
  );

export const flatten = (style) =>
  Array.isArray(style) ? Object.assign({}, ...style.map(flatten)) : style || {};

export function slop(node) {
  const h = node.props.hitSlop ?? 0;
  if (typeof h === "number") return { top: h, bottom: h, left: h, right: h };
  return { top: 0, bottom: 0, left: 0, right: 0, ...h };
}

/** Pressable's own padding, per side (padding / paddingVertical / paddingTop…). */
export function padding(node) {
  const s = flatten(node.props.style);
  const v = s.paddingVertical ?? s.padding ?? 0;
  const h = s.paddingHorizontal ?? s.padding ?? 0;
  return {
    top: s.paddingTop ?? v,
    bottom: s.paddingBottom ?? v,
    left: s.paddingLeft ?? h,
    right: s.paddingRight ?? h,
  };
}

/**
 * Effective tap box = content + own padding + hitSlop, per axis. `content` is
 * what the test can prove from declared sizes (icons, lineHeight, fixed
 * height); pass a lower bound where text width is involved.
 */
export function tapBox(node, content) {
  const p = padding(node);
  const s = slop(node);
  return {
    width: content.width + p.left + p.right + s.left + s.right,
    height: content.height + p.top + p.bottom + s.top + s.bottom,
  };
}
