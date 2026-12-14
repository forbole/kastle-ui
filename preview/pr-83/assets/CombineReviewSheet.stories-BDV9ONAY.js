import{k as E}from"./kaspa-logo-DhW_40_v.js";import{j as e,V as o,a,c as i,t as n,s as V,b as w,k as W,e as c,f,g as d,w as S,R as T,h as M,p as _}from"./theme-BlFxaRdx.js";import{r as g}from"./iframe-DH4kvQxh.js";import{A as $}from"./ActionSheet-C9cKMo4j.js";import{A as P}from"./AssetImage-COA1A-Yv.js";import{I as J}from"./InfoSheet-BClogw8-.js";import{S as G}from"./SwipeToConfirm-P2fwSzGY.js";import{T as s}from"./index-CDPU-QcR.js";import{F as Q}from"./index-DkgqwOHa.js";import{M as v}from"./index-CEcIEyel.js";import{I as Y}from"./info-Cv_7qltC.js";import{a as Z,C as ee}from"./chevron-up-C_HLlIEh.js";import"./preload-helper-Zf8nSx-t.js";import"./Animated-DdTTKFbb.js";import"./extends-CF3RwP-h.js";import"./index-0rCnxOs3.js";import"./index-CijPZ8a-.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DrRG9qWf.js";import"./index-iN_yJ9cV.js";import"./index-BDEM4kKo.js";import"./index-DJj4yfGS.js";import"./index-B1U0ZXau.js";import"./index-B0xh1Lhv.js";import"./arrow-right-D7uHMCFb.js";import"./createLucideIcon-CjX5lpwJ.js";import"./registry-BNXumi8c.js";import"./index-CsgIzMqI.js";const j=({isOpen:l,onClose:y,title:h,subtitle:U,tokenImage:X,destinationLabel:K,networkBadge:N="Kaspa",destinationAddress:B,rows:O,rawDetails:k,swipeTitle:H="Swipe to Combine",isConfirming:R=!1,onConfirm:q})=>{const[A,z]=g.useState(!1),[x,I]=g.useState(null),F=g.useRef(null);return g.useEffect(()=>{l||F.current?.reset()},[l]),e.jsx($,{isOpen:l,onClose:y,closeOnBackdropPress:!R,children:e.jsxs(o,{style:t.container,children:[e.jsx(o,{style:t.handlebarWrapper,children:e.jsx(o,{style:t.handlebar})}),e.jsxs(o,{style:t.header,children:[e.jsx(P,{variant:"single",image:X,size:a.s10}),e.jsxs(o,{style:t.headerMeta,children:[e.jsx(s,{allowFontScaling:!1,style:[i.bodySemiboldLG,t.title],children:h}),e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalSM,t.subtitle],children:U})]})]}),e.jsx(o,{style:t.divider}),e.jsx(Q,{style:t.scrollView,contentContainerStyle:t.scrollContent,showsVerticalScrollIndicator:!1,children:e.jsxs(o,{style:t.contentSection,children:[e.jsxs(o,{style:t.card,children:[e.jsxs(o,{style:t.destinationHeader,children:[e.jsx(s,{allowFontScaling:!1,style:[i.bodySemiboldSM,t.cardTitle],children:K}),e.jsx(o,{style:t.networkBadge,children:e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalXS,t.networkBadgeText],children:N})})]}),e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalSM,t.address],children:B})]}),e.jsx(o,{style:t.tableCard,children:O.map((r,L)=>e.jsxs(v,{style:[t.tableRow,L<O.length-1&&t.tableRowBorder],onPress:r.info?()=>I(r):void 0,activeOpacity:r.info?.6:1,disabled:!r.info,children:[e.jsxs(o,{style:t.tableLabel,children:[e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalSM,t.tableLabelText],children:r.label}),r.info?e.jsx(Y,{size:16,color:n.t900}):null]}),e.jsxs(o,{style:t.tableValue,children:[e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalSM,t.tableValueText],children:r.value}),r.subValue?e.jsx(s,{allowFontScaling:!1,style:[i.bodyNormalXS,t.tableSubValueText],children:r.subValue}):null]})]},r.label))}),k?e.jsxs(o,{children:[e.jsxs(v,{style:t.rawDetailsAccordion,onPress:()=>z(r=>!r),activeOpacity:.7,children:[e.jsx(s,{allowFontScaling:!1,style:[i.bodySemiboldSM,t.rawDetailsLabel],children:"Raw Details"}),A?e.jsx(Z,{size:18,color:n.t600}):e.jsx(ee,{size:18,color:n.t600})]}),A?e.jsx(o,{style:t.rawDetailsBody,children:e.jsx(s,{allowFontScaling:!1,style:t.rawDetailsText,children:k})}):null]}):null]})}),e.jsx(o,{style:t.bottomBar,children:e.jsx(G,{ref:F,title:H,onConfirm:()=>q?.(),isLoading:R})}),e.jsx(o,{style:t.homeIndicator}),e.jsx(J,{isOpen:!!x,onClose:()=>I(null),title:x?.info?.title??"",description:x?.info?.description??""})]})})},t=V.create({container:{flexShrink:1,backgroundColor:w.bg100,borderTopLeftRadius:c["3xl"],borderTopRightRadius:c["3xl"],borderTopWidth:d.bw1,borderLeftWidth:d.bw1,borderRightWidth:d.bw1,borderColor:f.b300,...M.hard4,paddingHorizontal:a.s2,paddingTop:a.s2},handlebarWrapper:{alignItems:"center",paddingVertical:a.s1,marginBottom:a.s2},handlebar:{width:a.s16,height:4,backgroundColor:w.bg400,borderRadius:c.xs},scrollView:{flexShrink:1},scrollContent:{paddingBottom:a.s4},header:{flexDirection:"row",alignItems:"center",gap:a.s2,paddingHorizontal:a.s3},headerMeta:{flex:1,gap:a.s0_5},title:{color:n.t900},subtitle:{color:n.t500},divider:{height:1,backgroundColor:f.b400,marginHorizontal:a.s3,marginTop:a.s4},contentSection:{paddingHorizontal:a.s3,paddingTop:a.s4,gap:a.s2},card:{backgroundColor:S["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],paddingHorizontal:a.s4,paddingVertical:a.s3,gap:a.s2},destinationHeader:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},cardTitle:{color:n.t900},address:{color:n.t600},networkBadge:{backgroundColor:T.background,borderWidth:d.bw1,borderColor:T.i300,borderRadius:c.full,paddingHorizontal:a.s2,paddingVertical:a.s1},networkBadgeText:{color:T.i800},tableCard:{backgroundColor:S["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],overflow:"hidden"},tableRow:{flexDirection:"row",alignItems:"center",paddingHorizontal:a.s4,paddingVertical:a.s3_5,minHeight:50},tableRowBorder:{borderBottomWidth:d.bw1,borderBottomColor:f.b200},tableLabel:{flex:1,flexDirection:"row",alignItems:"center",gap:a.s1_5},tableLabelText:{color:n.t800},tableValue:{alignItems:"flex-end"},tableValueText:{color:n.t800,textAlign:"right"},tableSubValueText:{color:n.t600,textAlign:"right"},rawDetailsAccordion:{flexDirection:"row",alignItems:"center",paddingVertical:a.s3,gap:a.s3},rawDetailsLabel:{flex:1,color:n.t600},rawDetailsBody:{backgroundColor:S["5%"],borderWidth:d.bw1,borderColor:f.b200,borderRadius:c["2xl"],padding:a.s4},rawDetailsText:{color:n.t600,fontSize:W.xs,fontFamily:"monospace",lineHeight:18},bottomBar:{paddingHorizontal:a.s3,paddingTop:a.s3,backgroundColor:w.bg100},homeIndicator:{height:34}});j.__docgenInfo={description:`Review sheet for "Combine UTXOs" — a transaction to your own wallet
(Figma "Review — combine small coins", simple and advanced paths).

The two Figma paths share one layout and differ only in the strings passed
in (subtitle, amounts, UTXO counts), so there is no \`variant\` prop.
Layout follows \`explore/KaspaSignTxSheet\`: header, destination card, rows
card, Raw Details accordion, swipe to confirm.`,methods:[],displayName:"CombineReviewSheet",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:"Controls sheet visibility."},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Backdrop / drag down."},title:{required:!0,tsType:{name:"string"},description:'Header title, e.g. "Combine UTXOs".'},subtitle:{required:!0,tsType:{name:"string"},description:'Header line under the title, e.g. "48 small UTXOs into 1".'},tokenImage:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Token logo in the header (Kaspa)."},destinationLabel:{required:!0,tsType:{name:"string"},description:'Destination card heading, e.g. "To your wallet".'},networkBadge:{required:!1,tsType:{name:"string"},description:'Network badge on the destination card, e.g. "Kaspa".',defaultValue:{value:'"Kaspa"',computed:!1}},destinationAddress:{required:!0,tsType:{name:"string"},description:"Full destination address (wraps)."},rows:{required:!0,tsType:{name:"Array",elements:[{name:"CombineReviewRow"}],raw:"CombineReviewRow[]"},description:"Summary rows (amount, UTXOs in wallet, fee, change), rendered in order."},rawDetails:{required:!1,tsType:{name:"string"},description:'Raw JSON shown in the expandable "Raw Details" section. Omit to hide it.'},swipeTitle:{required:!1,tsType:{name:"string"},description:"Swipe label.",defaultValue:{value:'"Swipe to Combine"',computed:!1}},isConfirming:{required:!1,tsType:{name:"boolean"},description:"Show the swipe control's loading state once confirmed.",defaultValue:{value:"false",computed:!1}},onConfirm:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Swipe completed."}}};const te=E,ae="kaspa:qr34sx8m2v0hd7k5n9tq4wz6c3yfj8e2lpa7rgu5dx0s6kh9m45f",u={utxos:{title:"UTXOs in wallet",description:"How many separate pieces of KAS your wallet holds before and after this transaction."},fee:{title:"Est. Fee",description:"The estimated network fee required to process this transaction on the Kaspa blockchain. The actual fee may vary slightly based on network conditions."},change:{title:"Change to your balance",description:`Just like paying with cash, any extra amount from this transaction will be sent back to your wallet.

