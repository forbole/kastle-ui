import{A as i}from"./AddCustomNodeSheet-CkJyF43n.js";import"./theme-DiFzv5sX.js";import"./iframe-BEwYE2O5.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-DpBNQJdh.js";import"./Animated-bjDUDfy8.js";import"./extends-CF3RwP-h.js";import"./index-p0cirdxR.js";import"./index-TZ5_j8T9.js";import"./index-Bg-x6qRc.js";import"./index-DFAa_mEQ.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-CfG4UmrA.js";import"./index-BVVGmeMu.js";import"./index-D0zARIga.js";import"./index-DtOCvrIo.js";import"./index-Cjy6pKBw.js";import"./index-r1_9Ps8Z.js";import"./index-C_TeFeUr.js";import"./Input-BL3AhCK-.js";import"./index-B8noSvVX.js";import"./circle-alert-DMCg_MA7.js";import"./createLucideIcon-DW7M6Hoc.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-svWIGqhd.js";import"./Button-DeAGwmLO.js";import"./index-x-AcYwTf.js";import"./info-CpAQRy0a.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
