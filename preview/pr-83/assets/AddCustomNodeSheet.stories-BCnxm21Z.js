import{A as i}from"./AddCustomNodeSheet-8qtYiwBq.js";import"./theme-DLIUePk5.js";import"./iframe-B_v4RiQV.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-CLb-Iowg.js";import"./Animated-BGyupfDZ.js";import"./extends-CF3RwP-h.js";import"./index-CvHUEUWy.js";import"./index-DcjEu_fZ.js";import"./index-IpsOoPKv.js";import"./index-9j2gUEJI.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-BEvv_Q3G.js";import"./index-BKyyTbGW.js";import"./index-CigDCEJR.js";import"./index-CuzZg_BX.js";import"./index-B350uibm.js";import"./index-D4Jpmtdk.js";import"./index-D4NJeCEF.js";import"./Input-6sN4jx3U.js";import"./index-BG9zwncd.js";import"./circle-alert-BWILEcpV.js";import"./createLucideIcon-CpN4RANp.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-BNtoOt8o.js";import"./Button-BSOZgNEn.js";import"./index-BbxWhvvL.js";import"./info-twl_SeLm.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
