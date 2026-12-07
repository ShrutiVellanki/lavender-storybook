import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as r}from"./index-BPfm77MI.js";import{M as o}from"./index-C_jTwn30.js";import"./index-yBjzXJbu.js";import"./index-B6o7_jwP.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./iframe-DzQMuJkH.js";import"./index-DrnuSp5j.js";import"./index-BLHw34Di.js";import"./index-DgH-xKnr.js";import"./index-DrFu-skq.js";function s(i){const e={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{title:"Design Tokens/Defining Component Inputs"}),`
`,n.jsx(e.h1,{id:"defining-component-inputs",children:"Defining Component Inputs"}),`
`,n.jsx(e.h2,{id:"goal",children:"Goal"}),`
`,n.jsx(e.p,{children:"Expose the smallest set of inputs needed to support meaningful product variations."}),`
`,n.jsx(e.h2,{id:"common-inputs",children:"Common inputs"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Content:"})," ",n.jsx(e.code,{children:"label"}),", ",n.jsx(e.code,{children:"children"}),", ",n.jsx(e.code,{children:"description"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Variant:"})," ",n.jsx(e.code,{children:"primary"}),", ",n.jsx(e.code,{children:"secondary"}),", ",n.jsx(e.code,{children:"danger"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Size:"})," ",n.jsx(e.code,{children:"small"}),", ",n.jsx(e.code,{children:"medium"}),", ",n.jsx(e.code,{children:"large"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"State:"})," ",n.jsx(e.code,{children:"disabled"}),", ",n.jsx(e.code,{children:"loading"}),", ",n.jsx(e.code,{children:"selected"}),", ",n.jsx(e.code,{children:"invalid"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Behavior:"})," ",n.jsx(e.code,{children:"onClick"}),", ",n.jsx(e.code,{children:"onChange"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Slots:"})," ",n.jsx(e.code,{children:"leadingIcon"}),", ",n.jsx(e.code,{children:"trailingIcon"}),", ",n.jsx(e.code,{children:"actions"})]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Accessibility:"})," accessible name, description, keyboard behavior"]}),`
`]}),`
`,n.jsx(e.h2,{id:"rules",children:"Rules"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Inputs should describe ",n.jsx(e.strong,{children:"intent"}),", not visual implementation."]}),`
`,n.jsx(e.li,{children:"Use enums for mutually exclusive choices."}),`
`,n.jsx(e.li,{children:"Use booleans only for independent states."}),`
`,n.jsx(e.li,{children:"Keep hover, focus, spacing, color, and other internal styling inside the component."}),`
`,n.jsx(e.li,{children:"Keep Figma properties and code props aligned."}),`
`]}),`
`,n.jsx(e.h2,{id:"example",children:"Example"}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Variant"})," — mutually exclusive intent. Choose ",n.jsx(e.code,{children:"primary"})," or ",n.jsx(e.code,{children:"danger"}),"; do not encode that choice as visual styling."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<Button variant="primary" size="medium">
  Save changes
</Button>

<Button variant="danger" size="medium">
  Delete account
</Button>
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Leading icon"})," — pass a ",n.jsx(e.code,{children:"leadingIcon"})," slot when the action needs a leading graphic. The component owns placement and styling."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<Button variant="primary" size="medium" leadingIcon={<AddIcon />}>
  Add account
</Button>
`})}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Children"})," — put the label in ",n.jsx(e.code,{children:"children"})," rather than a style or color prop."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`<Button variant="secondary" size="large">
  Continue
</Button>
`})}),`
`,n.jsx(e.p,{children:"Avoid inputs such as:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`backgroundColor="blue"
padding="12"
isPrimary
rounded
`})})]})}function g(i={}){const{wrapper:e}={...r(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(s,{...i})}):s(i)}export{g as default};
//# sourceMappingURL=DefiningComponentInputs-BTVR0MZL.js.map
