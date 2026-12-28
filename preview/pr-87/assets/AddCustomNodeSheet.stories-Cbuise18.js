import{A as i}from"./AddCustomNodeSheet-BxnzZKw-.js";import"./theme-BUOXwBa8.js";import"./iframe-Cz82X5fz.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-mBfMtyOM.js";import"./Animated-Dz1nNwrW.js";import"./extends-CF3RwP-h.js";import"./index-XdG28iSo.js";import"./index-BdbcR_ql.js";import"./index-4f3eoOXl.js";import"./index-lWcxKI87.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DLuOwnlB.js";import"./index-CkTkhP2G.js";import"./index-ChFQPPAx.js";import"./index-Dw98phEw.js";import"./index-CCR0il4a.js";import"./index-DtYTPSEA.js";import"./index-B7BYbKUa.js";import"./Input-DN6_OkDV.js";import"./index-BG3tV1KH.js";import"./circle-alert-CTJiC4_l.js";import"./createLucideIcon-M4o2Bu21.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-DNuEGPya.js";import"./Button-unFy755C.js";import"./index-CYLUZTAJ.js";import"./info-BJwsMqZ_.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
