import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{w as D,e as P,u as L,f as N}from"./index-4rjIhT2C.js";import{B as a}from"./index-DpDKvJRL.js";import{c as d}from"./createLucideIcon-SuiBcxOv.js";import"./index-yBjzXJbu.js";import"./index-B6o7_jwP.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./utils-CtojF8I4.js";import"./loader-circle-Df6fe0mS.js";/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],T=d("Mail",_);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],E=d("Plus",R);/**
 * @license lucide-react v0.474.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],H=d("Trash2",V),Q={title:"Inputs/Button",component:a,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Primary action control. Variants describe intent (primary, secondary, danger). Sizes are small, medium, and large. Loading and icon slots stay on the component so consumers do not pass visual styles."}}},argTypes:{variant:{control:"select",options:["primary","secondary","danger"]},size:{control:"select",options:["small","medium","large"]},loading:{control:"boolean"},disabled:{control:"boolean"},leadingIcon:{control:!1},trailingIcon:{control:!1}}},t={args:{children:"Add account",variant:"primary",size:"medium",loading:!1,leadingIcon:e.jsx(E,{}),onClick:N()},play:async({canvasElement:l})=>{const n=D(l).getByRole("button",{name:"Add account"});await L.click(n),await P(n).toBeInTheDocument()}},r={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(a,{variant:"primary",children:"Primary"}),e.jsx(a,{variant:"secondary",children:"Secondary"}),e.jsx(a,{variant:"danger",children:"Danger"})]})},s={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(a,{size:"small",children:"Small"}),e.jsx(a,{size:"medium",children:"Medium"}),e.jsx(a,{size:"large",children:"Large"})]})},o={render:()=>e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(a,{leadingIcon:e.jsx(T,{}),children:"Login with Email"}),e.jsx(a,{variant:"danger",leadingIcon:e.jsx(H,{}),children:"Delete"}),e.jsx(a,{size:"small",leadingIcon:e.jsx(E,{}),"aria-label":"Add"})]})},i={args:{children:"Please wait",loading:!0}},c={args:{children:"Disabled",disabled:!0},play:async({canvasElement:l})=>{const n=D(l).getByRole("button",{name:"Disabled"});await P(n).toHaveAttribute("disabled")}};var m,u,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: "Add account",
    variant: "primary",
    size: "medium",
    loading: false,
    leadingIcon: <Plus />,
    onClick: fn()
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: "Add account"
    });
    await userEvent.click(button);
    await expect(button).toBeInTheDocument();
  }
}`,...(p=(u=t.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var g,y,h;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
    </div>
}`,...(h=(y=r.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};var x,v,b;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
}`,...(b=(v=s.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var B,f,w;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button leadingIcon={<Mail />}>Login with Email</Button>
      <Button variant="danger" leadingIcon={<Trash2 />}>Delete</Button>
      <Button size="small" leadingIcon={<Plus />} aria-label="Add" />
    </div>
}`,...(w=(f=o.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var j,I,k;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    children: "Please wait",
    loading: true
  }
}`,...(k=(I=i.parameters)==null?void 0:I.docs)==null?void 0:k.source}}};var z,S,A;c.parameters={...c.parameters,docs:{...(z=c.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    children: "Disabled",
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: "Disabled"
    });
    await expect(button).toHaveAttribute("disabled");
  }
}`,...(A=(S=c.parameters)==null?void 0:S.docs)==null?void 0:A.source}}};const U=["Playground","AllVariants","AllSizes","WithIcon","Loading","Disabled"];export{s as AllSizes,r as AllVariants,c as Disabled,i as Loading,t as Playground,o as WithIcon,U as __namedExportsOrder,Q as default};
//# sourceMappingURL=button.stories-CAdu6nsr.js.map
