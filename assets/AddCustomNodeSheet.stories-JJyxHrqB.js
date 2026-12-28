import{A as i}from"./AddCustomNodeSheet-Rj0k8gki.js";import"./theme-VY8w8gbC.js";import"./iframe-BLvYSajf.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-Ckdo4l4m.js";import"./Animated-DTztRdpB.js";import"./extends-CF3RwP-h.js";import"./index-NA_5c-gC.js";import"./index-B2VgHET3.js";import"./index-BAoMHv8Q.js";import"./index-DZtCJdz8.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-SRAzG51d.js";import"./index-C-Jc1rs0.js";import"./index-CtZkJeLv.js";import"./index-BZw0sYS9.js";import"./index-zaiXFVvx.js";import"./index-Es_OdCQ6.js";import"./index-CZDm0Fed.js";import"./Input-Bbl6sKJX.js";import"./index-BVzG02z-.js";import"./circle-alert-BBzrWM-t.js";import"./createLucideIcon-6tj_FiIi.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-BXEx6F9m.js";import"./Button-Bq8m7JnN.js";import"./index-Dr2xa0IH.js";import"./info-BZYHXzjw.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
