import{j as o,V as p,s as d,a,b as c}from"./theme-BlFxaRdx.js";import{r as l}from"./iframe-DH4kvQxh.js";import{C as i}from"./CombineCoinsBanner-CLZziCQS.js";import{H as u}from"./HowCoinsWorkSheet-CmFi6ldN.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-DCONUcN1.js";import"./index-CEcIEyel.js";import"./extends-CF3RwP-h.js";import"./index-B0xh1Lhv.js";import"./index-CDPU-QcR.js";import"./index-iN_yJ9cV.js";import"./index-CijPZ8a-.js";import"./info-Cv_7qltC.js";import"./createLucideIcon-CjX5lpwJ.js";import"./registry-BNXumi8c.js";import"./ActionSheet-C9cKMo4j.js";import"./Animated-DdTTKFbb.js";import"./index-0rCnxOs3.js";import"./index-DkgqwOHa.js";import"./index-CsgIzMqI.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DrRG9qWf.js";import"./index-BDEM4kKo.js";import"./index-DJj4yfGS.js";import"./index-B1U0ZXau.js";import"./Switch-B7DzBPIx.js";import"./x-SsSz7L94.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
