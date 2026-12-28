import{j as i,s as p,a as l,V as g,b as y}from"./theme-DiFzv5sX.js";import{P as h}from"./ProtectionTypeCard-DQ5-8gfJ.js";import{F as w}from"./index-Bg-x6qRc.js";import{u as b}from"./index-B0wz2cCC.js";import"./iframe-BEwYE2O5.js";import"./preload-helper-Zf8nSx-t.js";import"./StatusPill-DvZ2UZmC.js";import"./undo-2-U9ma2EGl.js";import"./createLucideIcon-DW7M6Hoc.js";import"./registry-BNXumi8c.js";import"./index-TZ5_j8T9.js";import"./circle-x-CCy4rxjt.js";import"./circle-check-B9atLOdS.js";import"./index-D0zARIga.js";import"./Spinner-DNdZpghy.js";import"./Animated-bjDUDfy8.js";import"./extends-CF3RwP-h.js";import"./index-p0cirdxR.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-CfG4UmrA.js";import"./index-BVVGmeMu.js";import"./loader-circle-a_RbLXMX.js";import"./index-C_TeFeUr.js";import"./chevron-right-DeqwztxN.js";import"./info-CpAQRy0a.js";import"./circle-alert-DMCg_MA7.js";import"./index-DFAa_mEQ.js";const u=({cards:c})=>i.jsx(w,{contentContainerStyle:v.body,showsVerticalScrollIndicator:!1,children:c.map((d,m)=>i.jsx(h,{...d},m))}),v=p.create({body:{paddingHorizontal:l.s5,paddingVertical:l.s4,gap:l.s2}});u.__docgenInfo={description:`Body-only Protections hub: a stack of ProtectionTypeCards. Header bar +
bottom nav live in kastle-mobile (去頭去尾). Pure — data via props.`,methods:[],displayName:"ProtectionsHubScreen",props:{cards:{required:!0,tsType:{name:"Array",elements:[{name:"ProtectionTypeCardProps"}],raw:"ProtectionTypeCardProps[]"},description:'Protection type cards — Vault (active) + Allowance / Legacy ("Soon").'}}};const e=[{title:"Vault",description:"Undo theft. Withdrawals wait out a delay you set, so you have time to clawback and send funds to your recovery address if something looks wrong.",status:"active",ctaLabel:"Set up",onPress:()=>{},onPressCta:()=>{}},{title:"Allowance",description:"Daily spend limits on your everyday balance.",status:"soon"},{title:"Legacy",description:"Pass your KAS on if you ever go inactive.",status:"soon"}],$={title:"Protections/Screens/ProtectionsHubScreen",component:u,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"},layout:"fullscreen"},decorators:[c=>{const{height:d}=b();return i.jsx(g,{style:[S.decorator,{height:d}],children:i.jsx(c,{})})}]},s={args:{cards:[{...e[0],onFindVault:()=>{}},...e.slice(1)]}},t={args:{cards:[{...e[0],discovery:{title:"Finding your vaults",step:1,stepLabel:"Checking your addresses"}},...e.slice(1)]}},r={args:{cards:[{...e[0],notFoundResult:{}},...e.slice(1)]}},o={args:{cards:[{...e[0],pill:{label:"Locked",status:"success"},ctaLabel:void 0},...e.slice(1)]}},a={args:{cards:[{...e[0],pill:{label:"1 vault withdrawing",status:"pending"},ctaLabel:void 0},...e.slice(1)]}},n={args:{cards:[{...e[0],pill:{label:"2 vaults withdrawing",status:"pending"},ctaLabel:void 0},...e.slice(1)]}},S=p.create({decorator:{backgroundColor:y.bg0}});s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      onFindVault: () => {}
    }, ...CARDS.slice(1)]
  }
}`,...s.parameters?.docs?.source},description:{story:`No vault yet, never scanned (Figma 14889:414383) — the Vault card sells
the feature: full caption + Set up, plus the "Find it now" link for
someone who thinks they already have one.`,...s.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      discovery: {
        title: "Finding your vaults",
        step: 1,
        stepLabel: "Checking your addresses"
      }
    }, ...CARDS.slice(1)]
  }
}`,...t.parameters?.docs?.source},description:{story:`Discovery running (Figma 14882:407025), step 1 — Nicole asked for this
composed at hub level too (an earlier round of this file said Finding/
Paused wouldn't be repeated here since they're ProtectionTypeCard's own
stories; this one overrides that call). Paused is still not repeated —
Nicole didn't ask for it here.`,...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      notFoundResult: {}
    }, ...CARDS.slice(1)]
  }
}`,...r.parameters?.docs?.source},description:{story:`Scan finished, no vault found — Figma 14882:410159 exactly: icon +
message below Set up, no divider, no Find it now. The result toast ("no
vault found on this wallet") is app-side (kastle-mobile
useToastMessage), not drawn here.`,...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      pill: {
        label: "Locked",
        status: "success"
      },
      ctaLabel: undefined
    }, ...CARDS.slice(1)]
  }
}`,...o.parameters?.docs?.source},description:{story:"Vaults exist and all are locked — status pill, no CTA (Figma 13385:419530).",...o.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      pill: {
        label: "1 vault withdrawing",
        status: "pending"
      },
      ctaLabel: undefined
    }, ...CARDS.slice(1)]
  }
}`,...a.parameters?.docs?.source},description:{story:"One vault counting down.",...a.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [{
      ...CARDS[0],
      pill: {
        label: "2 vaults withdrawing",
        status: "pending"
      },
      ctaLabel: undefined
    }, ...CARDS.slice(1)]
  }
}`,...n.parameters?.docs?.source},description:{story:"Several at once — the label pluralises.",...n.parameters?.docs?.description}}};const G=["NoVaultYet","Finding","NotFound","AllLocked","OneWithdrawing","TwoWithdrawing"];export{o as AllLocked,t as Finding,s as NoVaultYet,r as NotFound,a as OneWithdrawing,n as TwoWithdrawing,G as __namedExportsOrder,$ as default};
