import{j as r,V as f,s as S,c as u,p as D,b as L}from"./theme-52cUgCEF.js";import{r as m}from"./iframe-D6xKOE_w.js";import{S as g}from"./SwipeToConfirm-CsLJ8jJc.js";import{M as h}from"./index-CTOa4erg.js";import{T as x}from"./index-CE0BEQx2.js";import"./preload-helper-Zf8nSx-t.js";import"./Animated-BhDXFcdt.js";import"./extends-CF3RwP-h.js";import"./index-Bj4VowTy.js";import"./index-DhWu7LpS.js";import"./index-BQsGwvac.js";import"./index-Cv0VhGSv.js";import"./EventEmitter-DNVZYx7c.js";import"./NativeEventEmitter-DXs4doxO.js";import"./index-DDiwLrGA.js";import"./index-B64qVqAs.js";import"./index-Dcescyat.js";import"./arrow-right-CUaWS_yo.js";import"./createLucideIcon-DWIJ2g-G.js";import"./registry-BNXumi8c.js";const a=S.create({container:{flex:1,alignItems:"center",justifyContent:"center",backgroundColor:L.bg0,paddingHorizontal:20,gap:16},resetButton:{backgroundColor:D.p500,paddingHorizontal:24,paddingVertical:12,borderRadius:9999},resetButtonText:{color:u.t900,fontSize:16,fontWeight:"600"},statusText:{color:u.t500,fontSize:14}}),l=e=>{const o=m.useRef(null);return r.jsxs(f,{style:a.container,children:[r.jsx(g,{...e,ref:o}),r.jsx(h,{style:a.resetButton,onPress:()=>o.current?.reset(),children:r.jsx(x,{style:a.resetButtonText,children:"Reset"})})]})},q={title:"Components/SwipeToConfirm",component:g,parameters:{layout:"fullscreen"},args:{title:"Swipe to confirm",isDisabled:!1,isLoading:!1},argTypes:{onConfirm:{action:"confirmed"}}},n={render:e=>r.jsx(l,{...e})},i={render:e=>r.jsx(l,{...e}),args:{isDisabled:!0}},c={render:e=>r.jsx(l,{...e}),args:{isLoading:!0}},s={render:e=>r.jsx(l,{...e}),args:{isLoading:!0,loadingLabel:"Combining…"}},y=2e3,C=1500,T=e=>{const o=m.useRef(null),[t,p]=m.useState("idle"),b=m.useCallback(()=>{p("loading"),setTimeout(()=>{p("completed"),setTimeout(()=>{p("idle"),o.current?.reset()},C)},y)},[]);return r.jsxs(f,{style:a.container,children:[r.jsx(g,{...e,ref:o,onConfirm:b,isLoading:t==="loading",title:t==="completed"?"✓ Confirmed!":e.title}),r.jsxs(x,{style:a.statusText,children:[t==="idle"&&"Swipe to trigger the flow",t==="loading"&&"Processing…",t==="completed"&&"Done! Resetting in a moment…"]})]})},d={render:e=>r.jsx(T,{...e})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />,
  args: {
    isDisabled: true
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />,
  args: {
    isLoading: true
  }
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <Demo {...args} />,
  args: {
    isLoading: true,
    loadingLabel: "Combining…"
  }
}`,...s.parameters?.docs?.source},description:{story:"Text beside the spinner, so the user can read what is happening.",...s.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <FlowDemo {...args} />
}`,...d.parameters?.docs?.source}}};const v=["Default","Disabled","Loading","LoadingWithLabel","SwipeLoadingCompleteFlow"];export{n as Default,i as Disabled,c as Loading,s as LoadingWithLabel,d as SwipeLoadingCompleteFlow,v as __namedExportsOrder,q as default};
