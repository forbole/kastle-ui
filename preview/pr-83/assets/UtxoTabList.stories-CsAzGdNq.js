import{j as e,V as m,c,s as b,t as p,a as l,f,g,e as x,w as V,b as U}from"./theme-Dr8zf4tD.js";import{r as y}from"./iframe-C1dLRyAq.js";import{k as w}from"./kaspa-logo-DhW_40_v.js";import{a as A}from"./UtxoCoinRow-BsY-byZl.js";import{s as j,D as v}from"./utxoSort-ZHBMXYfN.js";import{T as S}from"./index-B7gaI1EP.js";import{C as K}from"./CombineCoinsBanner-mZ4KXM11.js";import{H as O}from"./HowCoinsWorkSheet-Dke0ofQU.js";import"./preload-helper-Zf8nSx-t.js";import"./AssetImage-BP2XpSo3.js";import"./index-CspXIBad.js";import"./extends-CF3RwP-h.js";import"./index-DRDaIGXs.js";import"./index-CdIQ5qGt.js";import"./minus-J_GyJsFW.js";import"./createLucideIcon-Bz5Dl0iJ.js";import"./registry-BNXumi8c.js";import"./check-RyY3Htu_.js";import"./Button-BCRCdhuU.js";import"./index-FL4iXM47.js";import"./info-Bp1MA2Ij.js";import"./ActionSheet-Bauyjnbl.js";import"./Animated-FQ8iU8vb.js";import"./index-BTTIiy7Y.js";import"./index-BUl4bRvk.js";import"./index-_KcpKz73.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DM1j85TR.js";import"./index-kYxBXBeh.js";import"./index-DepFSd3T.js";import"./index-DqoIeg-l.js";import"./Switch-By_XHr03.js";import"./x-DClssBW2.js";const k=w,$="No UTXOs yet",R="Receive KAS to see your UTXOs here.",T=({coins:t,banner:s,tokenImage:h=k,sort:u=v})=>{const C=y.useMemo(()=>j(t,u),[t,u]);return t.length===0?e.jsxs(m,{style:a.empty,children:[e.jsx(S,{allowFontScaling:!1,style:[c.bodySemiboldMD,a.emptyTitle],children:$}),e.jsx(S,{allowFontScaling:!1,style:[c.bodyNormalSM,a.emptyDescription],children:R})]}):e.jsxs(m,{style:a.container,children:[s,e.jsx(m,{style:a.card,children:C.map((r,D)=>e.jsx(m,{style:D>0&&a.divider,children:e.jsx(A,{tokenImage:h,amount:r.amount,fiat:r.fiat,date:r.date,status:r.status})},r.id))})]})},a=b.create({container:{gap:l.s2},card:{backgroundColor:V["5%"],borderWidth:g.bw1,borderColor:f.b200,borderRadius:x["2xl"],overflow:"hidden"},divider:{borderTopWidth:g.bw1,borderTopColor:f.b400},empty:{alignItems:"center",gap:l.s1,paddingVertical:l.s12},emptyTitle:{color:p.t900},emptyDescription:{color:p.t600}});T.__docgenInfo={description:"",methods:[],displayName:"UtxoTabList",props:{coins:{required:!0,tsType:{name:"Array",elements:[{name:"UtxoTabCoin"}],raw:"UtxoTabCoin[]"},description:""},banner:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:`Slot for the combine banner (kastle-mobile / CombineCoinsBanner).
Pass only when the wallet has 2+ UTXOs (combinable); omit for 1.`},tokenImage:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Coin logo on the left of every row. Defaults to the Kaspa logo.",defaultValue:{value:'require("../../../../assets/kaspa-logo.png")',computed:!0}},sort:{required:!1,tsType:{name:"union",raw:'"newest" | "oldest" | "smallest" | "largest"',elements:[{name:"literal",value:'"newest"'},{name:"literal",value:'"oldest"'},{name:"literal",value:'"smallest"'},{name:"literal",value:'"largest"'}]},description:`Display order: "newest" (default), "oldest", "smallest" or "largest".
Same ids as UtxoSortSheet; pass the id the sheet has ticked.`,defaultValue:{value:'"newest"',computed:!1}}}};const Se={title:"Home/Components/UtxoTabList",component:T,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},decorators:[t=>e.jsx(m,{style:I.decorator,children:e.jsx(t,{})})]},E=()=>{const[t,s]=y.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(K,{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>s(!0)}),e.jsx(O,{isOpen:t,onClose:()=>s(!1),onPrimaryPress:()=>s(!1)})]})},o={args:{banner:e.jsx(E,{}),coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"},{id:"2",amount:"1.32 KAS",amountValue:1.32,fiat:"≈ $0.26",date:"Dec 2",dateValue:Date.UTC(2026,11,2,9)},{id:"3",amount:"1,250,000.00 KAS",amountValue:125e4,fiat:"≈ $250,000.00",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"maturing"},{id:"4",amount:"3.50 KAS",amountValue:3.5,fiat:"≈ $0.70",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"in-use"},{id:"5",amount:"0.82 KAS",amountValue:.82,fiat:"≈ $0.16",date:"Nov 30",dateValue:Date.UTC(2026,10,30)}]}},n={args:{...o.args,sort:"smallest"}},i={args:{coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"}]}},d={args:{coins:[]}},I=b.create({decorator:{padding:l.s5,backgroundColor:U.bg0}});o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:"No coins yet.",...d.parameters?.docs?.description}}};const be=["Default","SortedSmallest","SingleCoin","Empty"];export{o as Default,d as Empty,i as SingleCoin,n as SortedSmallest,be as __namedExportsOrder,Se as default};
