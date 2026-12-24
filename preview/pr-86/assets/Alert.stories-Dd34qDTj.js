import{j as a,V as c,s as l,a as i,b as d}from"./theme-DiFzv5sX.js";import{A as p}from"./Alert-m7Oj1pXw.js";import"./iframe-BEwYE2O5.js";import"./preload-helper-Zf8nSx-t.js";import"./info-CpAQRy0a.js";import"./createLucideIcon-DW7M6Hoc.js";import"./registry-BNXumi8c.js";import"./index-TZ5_j8T9.js";import"./circle-x-CCy4rxjt.js";import"./triangle-alert-7qFd4xp1.js";import"./circle-check-B9atLOdS.js";import"./index-D0zARIga.js";const W={title:"Components/Alert",component:p,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[n=>a.jsx(c,{style:m.decorator,children:a.jsx(n,{})})]},e={args:{severity:"info",title:"Good to know",children:"Delivery of this parcel generated 93.2% less carbon dioxide in the last mile."}},r={args:{severity:"info",soft:!0,strongBody:!0,children:"This address is locked in at creation. You'll use it for emergency clawback (instant) or normal withdrawal (after delay expires)."}},t={args:{severity:"warning",title:"Wrong passphrase won't show an error",children:"It will import a different wallet with no balance. Double-check before continuing."}},o={args:{severity:"error",title:"Import failed",children:"Something went wrong while importing your wallet. Please check your recovery phrase and passphrase, then try again."}},s={args:{severity:"success",title:"Wallet imported",children:"Your wallet is ready to use."}},m=l.create({decorator:{flex:1,justifyContent:"center",backgroundColor:d.bg0,padding:i.s5,gap:i.s4}});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    severity: "info",
    title: "Good to know",
    children: "Delivery of this parcel generated 93.2% less carbon dioxide in the last mile."
  }
}`,...e.parameters?.docs?.source},description:{story:"Info",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    severity: "info",
    soft: true,
    strongBody: true,
    children: "This address is locked in at creation. You'll use it for emergency clawback (instant) or normal withdrawal (after delay expires)."
  }
}`,...r.parameters?.docs?.source},description:{story:"Info, soft tint (opt-in, vault Figma 13491:966626): brighter fill, full-opacity body",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    severity: "warning",
    title: "Wrong passphrase won't show an error",
    children: "It will import a different wallet with no balance. Double-check before continuing."
  }
}`,...t.parameters?.docs?.source},description:{story:"Warning",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    severity: "error",
    title: "Import failed",
    children: "Something went wrong while importing your wallet. Please check your recovery phrase and passphrase, then try again."
  }
}`,...o.parameters?.docs?.source},description:{story:"Error — long text wrap",...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    severity: "success",
    title: "Wallet imported",
    children: "Your wallet is ready to use."
  }
}`,...s.parameters?.docs?.source},description:{story:"Success",...s.parameters?.docs?.description}}};const j=["Info","InfoSoft","Warning","Error","Success"];export{o as Error,e as Info,r as InfoSoft,s as Success,t as Warning,j as __namedExportsOrder,W as default};
