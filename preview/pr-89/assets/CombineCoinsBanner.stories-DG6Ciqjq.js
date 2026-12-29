import{j as o,V as p,s as d,a,b as c}from"./theme-52cUgCEF.js";import{r as l}from"./iframe-D6xKOE_w.js";import{C as i}from"./CombineCoinsBanner-BOgEEP9V.js";import{H as u}from"./HowCoinsWorkSheet-BTIli4jq.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-BJ1TZ3DQ.js";import"./index-CTOa4erg.js";import"./extends-CF3RwP-h.js";import"./index-Dcescyat.js";import"./index-CE0BEQx2.js";import"./index-DDiwLrGA.js";import"./index-DhWu7LpS.js";import"./info-CRVtXC3-.js";import"./createLucideIcon-DWIJ2g-G.js";import"./registry-BNXumi8c.js";import"./ActionSheet-CV9dxsHU.js";import"./Animated-BhDXFcdt.js";import"./index-Bj4VowTy.js";import"./index-BQsGwvac.js";import"./index-Cv0VhGSv.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DXs4doxO.js";import"./index-B64qVqAs.js";import"./index-fwwOW2la.js";import"./index-Btodyz86.js";import"./Switch-Bc_TY0b2.js";import"./x-CwhSxJHB.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
