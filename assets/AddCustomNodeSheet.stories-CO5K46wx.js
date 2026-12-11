import{A as i}from"./AddCustomNodeSheet-DH3RN4sH.js";import"./theme-CcNH8HJO.js";import"./iframe-BnaQ2jcT.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-B3bXiu4E.js";import"./Animated-aKjidRDe.js";import"./extends-CF3RwP-h.js";import"./index-DHthH82Q.js";import"./index-B0fsDh9s.js";import"./index-hGeNcuL7.js";import"./index-Bdt4Mpgi.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-CMpYXxOX.js";import"./index-Dkz3XuSN.js";import"./index-xbit25K8.js";import"./index-DqdU-eKT.js";import"./index-BauM6DD6.js";import"./index-bE4Y3NOg.js";import"./index-D0quFEx1.js";import"./Input-CuTQSCNx.js";import"./index-HbjCnC7o.js";import"./circle-alert-eQy8k0cd.js";import"./createLucideIcon-CI9PvFVT.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-CFCj5rBc.js";import"./Button-Fr_IzPk8.js";import"./index-UJYwld5U.js";import"./info-DYPMCi0W.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    ...handlers
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    ...filled,
    ...handlers
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    ...filled,
    isValidating: true,
    ...handlers
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    defaultName: "Home node",
    defaultUrl: "wss://bad-node",
    error: "Can't reach this address.",
    ...handlers
  }
}`,...t.parameters?.docs?.source}}};const j=["Default","Filled","Validating","Error"];export{r as Default,t as Error,e as Filled,o as Validating,j as __namedExportsOrder,R as default};
