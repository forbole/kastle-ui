import{j as e,V as l,c,s as S,t as u,a as m,f as p,g as f,e as C,w as D,b as x}from"./theme-BlFxaRdx.js";import{r as V}from"./iframe-DH4kvQxh.js";import{k as U}from"./kaspa-logo-DhW_40_v.js";import{a as w}from"./UtxoCoinRow-37SmB2Bp.js";import{s as A,D as j}from"./utxoSort-ZHBMXYfN.js";import{T as g}from"./index-CDPU-QcR.js";import{C as v}from"./CombineCoinsBanner-CLZziCQS.js";import{H as K}from"./HowCoinsWorkSheet-CmFi6ldN.js";import"./preload-helper-Zf8nSx-t.js";import"./AssetImage-COA1A-Yv.js";import"./index-iN_yJ9cV.js";import"./extends-CF3RwP-h.js";import"./index-CijPZ8a-.js";import"./index-CEcIEyel.js";import"./check-Bi1Lz1pd.js";import"./createLucideIcon-CjX5lpwJ.js";import"./registry-BNXumi8c.js";import"./Button-DCONUcN1.js";import"./index-B0xh1Lhv.js";import"./info-Cv_7qltC.js";import"./ActionSheet-C9cKMo4j.js";import"./Animated-DdTTKFbb.js";import"./index-0rCnxOs3.js";import"./index-DkgqwOHa.js";import"./index-CsgIzMqI.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DrRG9qWf.js";import"./index-BDEM4kKo.js";import"./index-DJj4yfGS.js";import"./index-B1U0ZXau.js";import"./Switch-B7DzBPIx.js";import"./x-SsSz7L94.js";const O=U,k="No UTXOs yet",$="Receive KAS to see your UTXOs here.",b=({coins:t,banner:s,tokenImage:y=O,sort:T=j})=>t.length===0?e.jsxs(l,{style:a.empty,children:[e.jsx(g,{allowFontScaling:!1,style:[c.bodySemiboldMD,a.emptyTitle],children:k}),e.jsx(g,{allowFontScaling:!1,style:[c.bodyNormalSM,a.emptyDescription],children:$})]}):e.jsxs(l,{style:a.container,children:[s,e.jsx(l,{style:a.card,children:A(t,T).map((r,h)=>e.jsx(l,{style:h>0&&a.divider,children:e.jsx(w,{tokenImage:y,amount:r.amount,fiat:r.fiat,date:r.date,status:r.status})},r.id))})]}),a=S.create({container:{gap:m.s2},card:{backgroundColor:D["5%"],borderWidth:f.bw1,borderColor:p.b200,borderRadius:C["2xl"],overflow:"hidden"},divider:{borderTopWidth:f.bw1,borderTopColor:p.b400},empty:{alignItems:"center",gap:m.s1,paddingVertical:m.s12},emptyTitle:{color:u.t900},emptyDescription:{color:u.t600}});b.__docgenInfo={description:"",methods:[],displayName:"UtxoTabList",props:{coins:{required:!0,tsType:{name:"Array",elements:[{name:"UtxoTabCoin"}],raw:"UtxoTabCoin[]"},description:""},banner:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:`Slot for the combine banner (kastle-mobile / CombineCoinsBanner).
Pass only when the wallet has 2+ UTXOs (combinable); omit for 1.`},tokenImage:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Coin logo on the left of every row. Defaults to the Kaspa logo.",defaultValue:{value:'require("../../../../assets/kaspa-logo.png")',computed:!0}},sort:{required:!1,tsType:{name:"union",raw:'"newest" | "oldest" | "smallest" | "largest"',elements:[{name:"literal",value:'"newest"'},{name:"literal",value:'"oldest"'},{name:"literal",value:'"smallest"'},{name:"literal",value:'"largest"'}]},description:`Display order: "newest" (default), "oldest", "smallest" or "largest".
Same ids as UtxoSortSheet; pass the id the sheet has ticked.`,defaultValue:{value:'"newest"',computed:!1}}}};const fe={title:"Home/Components/UtxoTabList",component:b,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[t=>e.jsx(l,{style:E.decorator,children:e.jsx(t,{})})]},R=()=>{const[t,s]=V.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(v,{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>s(!0)}),e.jsx(K,{isOpen:t,onClose:()=>s(!1),onPrimaryPress:()=>s(!1)})]})},o={args:{banner:e.jsx(R,{}),coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"},{id:"2",amount:"1.32 KAS",amountValue:1.32,fiat:"≈ $0.26",date:"Dec 2",dateValue:Date.UTC(2026,11,2,9)},{id:"3",amount:"1,250,000.00 KAS",amountValue:125e4,fiat:"≈ $250,000.00",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"maturing"},{id:"4",amount:"3.50 KAS",amountValue:3.5,fiat:"≈ $0.70",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"in-use"},{id:"5",amount:"0.82 KAS",amountValue:.82,fiat:"≈ $0.16",date:"Nov 30",dateValue:Date.UTC(2026,10,30)}]}},n={args:{...o.args,sort:"smallest"}},i={args:{coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"}]}},d={args:{coins:[]}},E=S.create({decorator:{padding:m.s5,backgroundColor:x.bg0}});o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    banner: <BannerWithSheet />,
    coins: [{
      id: "1",
      amount: "12.90 KAS",
      amountValue: 12.9,
      fiat: "≈ $2.58",
      date: "Dec 2",
      dateValue: Date.UTC(2026, 11, 2, 12),
      status: "pending"
    }, {
      id: "2",
      amount: "1.32 KAS",
      amountValue: 1.32,
      fiat: "≈ $0.26",
      date: "Dec 2",
      dateValue: Date.UTC(2026, 11, 2, 9)
    }, {
      id: "3",
      amount: "1,250,000.00 KAS",
      amountValue: 1250000,
      fiat: "≈ $250,000.00",
      date: "Dec 1",
      dateValue: Date.UTC(2026, 11, 1),
      status: "maturing"
    }, {
      id: "4",
      amount: "3.50 KAS",
      amountValue: 3.5,
      fiat: "≈ $0.70",
      date: "Dec 1",
      dateValue: Date.UTC(2026, 11, 1),
      status: "in-use"
    }, {
      id: "5",
      amount: "0.82 KAS",
      amountValue: 0.82,
      fiat: "≈ $0.16",
      date: "Nov 30",
      dateValue: Date.UTC(2026, 10, 30)
    }]
  }
}`,...o.parameters?.docs?.source},description:{story:"2+ UTXOs: combine banner on top, coins in one flat card with dividers.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    sort: "smallest"
  }
}`,...n.parameters?.docs?.source},description:{story:"Same coins with the Smallest sort ticked in UtxoSortSheet: rows reorder by amount.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    coins: [{
      id: "1",
      amount: "12.90 KAS",
      amountValue: 12.9,
      fiat: "≈ $2.58",
      date: "Dec 2",
      dateValue: Date.UTC(2026, 11, 2, 12),
      status: "pending"
    }]
  }
}`,...i.parameters?.docs?.source},description:{story:"One UTXO: nothing to combine, so no banner. Same card.",...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    coins: []
  }
}`,...d.parameters?.docs?.source},description:{story:"No coins yet.",...d.parameters?.docs?.description}}};const ge=["Default","SortedSmallest","SingleCoin","Empty"];export{o as Default,d as Empty,i as SingleCoin,n as SortedSmallest,ge as __namedExportsOrder,fe as default};
