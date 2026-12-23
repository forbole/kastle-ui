import{j as o,V as p,s as d,a,b as c}from"./theme-B-ec9YKl.js";import{r as l}from"./iframe-Cg6l9Mo-.js";import{C as i}from"./CombineCoinsBanner-B3J7Kw6e.js";import{H as u}from"./HowCoinsWorkSheet-B0uO3bvi.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-BLXLi47o.js";import"./index-CuifGOKw.js";import"./extends-CF3RwP-h.js";import"./index-IDps0ezC.js";import"./index-xqlNuRHn.js";import"./index-D8J8ZQth.js";import"./index-BEH2HNSx.js";import"./info-Dkhyopec.js";import"./createLucideIcon-CijGKYqq.js";import"./registry-BNXumi8c.js";import"./ActionSheet-DGPKyvaz.js";import"./Animated-DU3nWhys.js";import"./index-CIWMFHZL.js";import"./index-DAd44-n0.js";import"./index-QTzSFd60.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-BuIPTFqf.js";import"./index-CTJbQBU-.js";import"./index-DKtmgCiD.js";import"./index-CcCATqro.js";import"./Switch-DUseHVqG.js";import"./x-CzdBbMbP.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
