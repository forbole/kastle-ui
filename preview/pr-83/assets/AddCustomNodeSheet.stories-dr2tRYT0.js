import{A as i}from"./AddCustomNodeSheet-DLcPZvvq.js";import"./theme-Dr8zf4tD.js";import"./iframe-C1dLRyAq.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-Bauyjnbl.js";import"./Animated-FQ8iU8vb.js";import"./extends-CF3RwP-h.js";import"./index-BTTIiy7Y.js";import"./index-DRDaIGXs.js";import"./index-BUl4bRvk.js";import"./index-_KcpKz73.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DM1j85TR.js";import"./index-CspXIBad.js";import"./index-B7gaI1EP.js";import"./index-kYxBXBeh.js";import"./index-DepFSd3T.js";import"./index-DqoIeg-l.js";import"./index-CdIQ5qGt.js";import"./Input-CcNqom0-.js";import"./index-B28D218E.js";import"./circle-alert-D7zwTAjC.js";import"./createLucideIcon-Bz5Dl0iJ.js";import"./registry-BNXumi8c.js";import"./ButtonGroup-8F-Bx3xD.js";import"./Button-BCRCdhuU.js";import"./index-FL4iXM47.js";import"./info-Bp1MA2Ij.js";const R={title:"Custom-RPC/Components/AddCustomNodeSheet",component:i},s={onClose:()=>{},onAdd:()=>{}},a={defaultName:"Home node",defaultUrl:"wss://my-node.kaspa.home:17110"},r={args:{isOpen:!0,...s}},e={args:{isOpen:!0,...a,...s}},o={args:{isOpen:!0,...a,isValidating:!0,...s}},t={args:{isOpen:!0,defaultName:"Home node",defaultUrl:"wss://bad-node",error:"Can't reach this address.",...s}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
