import{A as i}from"./AddCustomNodeSheet-CEWOK2vb.js";import"./theme-B-ec9YKl.js";import"./iframe-Cg6l9Mo-.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-DGPKyvaz.js";import"./Animated-DU3nWhys.js";import"./extends-CF3RwP-h.js";import"./index-CIWMFHZL.js";import"./index-BEH2HNSx.js";import"./index-DAd44-n0.js";import"./index-QTzSFd60.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-BuIPTFqf.js";import"./index-D8J8ZQth.js";import"./index-xqlNuRHn.js";import"./index-CTJbQBU-.js";import"./index-DKtmgCiD.js";import"./index-CcCATqro.js";import"./index-CuifGOKw.js";import"./Input-DCYKKTf9.js";import"./index-D75xcskm.js";import"./circle-alert-Ba-mAXkS.js";import"./createLucideIcon-CijGKYqq.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-BNqJgIaA.js";import"./Button-BLXLi47o.js";import"./index-IDps0ezC.js";import"./info-Dkhyopec.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
