import{k as _}from"./kaspa-logo-DhW_40_v.js";import{j as e,V as s,a as o,c as i,t as a,s as U,b as y,k as P,e as c,f,g as d,w as T,R as C,h as $,p as J}from"./theme-DLIUePk5.js";import{r as h}from"./iframe-B_v4RiQV.js";import{A as G}from"./ActionSheet-CLb-Iowg.js";import{A as Q}from"./AssetImage-qQ4RQEJ8.js";import{I as Y}from"./InfoSheet-Cscr2c_q.js";import{S as Z}from"./SwipeToConfirm-ChVzmpxd.js";import{T as r}from"./index-CigDCEJR.js";import{F as ee}from"./index-IpsOoPKv.js";import{I as D}from"./info-twl_SeLm.js";import{M as j}from"./index-D4NJeCEF.js";import{a as te,C as oe}from"./chevron-up-U2vbP8Ri.js";import"./preload-helper-Zf8nSx-t.js";import"./Animated-BGyupfDZ.js";import"./extends-CF3RwP-h.js";import"./index-CvHUEUWy.js";import"./index-DcjEu_fZ.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-BEvv_Q3G.js";import"./index-BKyyTbGW.js";import"./index-CuzZg_BX.js";import"./index-B350uibm.js";import"./index-D4Jpmtdk.js";import"./index-BbxWhvvL.js";import"./arrow-right-BBzYJTNI.js";import"./createLucideIcon-CpN4RANp.js";import"./registry-BNXumi8c.js";import"./index-9j2gUEJI.js";const k=({isOpen:l,onClose:x,title:w,subtitle:X,tokenImage:K,destinationLabel:z,networkBadge:B="Kaspa",destinationAddress:H,rows:O,addressCount:q=1,rawDetails:A,swipeTitle:L="Swipe to Combine",isConfirming:R=!1,onConfirm:E})=>{const[I,M]=h.useState(!1),[S,F]=h.useState(null),V=h.useRef(null);return h.useEffect(()=>{l||V.current?.reset()},[l]),e.jsx(G,{isOpen:l,onClose:x,closeOnBackdropPress:!R,children:e.jsxs(s,{style:t.container,children:[e.jsx(s,{style:t.handlebarWrapper,children:e.jsx(s,{style:t.handlebar})}),e.jsxs(s,{style:t.header,children:[e.jsx(Q,{variant:"single",image:K,size:o.s10}),e.jsxs(s,{style:t.headerMeta,children:[e.jsx(r,{allowFontScaling:!1,style:[i.bodySemiboldLG,t.title],children:w}),e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalSM,t.subtitle],children:X})]})]}),e.jsx(s,{style:t.divider}),e.jsx(ee,{style:t.scrollView,contentContainerStyle:t.scrollContent,showsVerticalScrollIndicator:!1,children:e.jsxs(s,{style:t.contentSection,children:[e.jsxs(s,{style:t.card,children:[e.jsxs(s,{style:t.destinationHeader,children:[e.jsx(r,{allowFontScaling:!1,style:[i.bodySemiboldSM,t.cardTitle],children:z}),e.jsx(s,{style:t.networkBadge,children:e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalXS,t.networkBadgeText],children:B})})]}),e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalSM,t.address],children:H})]}),q>=2?e.jsxs(s,{style:t.addressNote,children:[e.jsx(D,{size:16,color:a.t600}),e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalSM,t.addressNoteText],children:"Combining links these addresses publicly."})]}):null,e.jsx(s,{style:t.tableCard,children:O.map((n,W)=>e.jsxs(j,{style:[t.tableRow,W<O.length-1&&t.tableRowBorder],onPress:n.info?()=>F(n):void 0,activeOpacity:n.info?.6:1,disabled:!n.info,children:[e.jsxs(s,{style:t.tableLabel,children:[e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalSM,t.tableLabelText],children:n.label}),n.info?e.jsx(D,{size:16,color:a.t900}):null]}),e.jsxs(s,{style:t.tableValue,children:[e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalSM,t.tableValueText],children:n.value}),n.subValue?e.jsx(r,{allowFontScaling:!1,style:[i.bodyNormalXS,t.tableSubValueText],children:n.subValue}):null]})]},n.label))}),A?e.jsxs(s,{children:[e.jsxs(j,{style:t.rawDetailsAccordion,onPress:()=>M(n=>!n),activeOpacity:.7,children:[e.jsx(r,{allowFontScaling:!1,style:[i.bodySemiboldSM,t.rawDetailsLabel],children:"Raw Details"}),I?e.jsx(te,{size:18,color:a.t600}):e.jsx(oe,{size:18,color:a.t600})]}),I?e.jsx(s,{style:t.rawDetailsBody,children:e.jsx(r,{allowFontScaling:!1,style:t.rawDetailsText,children:A})}):null]}):null]})}),e.jsx(s,{style:t.bottomBar,children:e.jsx(Z,{ref:V,title:L,onConfirm:()=>E?.(),isLoading:R})}),e.jsx(s,{style:t.homeIndicator}),e.jsx(Y,{isOpen:!!S,onClose:()=>F(null),title:S?.info?.title??"",description:S?.info?.description??""})]})})},t=U.create({container:{flexShrink:1,backgroundColor:y.bg100,borderTopLeftRadius:c["3xl"],borderTopRightRadius:c["3xl"],borderTopWidth:d.bw1,borderLeftWidth:d.bw1,borderRightWidth:d.bw1,borderColor:f.b300,...$.hard4,paddingHorizontal:o.s2,paddingTop:o.s2},handlebarWrapper:{alignItems:"center",paddingVertical:o.s1,marginBottom:o.s2},handlebar:{width:o.s16,height:4,backgroundColor:y.bg400,borderRadius:c.xs},scrollView:{flexShrink:1},scrollContent:{paddingBottom:o.s4},header:{flexDirection:"row",alignItems:"center",gap:o.s2,paddingHorizontal:o.s3},headerMeta:{flex:1,gap:o.s0_5},title:{color:a.t900},subtitle:{color:a.t500},divider:{height:1,backgroundColor:f.b400,marginHorizontal:o.s3,marginTop:o.s4},contentSection:{paddingHorizontal:o.s3,paddingTop:o.s4,gap:o.s2},card:{backgroundColor:T["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],paddingHorizontal:o.s4,paddingVertical:o.s3,gap:o.s2},destinationHeader:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},cardTitle:{color:a.t900},address:{color:a.t600},networkBadge:{backgroundColor:C.background,borderWidth:d.bw1,borderColor:C.i300,borderRadius:c.full,paddingHorizontal:o.s2,paddingVertical:o.s1},networkBadgeText:{color:C.i800},addressNote:{flexDirection:"row",alignItems:"center",gap:o.s2,paddingHorizontal:o.s1},addressNoteText:{flex:1,color:a.t600},tableCard:{backgroundColor:T["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],overflow:"hidden"},tableRow:{flexDirection:"row",alignItems:"center",paddingHorizontal:o.s4,paddingVertical:o.s3_5,minHeight:50},tableRowBorder:{borderBottomWidth:d.bw1,borderBottomColor:f.b200},tableLabel:{flex:1,flexDirection:"row",alignItems:"center",gap:o.s1_5},tableLabelText:{color:a.t800},tableValue:{alignItems:"flex-end"},tableValueText:{color:a.t800,textAlign:"right"},tableSubValueText:{color:a.t600,textAlign:"right"},rawDetailsAccordion:{flexDirection:"row",alignItems:"center",paddingVertical:o.s3,gap:o.s3},rawDetailsLabel:{flex:1,color:a.t600},rawDetailsBody:{backgroundColor:T["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],padding:o.s4},rawDetailsText:{color:a.t600,fontSize:P.xs,fontFamily:"monospace",lineHeight:18},bottomBar:{paddingHorizontal:o.s3,paddingTop:o.s3,backgroundColor:y.bg100},homeIndicator:{height:34}});k.__docgenInfo={description:`Review sheet for "Combine UTXOs" — a transaction to your own wallet
(Figma "Review — combine small coins", simple and advanced paths).

The two Figma paths share one layout and differ only in the strings passed
in (subtitle, amounts, UTXO counts), so there is no \`variant\` prop.
Layout follows \`explore/KaspaSignTxSheet\`: header, destination card, rows
card, Raw Details accordion, swipe to confirm.`,methods:[],displayName:"CombineReviewSheet",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:"Controls sheet visibility."},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Backdrop / drag down."},title:{required:!0,tsType:{name:"string"},description:'Header title, e.g. "Combine UTXOs".'},subtitle:{required:!0,tsType:{name:"string"},description:'Header line under the title, e.g. "48 small UTXOs into 1".'},tokenImage:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Token logo in the header (Kaspa)."},destinationLabel:{required:!0,tsType:{name:"string"},description:'Destination card heading, e.g. "To your wallet".'},networkBadge:{required:!1,tsType:{name:"string"},description:'Network badge on the destination card, e.g. "Kaspa".',defaultValue:{value:'"Kaspa"',computed:!1}},destinationAddress:{required:!0,tsType:{name:"string"},description:"Full destination address (wraps)."},rows:{required:!0,tsType:{name:"Array",elements:[{name:"CombineReviewRow"}],raw:"CombineReviewRow[]"},description:"Summary rows (amount, UTXOs in wallet, fee, change), rendered in order."},addressCount:{required:!1,tsType:{name:"number"},description:`Pass the number of distinct addresses the selected UTXOs belong to; the
note "Combining links these addresses publicly." shows when >= 2. Default 1 (no note).`,defaultValue:{value:"1",computed:!1}},rawDetails:{required:!1,tsType:{name:"string"},description:'Raw JSON shown in the expandable "Raw Details" section. Omit to hide it.'},swipeTitle:{required:!1,tsType:{name:"string"},description:"Swipe label.",defaultValue:{value:'"Swipe to Combine"',computed:!1}},isConfirming:{required:!1,tsType:{name:"boolean"},description:"Show the swipe control's loading state once confirmed.",defaultValue:{value:"false",computed:!1}},onConfirm:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Swipe completed."}}};const se=_,ae="kaspa:qr34sx8m2v0hd7k5n9tq4wz6c3yfj8e2lpa7rgu5dx0s6kh9m45f",m={utxos:{title:"UTXOs in wallet",description:"How many separate pieces of KAS your wallet holds before and after this transaction."},fee:{title:"Est. Fee",description:"The estimated network fee required to process this transaction on the Kaspa blockchain. The actual fee may vary slightly based on network conditions."},change:{title:"Change to your balance",description:`Just like paying with cash, any extra amount from this transaction will be sent back to your wallet.

This happens when your wallet spends more than the exact amount needed.`}},ne=JSON.stringify({transaction:{version:0,inputs:[{previousOutpoint:{transactionId:"ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",index:0}}]}},null,2),N=l=>{const[x,w]=h.useState(!0);return e.jsxs(s,{style:v.container,children:[e.jsx(j,{style:v.trigger,onPress:()=>w(!0),activeOpacity:.7,children:e.jsx(r,{allowFontScaling:!1,style:[i.bodySemiboldMD,v.triggerText],children:"Open sheet"})}),e.jsx(k,{...l,isOpen:x,onClose:()=>w(!1)})]})},Ue={title:"UTXO/Components/CombineReviewSheet",component:k,parameters:{layout:"fullscreen"},args:{isOpen:!1,onClose:()=>{},onConfirm:()=>{},tokenImage:se,destinationLabel:"To your wallet",networkBadge:"Kaspa",destinationAddress:ae,rawDetails:ne}},p={render:l=>e.jsx(N,{...l}),args:{title:"Combine UTXOs",subtitle:"48 small UTXOs into 1",rows:[{label:"Amount",value:"31.20 KAS"},{label:"UTXOs in wallet",value:"53 → 6",subValue:"47 fewer after this",info:m.utxos},{label:"Est. Fee",value:"0.00062 KAS",info:m.fee},{label:"Change to your balance",value:"-0.00062 KAS",subValue:"≈ $0.00 USD",info:m.change}]}},u={render:l=>e.jsx(N,{...l}),args:{title:"Combine UTXOs",subtitle:"3 UTXOs into 1",rows:[{label:"Amount",value:"12,482.39 KAS"},{label:"UTXOs in wallet",value:"53 → 51",subValue:"2 fewer after this",info:m.utxos},{label:"Est. Fee",value:"0.00023 KAS",info:m.fee},{label:"Change to your balance",value:"-0.00023 KAS",subValue:"≈ $0.00 USD",info:m.change}]}},b={...u,args:{...u.args,addressCount:3}},g={...p,args:{...p.args,isConfirming:!0}},v=U.create({container:{flex:1,minHeight:600,backgroundColor:y.bg0,alignItems:"center",justifyContent:"center"},trigger:{backgroundColor:J.p500,paddingHorizontal:o.s6,paddingVertical:o.s3,borderRadius:c.full},triggerText:{color:a.t900}});p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:'Figma "Review — combine small coins" (simple path: all small coins).',...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:'Figma "15 Review" (advanced path: coins picked on Select UTXOs).',...u.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...Advanced,
  args: {
    ...Advanced.args,
    addressCount: 3
  }
}`,...b.parameters?.docs?.source},description:{story:`Selected coins belong to 3 addresses: the note "Combining links these
addresses publicly." shows above the rows. Every other story has no note.`,...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Simple,
  args: {
    ...Simple.args,
    isConfirming: true
  }
}`,...g.parameters?.docs?.source},description:{story:"Swipe done, waiting for the network: the swipe control shows its spinner.",...g.parameters?.docs?.description}}};const Ne=["Simple","Advanced","MultipleAddresses","Confirming"];export{u as Advanced,g as Confirming,b as MultipleAddresses,p as Simple,Ne as __namedExportsOrder,Ue as default};
