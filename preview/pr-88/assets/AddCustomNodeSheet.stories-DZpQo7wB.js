import{A as i}from"./AddCustomNodeSheet-M1jD6eel.js";import"./theme-DV9sD8oH.js";import"./iframe-BvBVXaus.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-DV5RjqIJ.js";import"./Animated-DXICy7rF.js";import"./extends-CF3RwP-h.js";import"./index-DtMiGSzN.js";import"./index-S3IW-Bli.js";import"./index-Dhtzdtnj.js";import"./index-J_QTZjRl.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-JGICTQIY.js";import"./index-Co9DWZll.js";import"./index-DsrBAD2h.js";import"./index-BUe_Omn5.js";import"./index-BfPyKEqj.js";import"./index-Hl5YFnKq.js";import"./index-GLbVArK2.js";import"./Input-BclFYQfV.js";import"./index-Ckh9hQwu.js";import"./circle-alert-C5FoGUMg.js";import"./createLucideIcon-C4ub6a8L.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-CO60Avcu.js";import"./Button-C_1EBwv0.js";import"./index-whFMML2o.js";import"./info-DVIQXVnc.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
