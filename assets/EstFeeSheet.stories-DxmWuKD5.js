import{j as r,V as m,s as p,c as d,p as f,b as g}from"./theme-BUOXwBa8.js";import{r as u}from"./iframe-Cz82X5fz.js";import{E as c}from"./EstFeeSheet-B9SnYbht.js";import{M as S}from"./index-B7BYbKUa.js";import{T as h}from"./index-ChFQPPAx.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-mBfMtyOM.js";import"./Animated-Dz1nNwrW.js";import"./extends-CF3RwP-h.js";import"./index-XdG28iSo.js";import"./index-BdbcR_ql.js";import"./index-4f3eoOXl.js";import"./index-lWcxKI87.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DLuOwnlB.js";import"./index-CkTkhP2G.js";import"./index-Dw98phEw.js";import"./index-CCR0il4a.js";import"./index-DtYTPSEA.js";import"./external-link-C31acFAY.js";import"./createLucideIcon-M4o2Bu21.js";import"./registry-BNXumi8c.js";const b=[{networkName:"Kaspa",fee:"0.00023 KAS",feeUsd:"≈ $0.01 USD"},{networkName:"Kasplex",fee:"0.00150 KAS",feeUsd:"≈ $0.05 USD"}],n=e=>{const[l,i]=u.useState(!1);return r.jsxs(m,{style:o.container,children:[r.jsx(S,{style:o.trigger,onPress:()=>i(!0),children:r.jsx(h,{style:o.triggerText,children:"Open Est. Fee Sheet"})}),r.jsx(c,{...e,isOpen:l,onClose:()=>i(!1)})]})},o=p.create({container:{flex:1,alignItems:"center",justifyContent:"center",backgroundColor:g.bg0},trigger:{backgroundColor:f.p500,paddingHorizontal:24,paddingVertical:12,borderRadius:9999},triggerText:{color:d.t900,fontSize:16,fontWeight:"600"}}),M={title:"Components/EstFeeSheet",component:c,parameters:{layout:"fullscreen"},args:{isOpen:!1,onClose:()=>{},fees:b}},s={render:e=>r.jsx(n,{...e})},a={render:e=>r.jsx(n,{...e}),args:{fees:[{networkName:"Kaspa",fee:"0.00023 KAS",feeUsd:"≈ $0.01 USD"}]}},t={render:e=>r.jsx(n,{...e}),args:{subtitle:"The estimated total cost for this transaction",fees:[{label:"Network fees",fee:"~ 0.0001 KAS",feeUsd:"≈ $0.00 USD"},{label:"Kastle fees",fee:"1 KAS",feeUsd:"≈ $0.23 USD"},{label:"Creation fees",fee:"$11 KAS",description:"A one-time fee to create the vault on-chain. Withdraw and cancel are free."}]}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <SheetDemo {...args} />
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <SheetDemo {...args} />,
  args: {
    fees: [{
      networkName: "Kaspa",
      fee: "0.00023 KAS",
      feeUsd: "≈ $0.01 USD"
    }]
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <SheetDemo {...args} />,
  args: {
    subtitle: "The estimated total cost for this transaction",
    fees: [{
      label: "Network fees",
      fee: "~ 0.0001 KAS",
      feeUsd: "≈ $0.00 USD"
    }, {
      label: "Kastle fees",
      fee: "1 KAS",
      feeUsd: "≈ $0.23 USD"
    }, {
      label: "Creation fees",
      fee: "$11 KAS",
      description: "A one-time fee to create the vault on-chain. Withdraw and cancel are free."
    }]
  }
}`,...t.parameters?.docs?.source},description:{story:`Vault creation breakdown (Figma 13350:255308) — free-form labels, the
"…transaction" subtitle, and a Creation-fee row with a muted note line.`,...t.parameters?.docs?.description}}};const R=["Default","SingleFee","VaultBreakdown"];export{s as Default,a as SingleFee,t as VaultBreakdown,R as __namedExportsOrder,M as default};