This happens when your wallet spends more than the exact amount needed.`}},oe=JSON.stringify({transaction:{version:0,inputs:[{previousOutpoint:{transactionId:"ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",index:0}}]}},null,2),D=l=>{const[y,h]=g.useState(!0);return e.jsxs(o,{style:C.container,children:[e.jsx(v,{style:C.trigger,onPress:()=>h(!0),activeOpacity:.7,children:e.jsx(s,{allowFontScaling:!1,style:[i.bodySemiboldMD,C.triggerText],children:"Open sheet"})}),e.jsx(j,{...l,isOpen:y,onClose:()=>h(!1)})]})},Ve={title:"UTXO/Components/CombineReviewSheet",component:j,parameters:{layout:"fullscreen"},args:{isOpen:!1,onClose:()=>{},onConfirm:()=>{},tokenImage:te,destinationLabel:"To your wallet",networkBadge:"Kaspa",destinationAddress:ae,rawDetails:oe}},p={render:l=>e.jsx(D,{...l}),args:{title:"Combine UTXOs",subtitle:"48 small UTXOs into 1",rows:[{label:"Amount",value:"31.20 KAS"},{label:"UTXOs in wallet",value:"53 → 6",subValue:"47 fewer after this",info:u.utxos},{label:"Est. Fee",value:"0.00062 KAS",info:u.fee},{label:"Change to your balance",value:"-0.00062 KAS",subValue:"≈ $0.00 USD",info:u.change}]}},m={render:l=>e.jsx(D,{...l}),args:{title:"Combine UTXOs",subtitle:"3 UTXOs into 1",rows:[{label:"Amount",value:"12,482.39 KAS"},{label:"UTXOs in wallet",value:"53 → 51",subValue:"2 fewer after this",info:u.utxos},{label:"Est. Fee",value:"0.00023 KAS",info:u.fee},{label:"Change to your balance",value:"-0.00023 KAS",subValue:"≈ $0.00 USD",info:u.change}]}},b={...p,args:{...p.args,isConfirming:!0}},C=V.create({container:{flex:1,minHeight:600,backgroundColor:w.bg0,alignItems:"center",justifyContent:"center"},trigger:{backgroundColor:_.p500,paddingHorizontal:a.s6,paddingVertical:a.s3,borderRadius:c.full},triggerText:{color:n.t900}});p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:'Figma "Review — combine small coins" (simple path: all small coins).',...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source},description:{story:'Figma "15 Review" (advanced path: coins picked on Select UTXOs).',...m.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...Simple,
  args: {
    ...Simple.args,
    isConfirming: true
  }
}`,...b.parameters?.docs?.source},description:{story:"Swipe done, waiting for the network: the swipe control shows its spinner.",...b.parameters?.docs?.description}}};const De=["Simple","Advanced","Confirming"];export{m as Advanced,b as Confirming,p as Simple,De as __namedExportsOrder,Ve as default};
