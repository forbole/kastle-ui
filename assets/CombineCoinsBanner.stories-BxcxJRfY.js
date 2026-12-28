import{j as o,V as p,s as d,a,b as c}from"./theme-VY8w8gbC.js";import{r as l}from"./iframe-BLvYSajf.js";import{C as i}from"./CombineCoinsBanner-B5AHcSCD.js";import{H as u}from"./HowCoinsWorkSheet-QlxmShEq.js";import"./preload-helper-Zf8nSx-t.js";import"./Button-Bq8m7JnN.js";import"./index-CZDm0Fed.js";import"./extends-CF3RwP-h.js";import"./index-Dr2xa0IH.js";import"./index-CtZkJeLv.js";import"./index-C-Jc1rs0.js";import"./index-B2VgHET3.js";import"./info-BZYHXzjw.js";import"./createLucideIcon-6tj_FiIi.js";import"./registry-BNXumi8c.js";import"./ActionSheet-Ckdo4l4m.js";import"./Animated-DTztRdpB.js";import"./index-NA_5c-gC.js";import"./index-BAoMHv8Q.js";import"./index-DZtCJdz8.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-SRAzG51d.js";import"./index-BZw0sYS9.js";import"./index-zaiXFVvx.js";import"./index-Es_OdCQ6.js";import"./Switch-ClKpv5VN.js";import"./x-C3InHZoT.js";const g=e=>{const[m,n]=l.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx(i,{...e,onInfoPress:()=>n(!0)}),o.jsx(u,{isOpen:m,onClose:()=>n(!1),onPrimaryPress:()=>n(!1)})]})},q={title:"UTXO/Components/CombineCoinsBanner",component:i,parameters:{backgrounds:{default:"kastle"},viewport:{defaultViewport:"iphone14"}},args:{title:"Lower your send fees",body:"Combine 48 small UTXOs",onCombine:()=>{},onInfoPress:()=>{}},decorators:[e=>o.jsx(p,{style:b.decorator,children:o.jsx(e,{})})]},r={render:e=>o.jsx(g,{...e})},s={args:{title:"Send fees lowered",body:"48 UTXOs combined into 1",isFinished:!0,onClose:()=>{},onInfoPress:void 0}},t={args:{body:"Combine 1,482 small UTXOs across your wallet"}},b=d.create({decorator:{backgroundColor:c.bg0,paddingHorizontal:a.s5,paddingVertical:a.s6}});r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
