import{k as g}from"./kaspa-logo-DhW_40_v.js";import{j as r,V as b,c as h,s as w,t as S,e as y,a as m,p as O,b as v}from"./theme-BlGFdBfR.js";import{r as T}from"./iframe-BO7db4l9.js";import{C as f}from"./CombineReviewSheet-TKRTJdD0.js";import{M as C}from"./index-Cip7Xkvz.js";import{T as A}from"./index-BKR9xq0d.js";import"./preload-helper-Zf8nSx-t.js";import"./ActionSheet-D6uiB1AT.js";import"./Animated-DLR667bu.js";import"./extends-CF3RwP-h.js";import"./index-CVCImC6S.js";import"./index-B5p6zWDj.js";import"./index-PKvRplmM.js";import"./index-Ylb_9aCl.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DCge0W-I.js";import"./index-CpnxVcBt.js";import"./index-DkUmRagB.js";import"./index-CyTDZYcT.js";import"./index-DNNPvAy8.js";import"./AssetImage-Xc-2cBBD.js";import"./InfoSheet-D4NlhDbT.js";import"./SwipeToConfirm-O88HEv2o.js";import"./index-CqICxVD3.js";import"./arrow-right-BWEeMp_m.js";import"./createLucideIcon-DttRgAr3.js";import"./registry-BNXumi8c.js";import"./info-6iTWcQkn.js";import"./chevron-up-C7I033H0.js";const x=g,U="kaspa:qr34sx8m2v0hd7k5n9tq4wz6c3yfj8e2lpa7rgu5dx0s6kh9m45f",t={utxos:{title:"UTXOs in wallet",description:"How many separate pieces of KAS your wallet holds before and after this transaction."},fee:{title:"Est. Fee",description:"The estimated network fee required to process this transaction on the Kaspa blockchain. The actual fee may vary slightly based on network conditions."},change:{title:"Change to your balance",description:`Just like paying with cash, any extra amount from this transaction will be sent back to your wallet.

This happens when your wallet spends more than the exact amount needed.`}},X=JSON.stringify({transaction:{version:0,inputs:[{previousOutpoint:{transactionId:"ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",index:0}}]}},null,2),d=s=>{const[u,p]=T.useState(!0);return r.jsxs(b,{style:c.container,children:[r.jsx(C,{style:c.trigger,onPress:()=>p(!0),activeOpacity:.7,children:r.jsx(A,{allowFontScaling:!1,style:[h.bodySemiboldMD,c.triggerText],children:"Open sheet"})}),r.jsx(f,{...s,isOpen:u,onClose:()=>p(!1)})]})},te={title:"UTXO/Components/CombineReviewSheet",component:f,parameters:{layout:"fullscreen"},args:{isOpen:!1,onClose:()=>{},onConfirm:()=>{},tokenImage:x,destinationLabel:"To your wallet",networkBadge:"Kaspa",destinationAddress:U,rawDetails:X}},e={render:s=>r.jsx(d,{...s}),args:{title:"Combine UTXOs",subtitle:"48 small UTXOs into 1",rows:[{label:"Amount",value:"31.20 KAS"},{label:"UTXOs in wallet",value:"53 → 6",subValue:"47 fewer after this",info:t.utxos},{label:"Est. Fee",value:"0.00062 KAS",info:t.fee},{label:"Change to your balance",value:"-0.00062 KAS",subValue:"≈ $0.00 USD",info:t.change}]}},a={render:s=>r.jsx(d,{...s}),args:{title:"Combine UTXOs",subtitle:"3 UTXOs into 1",rows:[{label:"Amount",value:"12,482.39 KAS"},{label:"UTXOs in wallet",value:"53 → 51",subValue:"2 fewer after this",info:t.utxos},{label:"Est. Fee",value:"0.00023 KAS",info:t.fee},{label:"Change to your balance",value:"-0.00023 KAS",subValue:"≈ $0.00 USD",info:t.change}]}},n={...a,args:{...a.args,addressCount:3}},o={...e,args:{...e.args,isConfirming:!0}},i={...e,args:{...e.args,subtitle:"200 small UTXOs into 3",rows:(e.args?.rows??[]).map(s=>s.label==="UTXOs in wallet"?{...s,value:"205 → 8",subValue:"197 fewer after this"}:s),isConfirming:!0,progress:{current:1,total:3}}},l={...a,args:{...a.args,isSwipeDisabled:!0}},c=w.create({container:{flex:1,minHeight:600,backgroundColor:v.bg0,alignItems:"center",justifyContent:"center"},trigger:{backgroundColor:O.p500,paddingHorizontal:m.s6,paddingVertical:m.s3,borderRadius:y.full},triggerText:{color:S.t900}});e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => <SheetDemo {...args} />,
  args: {
    title: "Combine UTXOs",
    subtitle: "48 small UTXOs into 1",
    rows: [{
      label: "Amount",
      value: "31.20 KAS"
    }, {
      label: "UTXOs in wallet",
      value: "53 → 6",
      subValue: "47 fewer after this",
      info: INFO.utxos
    }, {
      label: "Est. Fee",
      value: "0.00062 KAS",
      info: INFO.fee
    }, {
      label: "Change to your balance",
      value: "-0.00062 KAS",
      subValue: "≈ $0.00 USD",
      info: INFO.change
    }]
  }
}`,...e.parameters?.docs?.source},description:{story:'Figma "Review — combine small coins" (simple path: all small coins).',...e.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <SheetDemo {...args} />,
  args: {
    title: "Combine UTXOs",
    subtitle: "3 UTXOs into 1",
    rows: [{
      label: "Amount",
      value: "12,482.39 KAS"
    }, {
      label: "UTXOs in wallet",
      value: "53 → 51",
      subValue: "2 fewer after this",
      info: INFO.utxos
    }, {
      label: "Est. Fee",
      value: "0.00023 KAS",
      info: INFO.fee
    }, {
      label: "Change to your balance",
      value: "-0.00023 KAS",
      subValue: "≈ $0.00 USD",
      info: INFO.change
    }]
  }
}`,...a.parameters?.docs?.source},description:{story:'Figma "15 Review" (advanced path: coins picked on Select UTXOs).',...a.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Advanced,
  args: {
    ...Advanced.args,
    addressCount: 3
  }
}`,...n.parameters?.docs?.source},description:{story:`Selected coins belong to 3 addresses: the note "Combining links these
addresses publicly." shows above the rows. Every other story has no note.`,...n.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Simple,
  args: {
    ...Simple.args,
    isConfirming: true
  }
}`,...o.parameters?.docs?.source},description:{story:'Swipe done, waiting for the network: spinner and "Combining…".',...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Simple,
  args: {
    ...Simple.args,
    subtitle: "200 small UTXOs into 3",
    rows: (Simple.args?.rows ?? []).map(row => row.label === "UTXOs in wallet" ? {
      ...row,
      value: "205 → 8",
      subValue: "197 fewer after this"
    } : row),
    isConfirming: true,
    progress: {
      current: 1,
      total: 3
    }
  }
}`,...i.parameters?.docs?.source},description:{story:`200 UTXOs need 3 transactions, so 3 are left; "Combining (1/3)…". Only the
counts are adjusted: the amount and the fee stay the 48-UTXO sample.`,...i.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Advanced,
  args: {
    ...Advanced.args,
    isSwipeDisabled: true
  }
}`,...l.parameters?.docs?.source},description:{story:"The parent blocks the swipe (e.g. fee not ready): dimmed and not draggable.",...l.parameters?.docs?.description}}};const ne=["Simple","Advanced","MultipleAddresses","Confirming","ConfirmingSeveralTransactions","SwipeDisabled"];export{a as Advanced,o as Confirming,i as ConfirmingSeveralTransactions,n as MultipleAddresses,e as Simple,l as SwipeDisabled,ne as __namedExportsOrder,te as default};
