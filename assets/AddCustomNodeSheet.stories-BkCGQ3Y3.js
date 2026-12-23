import{A as i}from"./AddCustomNodeSheet-vhrDUoJ5.js";import"./theme-CzAudUi6.js";import"./iframe-Bvro533K.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-BxCkChpq.js";import"./Animated-0diRB5HU.js";import"./extends-CF3RwP-h.js";import"./index-CHQ_r3AW.js";import"./index-DR6pO-HM.js";import"./index-BKWg2BSh.js";import"./index-CZymlUsz.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-Ly6MOCww.js";import"./index-DsGVffNN.js";import"./index-o2mQ4-70.js";import"./index-DJcYtbbz.js";import"./index-ChHyYTGt.js";import"./index-BIVRsh5R.js";import"./index-CdBB-khj.js";import"./Input-CKMhzUNb.js";import"./index-CoJ0edov.js";import"./circle-alert-C8PWKLUN.js";import"./createLucideIcon-DfyjDpl0.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-Bf3ObpIE.js";import"./Button-OPZS-SFu.js";import"./index-Bjh3aGIW.js";import"./info-D5YYefRT.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
