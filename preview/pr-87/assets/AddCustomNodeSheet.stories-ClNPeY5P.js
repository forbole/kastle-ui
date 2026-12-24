import{A as i}from"./AddCustomNodeSheet-BsI5HUjU.js";import"./theme-DD2TcID7.js";import"./iframe-ekDSARAd.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-Bzklw9Zm.js";import"./Animated-Bz6KHK23.js";import"./extends-CF3RwP-h.js";import"./index-BcSxh6ty.js";import"./index-hJGaIfJj.js";import"./index-v_0VG0AW.js";import"./index-BYUrkvat.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-BY9U0jX6.js";import"./index-CNXlUqa2.js";import"./index-NGAOYYbh.js";import"./index-Dzrzh0V8.js";import"./index-7V-L2hJB.js";import"./index-DHDqYdg-.js";import"./index-CBvWiXdF.js";import"./Input-CXYZZa6d.js";import"./index-RuYgfCou.js";import"./circle-alert-D5LF80-O.js";import"./createLucideIcon-Ck50PZNp.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-DeSVg3my.js";import"./Button-BLJnZZQM.js";import"./index-DETBmMaw.js";import"./info-tbyl3Vqu.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
