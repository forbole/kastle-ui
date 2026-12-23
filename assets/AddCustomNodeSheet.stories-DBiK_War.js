import{A as i}from"./AddCustomNodeSheet-DajIdZs6.js";import"./theme-BlGFdBfR.js";import"./iframe-BO7db4l9.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-D6uiB1AT.js";import"./Animated-DLR667bu.js";import"./extends-CF3RwP-h.js";import"./index-CVCImC6S.js";import"./index-B5p6zWDj.js";import"./index-PKvRplmM.js";import"./index-Ylb_9aCl.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DCge0W-I.js";import"./index-CpnxVcBt.js";import"./index-BKR9xq0d.js";import"./index-DkUmRagB.js";import"./index-CyTDZYcT.js";import"./index-DNNPvAy8.js";import"./index-Cip7Xkvz.js";import"./Input-DIPTJLhL.js";import"./index-BhIUkvUn.js";import"./circle-alert-vGytM5mM.js";import"./createLucideIcon-DttRgAr3.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-B_Epux3U.js";import"./Button-20rVX6Xo.js";import"./index-CqICxVD3.js";import"./info-6iTWcQkn.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
