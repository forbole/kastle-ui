import{j as o,V as p,s as d,a,b as c}from"./theme-DV9sD8oH.js";import{r as l}from"./iframe-BvBVXaus.js";import{C as i}from"./CombineCoinsBanner-Bw-5uK6T.js";import{H as u}from"./HowCoinsWorkSheet-uRvNMs_-.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-C_1EBwv0.js";import"./index-GLbVArK2.js";import"./extends-CF3RwP-h.js";import"./index-whFMML2o.js";import"./index-DsrBAD2h.js";import"./index-Co9DWZll.js";import"./index-S3IW-Bli.js";import"./info-DVIQXVnc.js";import"./createLucideIcon-C4ub6a8L.js";import"./registry-BNXumi8c.js";import"./ActionSheet-DV5RjqIJ.js";import"./Animated-DXICy7rF.js";import"./index-DtMiGSzN.js";import"./index-Dhtzdtnj.js";import"./index-J_QTZjRl.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-JGICTQIY.js";import"./index-BUe_Omn5.js";import"./index-BfPyKEqj.js";import"./index-Hl5YFnKq.js";import"./Switch-CjdVAyQX.js";import"./x-DVmlfC17.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
