import{j as o,V as p,s as d,a,b as c}from"./theme-DiFzv5sX.js";import{r as l}from"./iframe-BEwYE2O5.js";import{C as i}from"./CombineCoinsBanner-Bg7-B7_W.js";import{H as u}from"./HowCoinsWorkSheet-BJITD_0A.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-DeAGwmLO.js";import"./index-C_TeFeUr.js";import"./extends-CF3RwP-h.js";import"./index-x-AcYwTf.js";import"./index-D0zARIga.js";import"./index-BVVGmeMu.js";import"./index-TZ5_j8T9.js";import"./info-CpAQRy0a.js";import"./createLucideIcon-DW7M6Hoc.js";import"./registry-BNXumi8c.js";import"./ActionSheet-DpBNQJdh.js";import"./Animated-bjDUDfy8.js";import"./index-p0cirdxR.js";import"./index-Bg-x6qRc.js";import"./index-DFAa_mEQ.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-CfG4UmrA.js";import"./index-DtOCvrIo.js";import"./index-Cjy6pKBw.js";import"./index-r1_9Ps8Z.js";import"./Switch-DlpBQllv.js";import"./x-CxdetJa5.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <BannerDemo {...args} />
}`,...r.parameters?.docs?.source},description:{story:"Copy from Figma (Home banner). Tap (i) to open the How coins work sheet.",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Send fees lowered",
    body: "48 UTXOs combined into 1",
    isFinished: true,
    onClose: () => {},
    onInfoPress: undefined
  }
}`,...s.parameters?.docs?.source},description:{story:'Finish state: no ⓘ, the button reads "Done".',...s.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    body: "Combine 1,482 small UTXOs across your wallet"
  }
}`,...t.parameters?.docs?.source},description:{story:"Long count, to check the body wraps instead of pushing the button out.",...t.parameters?.docs?.description}}};const A=["Default","Finished","LongCount"];export{r as Default,s as Finished,t as LongCount,A as __namedExportsOrder,q as default};
