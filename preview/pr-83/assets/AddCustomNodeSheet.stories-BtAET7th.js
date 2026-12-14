import{A as i}from"./AddCustomNodeSheet-BiXmjzij.js";import"./theme-BlFxaRdx.js";import"./iframe-DH4kvQxh.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-C9cKMo4j.js";import"./Animated-DdTTKFbb.js";import"./extends-CF3RwP-h.js";import"./index-0rCnxOs3.js";import"./index-CijPZ8a-.js";import"./index-DkgqwOHa.js";import"./index-CsgIzMqI.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DrRG9qWf.js";import"./index-iN_yJ9cV.js";import"./index-CDPU-QcR.js";import"./index-BDEM4kKo.js";import"./index-DJj4yfGS.js";import"./index-B1U0ZXau.js";import"./index-CEcIEyel.js";import"./Input-BFuGhFsa.js";import"./index-DyynWMvZ.js";import"./circle-alert-Cr4fwmCK.js";import"./createLucideIcon-CjX5lpwJ.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-5ObZ9Kuy.js";import"./Button-DCONUcN1.js";import"./index-B0xh1Lhv.js";import"./info-Cv_7qltC.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
