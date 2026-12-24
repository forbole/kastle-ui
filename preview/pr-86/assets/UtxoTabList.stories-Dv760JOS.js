import{J as Ee,a0 as fe,I as we,_ as Xe,u as qe,V as w,s as de,j as l,c as se,t as ie,a as B,f as ye,g as be,e as Ye,w as Ge,b as ze}from"./theme-DiFzv5sX.js";import{r as v}from"./iframe-BEwYE2O5.js";import{k as Je}from"./kaspa-logo-DhW_40_v.js";import{a as Qe}from"./UtxoCoinRow-CV-nf0mL.js";import{s as Ze,D as et}from"./utxoSort-ZHBMXYfN.js";import{T as le}from"./index-D0zARIga.js";import{_ as tt}from"./extends-CF3RwP-h.js";import{u as nt}from"./index-C_TeFeUr.js";import{C as rt}from"./CombineCoinsBanner-Bg7-B7_W.js";import{H as at}from"./HowCoinsWorkSheet-BJITD_0A.js";import"./preload-helper-Zf8nSx-t.js";import"./AssetImage-B-xajZrD.js";import"./index-BVVGmeMu.js";import"./index-TZ5_j8T9.js";import"./minus-_qLeRAZe.js";import"./createLucideIcon-DW7M6Hoc.js";import"./registry-BNXumi8c.js";import"./check-CqF3HZKU.js";import"./Button-DeAGwmLO.js";import"./index-x-AcYwTf.js";import"./info-CpAQRy0a.js";import"./ActionSheet-DpBNQJdh.js";import"./Animated-bjDUDfy8.js";import"./index-p0cirdxR.js";import"./index-Bg-x6qRc.js";import"./index-DFAa_mEQ.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-CfG4UmrA.js";import"./index-DtOCvrIo.js";import"./index-Cjy6pKBw.js";import"./index-r1_9Ps8Z.js";import"./Switch-DlpBQllv.js";import"./x-CxdetJa5.js";var ot=()=>{};function st(){var e=!1;if(Ee)try{var t={};Object.defineProperty(t,"passive",{get(){return e=!0,!1}}),window.addEventListener("test",null,t),window.removeEventListener("test",null,t)}catch{}return e}var it=st();function lt(e){return e==null?!1:it?e:!!e.capture}function ut(){return this.cancelBubble}function dt(){return this.defaultPrevented}function ct(e){return e.nativeEvent=e,e.persist=ot,e.isDefaultPrevented=dt,e.isPropagationStopped=ut,e}function u(e,t,r,s){var a=lt(s),i=n=>r(ct(n));return e.addEventListener(t,i,a),function(){e?.removeEventListener(t,i,a)}}var mt=()=>typeof window<"u"&&window.PointerEvent!=null,g="keyboard",c="keyboard",R,N,$=!1,vt=new Set,F="keyboard",V="mouse",re="touch",pt="blur",Ce="contextmenu",ft="focus",yt="keydown",Oe="mousedown",xe="mousemove",De="mouseup",Le="pointerdown",Ue="pointermove",Me="scroll",Ie="selectionchange",Ve="touchcancel",He="touchmove",ke="touchstart",bt="visibilitychange",ge={passive:!0},m={capture:!0,passive:!0};function _e(){(R!=null||N!=null)&&(R!=null&&(c=R,R=null),N!=null&&(g=N,N=null),P())}function gt(){R=c,N=g,g=F,c=F,P(),$=!1}function ht(){_e()}function St(e){e.metaKey||e.altKey||e.ctrlKey||c!==F&&(c=F,g=F,P())}function Pt(){document.visibilityState!=="hidden"&&_e()}function b(e){var t=e.type;if(mt()){if(t===Le){g!==e.pointerType&&(c=e.pointerType,g=e.pointerType,P());return}if(t===Ue){c!==e.pointerType&&(c=e.pointerType,P());return}}else{if($||(t===Oe&&g!==V&&(c=V,g=V,P()),t===xe&&c!==V&&(c=V,P())),t===ke){$=!0,e.touches&&e.touches.length>1&&($=!1),g!==re&&(c=re,g=re,P());return}(t===Ce||t===De||t===Ie||t===Me||t===Ve||t===He)&&($=!1)}}Ee&&(u(window,pt,gt,ge),u(window,ft,ht,ge),u(document,yt,St,m),u(document,bt,Pt,m),u(document,Le,b,m),u(document,Ue,b,m),u(document,Ce,b,m),u(document,Oe,b,m),u(document,xe,b,m),u(document,De,b,m),u(document,Ve,b,m),u(document,He,b,m),u(document,ke,b,m),u(document,Ie,b,m),u(document,Me,b,m));function P(){var e={activeModality:g,modality:c};vt.forEach(t=>{t(e)})}function Tt(){return c}function H(e,t){var r=fe(()=>new Map),s=fe(()=>(a,i)=>{var n=r.get(a);n?.(),i==null&&(r.delete(a),i=()=>{});var d=u(a,e,i,t);return r.set(a,d),d});return we(()=>()=>{r.forEach(a=>{a()}),r.clear()},[r]),s}var Et={},k={passive:!0},he="react-gui:hover:lock",Se="react-gui:hover:unlock",wt=()=>typeof window<"u"&&window.PointerEvent!=null;function Pe(e,t,r){var s=document.createEvent("CustomEvent"),a=Et,i=a.bubbles,n=i===void 0?!0:i,d=a.cancelable,p=d===void 0?!0:d,h=a.detail;s.initCustomEvent(t,n,p,h),e.dispatchEvent(s)}function ae(e){var t=e.pointerType;return t??Tt()}function Ct(e,t){var r=t.contain,s=t.disabled,a=t.onHoverStart,i=t.onHoverChange,n=t.onHoverUpdate,d=t.onHoverEnd,p=wt(),h=H(p?"pointermove":"mousemove",k),W=H(p?"pointerenter":"mouseenter",k),U=H(p?"pointerleave":"mouseleave",k),C=H(he,k),M=H(Se,k);we(()=>{var S=e.current;if(S!==null){var I=function(o){d?.(o),i?.(!1),h(S,null),U(S,null)},X=function(o){var f=e.current;f!=null&&ae(o)!=="touch"&&(r&&Pe(f,Se),I(o))},q=function(o){ae(o)!=="touch"&&n!=null&&(o.x==null&&(o.x=o.clientX),o.y==null&&(o.y=o.clientY),n(o))},O=function(o){a?.(o),i?.(!0),n!=null&&h(S,s?null:q),U(S,s?null:X)},Y=function(o){var f=e.current;if(f!=null&&ae(o)!=="touch"){r&&Pe(f,he),O(o);var G=function(D){D.target!==f&&I(o)},J=function(D){D.target!==f&&O(o)};C(f,s?null:G),M(f,s?null:J)}};W(S,s?null:Y)}},[W,h,U,C,M,r,s,a,i,n,d,e])}var Ot=["children","delayLongPress","delayPressIn","delayPressOut","disabled","onBlur","onContextMenu","onFocus","onHoverIn","onHoverOut","onKeyDown","onLongPress","onPress","onPressMove","onPressIn","onPressOut","style","tabIndex","testOnly_hovered","testOnly_pressed"];function xt(e,t){var r=e.children,s=e.delayLongPress,a=e.delayPressIn,i=e.delayPressOut,n=e.disabled,d=e.onBlur,p=e.onContextMenu,h=e.onFocus,W=e.onHoverIn,U=e.onHoverOut,C=e.onKeyDown,M=e.onLongPress,S=e.onPress,I=e.onPressMove,X=e.onPressIn,q=e.onPressOut,O=e.style,Y=e.tabIndex,x=e.testOnly_hovered,o=e.testOnly_pressed,f=Xe(e,Ot),G=oe(x===!0),J=G[0],Q=G[1],D=oe(!1),Ke=D[0],z=D[1],me=oe(o===!0),je=me[0],ve=me[1],T=v.useRef(null),Re=qe(t,T),Ne=v.useMemo(()=>({delayLongPress:s,delayPressStart:a,delayPressEnd:i,disabled:n,onLongPress:M,onPress:S,onPressChange:ve,onPressStart:X,onPressMove:I,onPressEnd:q}),[s,a,i,n,M,S,X,I,q,ve]),Z=nt(T,Ne),ee=Z.onContextMenu,te=Z.onKeyDown;Ct(T,{contain:!0,disabled:n,onHoverChange:Q,onHoverStart:W,onHoverEnd:U});var pe={hovered:J,focused:Ke,pressed:je},$e=v.useCallback(y=>{y.nativeEvent.target===T.current&&(z(!1),d?.(y))},[T,z,d]),Be=v.useCallback(y=>{y.nativeEvent.target===T.current&&(z(!0),h?.(y))},[T,z,h]),Fe=v.useCallback(y=>{ee?.(y),p?.(y)},[p,ee]),We=v.useCallback(y=>{te?.(y),C?.(y)},[C,te]),ne;return Y!==void 0?ne=Y:ne=n?-1:0,v.createElement(w,tt({},f,Z,{"aria-disabled":n,onBlur:$e,onContextMenu:Fe,onFocus:Be,onKeyDown:We,ref:Re,style:[n?Te.disabled:Te.active,typeof O=="function"?O(pe):O],tabIndex:ne}),typeof r=="function"?r(pe):r)}function oe(e){var t=v.useState(!1),r=t[0],s=t[1];return[r||e,s]}var Te=de.create({active:{cursor:"pointer",touchAction:"manipulation"},disabled:{pointerEvents:"box-none"}}),Ae=v.memo(v.forwardRef(xt));Ae.displayName="Pressable";const Dt=Je,Lt={available:"Available",pending:"Pending",maturing:"Maturing","in-use":"In use"},Ut="No UTXOs yet",Mt="Receive KAS to see your UTXOs here.",ce=({coins:e,banner:t,tokenImage:r=Dt,sort:s=et,onPressCoin:a})=>{const i=v.useMemo(()=>Ze(e,s),[e,s]);return e.length===0?l.jsxs(w,{style:L.empty,children:[l.jsx(le,{allowFontScaling:!1,style:[se.bodySemiboldMD,L.emptyTitle],children:Ut}),l.jsx(le,{allowFontScaling:!1,style:[se.bodyNormalSM,L.emptyDescription],children:Mt})]}):l.jsxs(w,{style:L.container,children:[t,l.jsx(w,{style:L.card,children:i.map((n,d)=>{const p=l.jsx(Qe,{tokenImage:r,amount:n.amount,fiat:n.fiat,date:n.date,status:n.status});return l.jsx(w,{style:d>0&&L.divider,children:a?l.jsx(Ae,{onPress:()=>a(n.id),accessibilityRole:"button",accessibilityLabel:[`Select ${n.amount}`,n.date,n.status&&Lt[n.status]].filter(Boolean).join(", "),children:p}):p},n.id)})})]})},L=de.create({container:{gap:B.s2},card:{backgroundColor:Ge["5%"],borderWidth:be.bw1,borderColor:ye.b200,borderRadius:Ye["2xl"],overflow:"hidden"},divider:{borderTopWidth:be.bw1,borderTopColor:ye.b400},empty:{alignItems:"center",gap:B.s1,paddingVertical:B.s12},emptyTitle:{color:ie.t900},emptyDescription:{color:ie.t600}});ce.__docgenInfo={description:"",methods:[],displayName:"UtxoTabList",props:{coins:{required:!0,tsType:{name:"Array",elements:[{name:"UtxoTabCoin"}],raw:"UtxoTabCoin[]"},description:""},banner:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:`Slot for the combine banner (kastle-mobile / CombineCoinsBanner).
Pass only when the wallet has 2+ UTXOs (combinable); omit for 1.`},tokenImage:{required:!1,tsType:{name:"ImageSourcePropType"},description:"Coin logo on the left of every row. Defaults to the Kaspa logo.",defaultValue:{value:'require("../../../../assets/kaspa-logo.png")',computed:!0}},sort:{required:!1,tsType:{name:"union",raw:'"newest" | "oldest" | "smallest" | "largest"',elements:[{name:"literal",value:'"newest"'},{name:"literal",value:'"oldest"'},{name:"literal",value:'"smallest"'},{name:"literal",value:'"largest"'}]},description:`Display order: "newest" (default), "oldest", "smallest" or "largest".
Same ids as UtxoSortSheet; pass the id the sheet has ticked.`,defaultValue:{value:'"newest"',computed:!1}},onPressCoin:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:"When set, every coin row is pressable and reports its id (e.g. open Select UTXOs with that row ticked)."}}};const pn={title:"Home/Components/UtxoTabList",component:ce,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"},actions:{argTypesRegex:null}},decorators:[e=>l.jsx(w,{style:ue.decorator,children:l.jsx(e,{})})]},It=()=>{const[e,t]=v.useState(!1);return l.jsxs(l.Fragment,{children:[l.jsx(rt,{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>t(!0)}),l.jsx(at,{isOpen:e,onClose:()=>t(!1),onPrimaryPress:()=>t(!1)})]})},Vt=e=>{const[t,r]=v.useState();return l.jsxs(w,{style:ue.demo,children:[l.jsxs(le,{allowFontScaling:!1,style:[se.bodyNormalSM,ue.demoText],children:["Last pressed id: ",t??"none"]}),l.jsx(ce,{...e,onPressCoin:r})]})},E={args:{banner:l.jsx(It,{}),coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"},{id:"2",amount:"1.32 KAS",amountValue:1.32,fiat:"≈ $0.26",date:"Dec 2",dateValue:Date.UTC(2026,11,2,9)},{id:"3",amount:"1,250,000.00 KAS",amountValue:125e4,fiat:"≈ $250,000.00",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"maturing"},{id:"4",amount:"3.50 KAS",amountValue:3.5,fiat:"≈ $0.70",date:"Dec 1",dateValue:Date.UTC(2026,11,1),status:"in-use"},{id:"5",amount:"0.82 KAS",amountValue:.82,fiat:"≈ $0.16",date:"Nov 30",dateValue:Date.UTC(2026,10,30)}]}},_={args:{...E.args,sort:"smallest"}},A={render:e=>l.jsx(Vt,{...e}),args:{...E.args}},K={args:{coins:[{id:"1",amount:"12.90 KAS",amountValue:12.9,fiat:"≈ $2.58",date:"Dec 2",dateValue:Date.UTC(2026,11,2,12),status:"pending"}]}},j={args:{coins:[]}},ue=de.create({decorator:{padding:B.s5,backgroundColor:ze.bg0},demo:{gap:B.s3},demoText:{color:ie.t600}});E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"2+ UTXOs: combine banner on top, coins in one flat card with dividers.",...E.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    sort: "smallest"
  }
}`,..._.parameters?.docs?.source},description:{story:"Same coins with the Smallest sort ticked in UtxoSortSheet: rows reorder by amount.",..._.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <PressableDemo {...args} />,
  args: {
    ...Default.args
  }
}`,...A.parameters?.docs?.source},description:{story:"`onPressCoin` set: every row is a button that reports its coin id. Same look as Default.",...A.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:"One UTXO: nothing to combine, so no banner. Same card.",...K.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    coins: []
  }
}`,...j.parameters?.docs?.source},description:{story:"No coins yet.",...j.parameters?.docs?.description}}};const fn=["Default","SortedSmallest","PressableRows","SingleCoin","Empty"];export{E as Default,j as Empty,A as PressableRows,K as SingleCoin,_ as SortedSmallest,fn as __namedExportsOrder,pn as default};
