import{j as a,V as c,s as l,a as i,b as d}from"./theme-VY8w8gbC.js";import{A as p}from"./Alert-CAS-QLWQ.js";import"./iframe-BLvYSajf.js";import"./preload-helper-Zf8nSx-t.js";import"./info-BZYHXzjw.js";import"./createLucideIcon-6tj_FiIi.js";import"./registry-BNXumi8c.js";import"./index-B2VgHET3.js";import"./circle-x-BNw0oozH.js";import"./triangle-alert-DVInWdDd.js";import"./circle-check-CYkRoD_X.js";import"./index-CtZkJeLv.js";const W={title:"Components/Alert",component:p,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[n=>a.jsx(c,{style:m.decorator,children:a.jsx(n,{})})]},e={args:{severity:"info",title:"Good to know",children:"Delivery of this parcel generated 93.2% less carbon dioxide in the last mile."}},r={args:{severity:"info",soft:!0,strongBody:!0,children:"This address is locked in at creation. You'll use it for emergency clawback (instant) or normal withdrawal (after delay expires)."}},t={args:{severity:"warning",title:"Wrong passphrase won't show an error",children:"It will import a different wallet with no balance. Double-check before continuing."}},o={args:{severity:"error",title:"Import failed",children:"Something went wrong while importing your wallet. Please check your recovery phrase and passphrase, then try again."}},s={args:{severity:"success",title:"Wallet imported",children:"Your wallet is ready to use."}},m=l.create({decorator:{flex:1,justifyContent:"center",backgroundColor:d.bg0,padding:i.s5,gap:i.s4}});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
