import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{w as W,e as A}from"./index-4rjIhT2C.js";import{c as g}from"./utils-CtojF8I4.js";import"./index-yBjzXJbu.js";function h(){var e="/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.styles.ts",n="d74482046022a1a5da547d90019fd3bf75cde80f",r=window,o="__coverage__",c={path:"/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.styles.ts",statementMap:{0:{start:{line:1,column:27},end:{line:5,column:1}}},fnMap:{},branchMap:{},s:{0:0},f:{},b:{},inputSourceMap:{version:3,file:null,sources:["/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.styles.ts"],names:[],mappings:"AAEO,aAAM,cAAwE;AAAA,EACnF,IAAI,EAAE,OAAO,gBAAgB,OAAO,IAAI;AAAA,EACxC,MAAM,EAAE,OAAO,oBAAoB,OAAO,IAAI;AAAA,EAC9C,SAAS,EAAE,OAAO,yBAAyB,OAAO,IAAI;AACxD;"},_coverageSchema:"1a1c01bbd47fc00a2c39e90264f33305004495a9",hash:"d74482046022a1a5da547d90019fd3bf75cde80f"},t=r[o]||(r[o]={});(!t[e]||t[e].hash!==n)&&(t[e]=c);var l=t[e];return h=function(){return l},l}h();const b=(h().s[0]++,{up:{color:"text-success",arrow:"↑"},down:{color:"text-destructive",arrow:"↓"},neutral:{color:"text-muted-foreground",arrow:"→"}});function s(){var e="/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.tsx",n="53211609ace413f149a45acb5fe82a17ff9d282f",r=window,o="__coverage__",c={path:"/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.tsx",statementMap:{0:{start:{line:5,column:2},end:{line:26,column:4}},1:{start:{line:29,column:0},end:{line:29,column:985}}},fnMap:{0:{name:"StatCard",decl:{start:{line:4,column:16},end:{line:4,column:24}},loc:{start:{line:4,column:74},end:{line:27,column:1}},line:4}},branchMap:{0:{loc:{start:{line:16,column:10},end:{line:16,column:208}},type:"binary-expr",locations:[{start:{line:16,column:10},end:{line:16,column:21}},{start:{line:16,column:41},end:{line:16,column:208}}],line:16},1:{loc:{start:{line:19,column:8},end:{line:23,column:12}},type:"binary-expr",locations:[{start:{line:19,column:8},end:{line:19,column:13}},{start:{line:19,column:33},end:{line:23,column:12}}],line:19}},s:{0:0,1:0},f:{0:0},b:{0:[0,0],1:[0,0]},inputSourceMap:{version:3,file:null,sources:["/home/user/lavender-storybook/src/components/ui/StatCard/StatCard.tsx"],names:[],mappings:"AAaM,SACE,KADF;AAbN,SAAS,UAAU;AAEnB,SAAS,mBAAmB;AAErB,gBAAS,SAAS,EAAE,OAAO,OAAO,OAAO,aAAa,UAAU,GAAkB;AACvF,SACE;AAAA,IAAC;AAAA;AAAA,MACC,WAAW;AAAA,QACT;AAAA,QACA;AAAA,QACA;AAAA,MACF;AAAA,MAEA;AAAA,6BAAC,SAAI,WAAU,qCACb;AAAA,8BAAC,UAAK,WAAU,gEACb,iBACH;AAAA,UACC,eACC,oBAAC,UAAK,WAAU,sHACb,uBACH;AAAA,WAEJ;AAAA,QACA,oBAAC,OAAE,WAAU,kCACV,iBACH;AAAA,QACC,SACC,qBAAC,UAAK,WAAW,GAAG,cAAc,YAAY,MAAM,SAAS,EAAE,KAAK,GACjE;AAAA,sBAAY,MAAM,SAAS,EAAE;AAAA,UAAM;AAAA,UAAE,MAAM;AAAA,WAC9C;AAAA;AAAA;AAAA,EAEJ;AAEJ;;;"},_coverageSchema:"1a1c01bbd47fc00a2c39e90264f33305004495a9",hash:"53211609ace413f149a45acb5fe82a17ff9d282f"},t=r[o]||(r[o]={});(!t[e]||t[e].hash!==n)&&(t[e]=c);var l=t[e];return s=function(){return l},l}s();function i({label:e,value:n,trend:r,leadingIcon:o,className:c}){return s().f[0]++,s().s[0]++,a.jsxs("div",{className:g("rounded-card border border-border bg-card p-5 flex flex-col gap-3 transition-all duration-200","hover:shadow-sm hover:border-border/80",c),children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-label text-muted-foreground uppercase tracking-[0.06em]",children:e}),(s().b[0][0]++,o&&(s().b[0][1]++,a.jsx("span",{className:"w-8 h-8 rounded-control border-2 border-border bg-primary flex items-center justify-center text-primary-foreground",children:o})))]}),a.jsx("p",{className:"text-number-lg text-foreground",children:n}),(s().b[1][0]++,r&&(s().b[1][1]++,a.jsxs("span",{className:g("text-label",b[r.direction].color),children:[b[r.direction].arrow," ",r.value]})))]})}s().s[1]++;i.__docgenInfo={description:"",methods:[],displayName:"StatCard",props:{label:{required:!0,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"string"},description:""},trend:{required:!1,tsType:{name:"signature",type:"object",raw:"{ direction: TrendDirection; value: string }",signature:{properties:[{key:"direction",value:{name:"union",raw:'"up" | "down" | "neutral"',elements:[{name:"literal",value:'"up"'},{name:"literal",value:'"down"'},{name:"literal",value:'"neutral"'}],required:!0}},{key:"value",value:{name:"string",required:!0}}]}},description:""},leadingIcon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};function _(){var e="/home/user/lavender-storybook/src/components/ui/StatCard/index.ts",n="370ebbabf99a412b8ca764e20a15049a5cff2890",r=window,o="__coverage__",c={path:"/home/user/lavender-storybook/src/components/ui/StatCard/index.ts",statementMap:{},fnMap:{},branchMap:{},s:{},f:{},b:{},inputSourceMap:{version:3,file:null,sources:["/home/user/lavender-storybook/src/components/ui/StatCard/index.ts"],names:[],mappings:"AAAA,SAAS,gBAAgB;"},_coverageSchema:"1a1c01bbd47fc00a2c39e90264f33305004495a9",hash:"370ebbabf99a412b8ca764e20a15049a5cff2890"},t=r[o]||(r[o]={});(!t[e]||t[e].hash!==n)&&(t[e]=c);var l=t[e];return _=function(){return l},l}_();const O=()=>a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}),a.jsx("path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"})]}),U=()=>a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17"}),a.jsx("polyline",{points:"16 7 22 7 22 13"})]}),K={title:"Data Display/StatCard",component:i,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"A metric display card showing a label, formatted value, trend, and optional leading icon."}}},argTypes:{label:{control:"text"},value:{control:"text"}}},d={args:{label:"Net Worth",value:"$685,769.89",trend:{direction:"up",value:"+2.4% this month"}},decorators:[e=>a.jsx("div",{className:"w-[260px]",children:a.jsx(e,{})})],play:async({canvasElement:e})=>{const n=W(e);await A(n.getByText("Net Worth")).toBeVisible(),await A(n.getByText("$685,769.89")).toBeVisible(),await A(n.getByText(/\+2\.4% this month/)).toBeVisible()}},u={args:{label:"Total Assets",value:"$929,524.38",trend:{direction:"up",value:"+$12,430"},leadingIcon:a.jsx(O,{})},decorators:[e=>a.jsx("div",{className:"w-[260px]",children:a.jsx(e,{})})]},p={args:{label:"Monthly Spending",value:"$4,320.00",trend:{direction:"down",value:"+18% vs last month"}},decorators:[e=>a.jsx("div",{className:"w-[260px]",children:a.jsx(e,{})})],play:async({canvasElement:e})=>{const n=W(e);await A(n.getByText("Monthly Spending")).toBeVisible(),await A(n.getByText("$4,320.00")).toBeVisible()}},v={args:{label:"Credit Score",value:"742",trend:{direction:"neutral",value:"No change"}},decorators:[e=>a.jsx("div",{className:"w-[260px]",children:a.jsx(e,{})})]},m={name:"Recipe: Dashboard Row",render:()=>a.jsxs("div",{className:"grid grid-cols-4 gap-4 w-[900px]",children:[a.jsx(i,{label:"Net Worth",value:"$685,769",trend:{direction:"up",value:"+2.4%"},leadingIcon:a.jsx(U,{})}),a.jsx(i,{label:"Total Assets",value:"$929,524",trend:{direction:"up",value:"+$12.4k"},leadingIcon:a.jsx(O,{})}),a.jsx(i,{label:"Liabilities",value:"$241,754",trend:{direction:"down",value:"-$2.1k"}}),a.jsx(i,{label:"Monthly Spend",value:"$4,320",trend:{direction:"down",value:"+18%"}})]})};var x,C,y;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: "Net Worth",
    value: "$685,769.89",
    trend: {
      direction: "up",
      value: "+2.4% this month"
    }
  },
  decorators: [Story => <div className="w-[260px]"><Story /></div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Net Worth")).toBeVisible();
    await expect(canvas.getByText("$685,769.89")).toBeVisible();
    await expect(canvas.getByText(/\\+2\\.4% this month/)).toBeVisible();
  }
}`,...(y=(C=d.parameters)==null?void 0:C.docs)==null?void 0:y.source}}};var f,S,w;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Total Assets",
    value: "$929,524.38",
    trend: {
      direction: "up",
      value: "+$12,430"
    },
    leadingIcon: <WalletIcon />
  },
  decorators: [Story => <div className="w-[260px]"><Story /></div>]
}`,...(w=(S=u.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var B,j,E;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: "Monthly Spending",
    value: "$4,320.00",
    trend: {
      direction: "down",
      value: "+18% vs last month"
    }
  },
  decorators: [Story => <div className="w-[260px]"><Story /></div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Monthly Spending")).toBeVisible();
    await expect(canvas.getByText("$4,320.00")).toBeVisible();
  }
}`,...(E=(j=p.parameters)==null?void 0:j.docs)==null?void 0:E.source}}};var M,N,T;v.parameters={...v.parameters,docs:{...(M=v.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    label: "Credit Score",
    value: "742",
    trend: {
      direction: "neutral",
      value: "No change"
    }
  },
  decorators: [Story => <div className="w-[260px]"><Story /></div>]
}`,...(T=(N=v.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var k,I,$;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: "Recipe: Dashboard Row",
  render: () => <div className="grid grid-cols-4 gap-4 w-[900px]">
      <StatCard label="Net Worth" value="$685,769" trend={{
      direction: "up",
      value: "+2.4%"
    }} leadingIcon={<TrendUpIcon />} />
      <StatCard label="Total Assets" value="$929,524" trend={{
      direction: "up",
      value: "+$12.4k"
    }} leadingIcon={<WalletIcon />} />
      <StatCard label="Liabilities" value="$241,754" trend={{
      direction: "down",
      value: "-$2.1k"
    }} />
      <StatCard label="Monthly Spend" value="$4,320" trend={{
      direction: "down",
      value: "+18%"
    }} />
    </div>
}`,...($=(I=m.parameters)==null?void 0:I.docs)==null?void 0:$.source}}};const L=["Playground","WithIcon","NegativeTrend","NeutralTrend","DashboardRow"];export{m as DashboardRow,p as NegativeTrend,v as NeutralTrend,d as Playground,u as WithIcon,L as __namedExportsOrder,K as default};
//# sourceMappingURL=stat-card.stories-WiRUJVJq.js.map
