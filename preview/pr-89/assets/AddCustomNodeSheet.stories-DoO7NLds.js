import{A as i}from"./AddCustomNodeSheet-BLSkUAT3.js";import"./theme-52cUgCEF.js";import"./iframe-D6xKOE_w.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-CV9dxsHU.js";import"./Animated-BhDXFcdt.js";import"./extends-CF3RwP-h.js";import"./index-Bj4VowTy.js";import"./index-DhWu7LpS.js";import"./index-BQsGwvac.js";import"./index-Cv0VhGSv.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DXs4doxO.js";import"./index-DDiwLrGA.js";import"./index-CE0BEQx2.js";import"./index-B64qVqAs.js";import"./index-fwwOW2la.js";import"./index-Btodyz86.js";import"./index-CTOa4erg.js";import"./Input-D_5JTpA2.js";import"./index-w-Q20DIi.js";import"./circle-alert-Bwk2Lj2C.js";import"./createLucideIcon-DWIJ2g-G.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-BrvgyQRU.js";import"./Button-BJ1TZ3DQ.js";import"./index-Dcescyat.js";import"./info-CRVtXC3-.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
