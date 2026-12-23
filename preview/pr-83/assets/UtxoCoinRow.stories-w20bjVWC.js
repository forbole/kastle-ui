import{k as x}from"./kaspa-logo-DhW_40_v.js";import{j as e,V as s,s as h,e as S,f,g as D,w as C,b as w,a as u}from"./theme-BlGFdBfR.js";import{r as I}from"./iframe-BO7db4l9.js";import{a as t,U as l}from"./UtxoCoinRow-BKOJ2PKL.js";import"./preload-helper-Zf8nSx-t.js";import"./AssetImage-Xc-2cBBD.js";import"./index-CpnxVcBt.js";import"./extends-CF3RwP-h.js";import"./index-B5p6zWDj.js";import"./index-BKR9xq0d.js";import"./index-Cip7Xkvz.js";import"./minus-CcpDVW7U.js";import"./createLucideIcon-DttRgAr3.js";import"./registry-BNXumi8c.js";import"./check-Cnw2Femg.js";const a=x,M={title:"UTXO/Components/UtxoCoinRow",component:t,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[p=>e.jsx(s,{style:g.decorator,children:e.jsx(s,{style:g.card,children:e.jsx(p,{})})})]},o={args:{variant:"plain",tokenImage:a,amount:"12.90 KAS",fiat:"≈ $2.58",date:"Dec 2",status:"pending"}},r={render:()=>e.jsxs(s,{children:[e.jsx(t,{tokenImage:a,amount:"1.32 KAS",fiat:"≈ $0.26",date:"Dec 2",status:"available"}),e.jsx(t,{tokenImage:a,amount:"12.90 KAS",fiat:"≈ $2.58",date:"Dec 2",status:"pending"}),e.jsx(t,{tokenImage:a,amount:"1,250,000.00 KAS",fiat:"≈ $250,000.00",date:"Dec 1",status:"maturing"}),e.jsx(t,{tokenImage:a,amount:"0.82 KAS",fiat:"≈ $0.16",date:"Nov 30",status:"in-use"})]})},n={render:()=>e.jsxs(s,{children:[e.jsx(t,{tokenImage:a,amount:"12.90 KAS",fiat:"≈ $2.58",status:"pending"}),e.jsx(t,{tokenImage:a,amount:"1.32 KAS",fiat:"≈ $0.26"})]})},j=()=>{const[p,k]=I.useState(!0);return e.jsxs(s,{children:[e.jsx(t,{variant:"selectable",tokenImage:a,amount:"1.32 KAS",date:"Dec 2",isSelected:p,onToggle:()=>k(b=>!b)}),e.jsx(t,{variant:"selectable",tokenImage:a,amount:"0.82 KAS",date:"Nov 30",isSelected:!1,onToggle:()=>{}})]})},i={render:()=>e.jsx(j,{})},c={args:{variant:"selectable",tokenImage:a,amount:"1,250,000.00 KAS",date:"Dec 1",status:"maturing",isSelected:!1,isDisabled:!0}},d={args:{variant:"selectable",tokenImage:a,amount:"12.90 KAS",date:"Dec 2",status:"pending",isSelected:!1,isDisabled:!0}},m={render:()=>e.jsxs(s,{style:g.checkboxes,children:[e.jsx(l,{isChecked:!1}),e.jsx(l,{isChecked:!0}),e.jsx(l,{isChecked:!1,isIndeterminate:!0}),e.jsx(l,{isChecked:!1,isDisabled:!0})]})},g=h.create({checkboxes:{flexDirection:"row",gap:u.s4,padding:u.s4},decorator:{padding:u.s5,backgroundColor:w.bg0},card:{backgroundColor:C["5%"],borderWidth:D.bw1,borderColor:f.b200,borderRadius:S["2xl"],overflow:"hidden"}});o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "plain",
    tokenImage: kaspaLogo,
    amount: "12.90 KAS",
    fiat: "≈ $2.58",
    date: "Dec 2",
    status: "pending"
  }
}`,...o.parameters?.docs?.source},description:{story:"Home UTXO tab: amount, fiat · date, status badge.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <View>
      <UtxoCoinRow tokenImage={kaspaLogo} amount="1.32 KAS" fiat="≈ $0.26" date="Dec 2" status="available" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="12.90 KAS" fiat="≈ $2.58" date="Dec 2" status="pending" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="1,250,000.00 KAS" fiat="≈ $250,000.00" date="Dec 1" status="maturing" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="0.82 KAS" fiat="≈ $0.16" date="Nov 30" status="in-use" />
    </View>
}`,...r.parameters?.docs?.source},description:{story:"The four status badges (Available, Pending, Maturing, In use).",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <View>
      <UtxoCoinRow tokenImage={kaspaLogo} amount="12.90 KAS" fiat="≈ $2.58" status="pending" />
      <UtxoCoinRow tokenImage={kaspaLogo} amount="1.32 KAS" fiat="≈ $0.26" />
    </View>
}`,...n.parameters?.docs?.source},description:{story:'No date: the detail line is built from the parts that exist, no dangling "·".',...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <SelectableDemo />
}`,...i.parameters?.docs?.source},description:{story:"Select coins: tap a row to toggle its checkbox (checked + unchecked shown).",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "selectable",
    tokenImage: kaspaLogo,
    amount: "1,250,000.00 KAS",
    date: "Dec 1",
    status: "maturing",
    isSelected: false,
    isDisabled: true
  }
}`,...c.parameters?.docs?.source},description:{story:"Not Available (Maturing): dimmed checkbox, tapping does nothing.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "selectable",
    tokenImage: kaspaLogo,
    amount: "12.90 KAS",
    date: "Dec 2",
    status: "pending",
    isSelected: false,
    isDisabled: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Pending coin in Select coins: dimmed checkbox, no toggle; the screen reader reads amount, date and status.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <View style={styles.checkboxes}>
      <UtxoCheckbox isChecked={false} />
      <UtxoCheckbox isChecked />
      <UtxoCheckbox isChecked={false} isIndeterminate />
      <UtxoCheckbox isChecked={false} isDisabled />
    </View>
}`,...m.parameters?.docs?.source},description:{story:"Checkbox states: unchecked, checked, partly selected (indeterminate), disabled.",...m.parameters?.docs?.description}}};const X=["Default","Statuses","PlainWithoutDate","Selectable","Disabled","DisabledPending","Checkboxes"];export{m as Checkboxes,o as Default,c as Disabled,d as DisabledPending,n as PlainWithoutDate,i as Selectable,r as Statuses,X as __namedExportsOrder,M as default};
