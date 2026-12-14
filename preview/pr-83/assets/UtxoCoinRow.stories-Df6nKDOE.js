import{k as u}from"./kaspa-logo-DhW_40_v.js";import{j as e,V as i,s as l,e as g,f as b,g as k,w as S,b as f,a as x}from"./theme-DLIUePk5.js";import{r as h}from"./iframe-B_v4RiQV.js";import{a as t}from"./UtxoCoinRow-BxFSuR5y.js";import"./preload-helper-Zf8nSx-t.js";import"./AssetImage-qQ4RQEJ8.js";import"./index-BKyyTbGW.js";import"./extends-CF3RwP-h.js";import"./index-DcjEu_fZ.js";import"./index-CigDCEJR.js";import"./index-D4NJeCEF.js";import"./check-DlJOWbrM.js";import"./createLucideIcon-CpN4RANp.js";import"./registry-BNXumi8c.js";const a=u,N={title:"UTXO/Components/UtxoCoinRow",component:t,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[c=>e.jsx(i,{style:d.decorator,children:e.jsx(i,{style:d.card,children:e.jsx(c,{})})})]},o={args:{variant:"plain",tokenImage:a,amount:"12.90 KAS",fiat:"≈ $2.58",date:"Dec 2",status:"pending"}},s={render:()=>e.jsxs(i,{children:[e.jsx(t,{tokenImage:a,amount:"1.32 KAS",fiat:"≈ $0.26",date:"Dec 2",status:"available"}),e.jsx(t,{tokenImage:a,amount:"12.90 KAS",fiat:"≈ $2.58",date:"Dec 2",status:"pending"}),e.jsx(t,{tokenImage:a,amount:"1,250,000.00 KAS",fiat:"≈ $250,000.00",date:"Dec 1",status:"maturing"}),e.jsx(t,{tokenImage:a,amount:"0.82 KAS",fiat:"≈ $0.16",date:"Nov 30",status:"in-use"})]})},D=()=>{const[c,m]=h.useState(!0);return e.jsxs(i,{children:[e.jsx(t,{variant:"selectable",tokenImage:a,amount:"1.32 KAS",date:"Dec 2",isSelected:c,onToggle:()=>m(p=>!p)}),e.jsx(t,{variant:"selectable",tokenImage:a,amount:"0.82 KAS",date:"Nov 30",isSelected:!1,onToggle:()=>{}})]})},r={render:()=>e.jsx(D,{})},n={args:{variant:"selectable",tokenImage:a,amount:"1,250,000.00 KAS",date:"Dec 1",status:"maturing",isSelected:!1,isDisabled:!0}},d=l.create({decorator:{padding:x.s5,backgroundColor:f.bg0},card:{backgroundColor:S["5%"],borderWidth:k.bw1,borderColor:b.b200,borderRadius:g["2xl"],overflow:"hidden"}});o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "plain",
    tokenImage: kaspaLogo,
    amount: "12.90 KAS",
    fiat: "≈ $2.58",
    date: "Dec 2",
    status: "pending"
  }
}`,...o.parameters?.docs?.source},description:{story:"Home UTXO tab: amount, fiat · date, status badge.",...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <View>
      <UtxoCoinRow tokenImage={kaspaLogo} amount="1.32 KAS" fiat="≈ $0.26" date="Dec 2" status="available" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="12.90 KAS" fiat="≈ $2.58" date="Dec 2" status="pending" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="1,250,000.00 KAS" fiat="≈ $250,000.00" date="Dec 1" status="maturing" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="0.82 KAS" fiat="≈ $0.16" date="Nov 30" status="in-use" />
    </View>
}`,...s.parameters?.docs?.source},description:{story:"The four status badges (Available, Pending, Maturing, In use).",...s.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <SelectableDemo />
}`,...r.parameters?.docs?.source},description:{story:"Select coins: tap a row to toggle its checkbox (checked + unchecked shown).",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "selectable",
    tokenImage: kaspaLogo,
    amount: "1,250,000.00 KAS",
    date: "Dec 1",
    status: "maturing",
    isSelected: false,
    isDisabled: true
  }
}`,...n.parameters?.docs?.source},description:{story:"Not Available (Maturing): dimmed checkbox, tapping does nothing.",...n.parameters?.docs?.description}}};const E=["Default","Statuses","Selectable","Disabled"];export{o as Default,n as Disabled,r as Selectable,s as Statuses,E as __namedExportsOrder,N as default};
