import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{o as n,s as r}from"./Field-gObmXIYF.js";import{a as i,d as a}from"./Feedback-CeGz0IQc.js";import{Mt as o,Nt as s,d as c,f as l,l as u,m as d,u as f}from"./iframe-C1TeZ3Uv.js";var p=t({FullPage:()=>C,InACard:()=>S,LoadFailed:()=>b,NoAccess:()=>x,NoResults:()=>y,Overview:()=>v,docs:()=>h,page:()=>g,playground:()=>_}),m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),s(),r(),c(),m=e=>(e.classList.add(`ds-fluid`),e),h={usage:`import { EmptyState } from 'src/components/Feedback.js';

EmptyState({
  Kind: 'No results',
  title: 'No payments match "Lisboa"',
  description: 'Try another name or amount, or clear the filters.',
  primary: { label: 'Clear filters', onClick },
});`},g={editorial:`emptystate`,usage:`import { EmptyState } from 'src/components/Feedback.js';

EmptyState({
  Kind: 'No results',                              // First use · No results · Error · No access
  title: 'No payments match "Lisboa"',
  description: 'Try another name or amount, or clear the filters.',
  primary: { label: 'Clear filters', onClick: clearFilters },
  secondary: { label: 'Search all accounts', onClick },
});`,when:`- **Empty state**: the place where a list, a table or a page would be has nothing to show. It says why and what to do next.
- **First use** when nothing has been made yet (invite to make the first one); **No results** after a search or filter (help to widen it); **Error** when loading failed (try again); **No access** when the person can't see it (who can give access).
- **Small** inside a card or a panel, **Medium** in a page section, **Large** for a whole page.
- **Inline message** when there is content and something about it needs saying; **Skeleton** or **Spinner** while it is still loading (never an empty state before the answer).`,a11y:`| Key | What it does |
|---|---|
| Tab | Moves to its actions, the main one first |
| Enter or Space | Presses the one focused |

- The title is a heading (level 2 by default; \`headingLevel\` puts it in the page's outline), so the empty area can be found and read. The icon is decorative.
- The actions are real buttons, in reading order after the text.
- Write it in the page's words: what isn't there and why ("No payments match", not "No data").
- After a search empties a list, the result is announced where the search is ("0 results"); the empty state itself isn't a live region.`,api:[[`Kind`,`'First use' | 'No results' | 'Error' | 'No access'`,`First use`,`Why it is empty: sets the icon and its colour.`,`Kind`],[`title`,`string`,`''`,`What isn't there, in a few words. A heading.`,`✏️ Title`],[`description`,`string`,`''`,`Why, and what to do next.`,`Description + ✏️ Description`],[`icon`,`icon name`,`the Kind's`,`Another icon for the tile.`,`Icon (its Icon)`],[`primary`,`{ label, onClick, icon? }`,``,`The main action; icon: null removes the icon its kind ships with.`,`Primary action`],[`secondary`,`{ label, onClick, icon? }`,``,`A second, quieter action.`,`Secondary action`],[`headingLevel`,`number`,`2`,`The title's heading level in the page.`,``],[`Size`,`'Small' | 'Medium' | 'Large'`,`Medium`,`Small in a card or panel, Medium in a section, Large for a page.`,`Size`]]},_={render:({Kind:e,Size:t,title:n,description:r,primary:a,secondary:o})=>i({Kind:e,Size:t,title:n,description:r,primary:a?{label:a}:null,secondary:o?{label:o}:null}),args:{Kind:`First use`,Size:`Medium`,title:`No savings goals yet`,description:`Set money aside for a trip, a car or a rainy day, and see how close you are.`,primary:`Create a goal`,secondary:`How goals work`},argTypes:{Kind:{control:`inline-radio`,options:[`First use`,`No results`,`Error`,`No access`]},Size:{control:`inline-radio`,options:[`Small`,`Medium`,`Large`]},title:{control:`text`},description:{control:`text`},primary:{control:`text`},secondary:{control:`text`}}},v={name:`Overview`,...u(`Nothing made yet: what will be here, and the one action that starts it.`,()=>i({Kind:`First use`,title:`No savings goals yet`,description:`Set money aside for a trip, a car or a rainy day, and see how close you are.`,icon:`Star`,primary:{label:`Create a goal`,icon:`Plus`},secondary:{label:`How goals work`}}),`EmptyState({
  Kind: 'First use',
  title: 'No savings goals yet',
  description: 'Set money aside for a trip, a car or a rainy day, and see how close you are.',
  icon: 'Star',
  primary: { label: 'Create a goal', icon: 'Plus', onClick },
  secondary: { label: 'How goals work', onClick },
});`,{parameters:{ds:{kind:`overview`}}})},y={name:`After a search`,...u(`Under the search that emptied the list, with a way to widen it.`,()=>d(400,n({label:`Search payments`,value:`Lisboa`}),i({Kind:`No results`,Size:`Small`,title:`No payments match "Lisboa"`,description:`Try another name or amount, or clear the filters.`,primary:{label:`Clear filters`,icon:null}})),`EmptyState({ Kind: 'No results', Size: 'Small', title: \`No payments match "\${query}"\`,
  description: 'Try another name or amount, or clear the filters.', primary: { label: 'Clear filters', onClick } });`)},b={name:`When loading failed`,...u(`Says it is on the system's side, and offers to try again.`,()=>d(400,l(`Statements`,`2026`),i({Kind:`Error`,Size:`Small`,title:`Your statements didn’t load`,description:`This is on our side. Your money is safe; try again in a moment.`,primary:{label:`Try again`},secondary:{label:`Contact support`}})),`EmptyState({ Kind: 'Error', Size: 'Small', title: 'Your statements didn’t load',
  description: 'This is on our side. Your money is safe; try again in a moment.',
  primary: { label: 'Try again', onClick: reload }, secondary: { label: 'Contact support', onClick } });`)},x={name:`No access`,...u(`Names who can give access, instead of a dead end.`,()=>d(400,i({Kind:`No access`,Size:`Small`,title:`Only account owners can see this`,description:`Ask Marta Silva, the account owner, to give you access.`,primary:{label:`Request access`}})),`EmptyState({ Kind: 'No access', Size: 'Small', title: 'Only account owners can see this',
  description: 'Ask Marta Silva, the account owner, to give you access.', primary: { label: 'Request access', onClick } });`)},S={name:`In a card`,...u(`Small, in the card's content, so the card keeps its place on the dashboard.`,()=>f(360,m(o({Media:!1,header:{"✏️ Title":`Scheduled payments`},content:i({Kind:`First use`,Size:`Small`,title:`Nothing scheduled`,description:`Payments you schedule show here.`,icon:`Calendar`,primary:{label:`Schedule a payment`,icon:null}})}))),`Card({ header: { '✏️ Title': 'Scheduled payments' },
  content: EmptyState({ Kind: 'First use', Size: 'Small', title: 'Nothing scheduled',
    description: 'Payments you schedule show here.', icon: 'Calendar', primary: { label: 'Schedule a payment', icon: null, onClick } }) });`)},C={name:`A whole page`,...u(`Large, the first time someone opens a section: one main action and a second way in.`,()=>i({Kind:`First use`,Size:`Large`,headingLevel:1,title:`Welcome to your business account`,description:`Add your first card to start paying suppliers and tracking expenses.`,icon:`CreditCard`,primary:{label:`Add a card`,icon:`Plus`},secondary:{label:`Import`,icon:`Download`}}),`EmptyState({ Kind: 'First use', Size: 'Large', headingLevel: 1,
  title: 'Welcome to your business account',
  description: 'Add your first card to start paying suppliers and tracking expenses.',
  icon: 'CreditCard',
  primary: { label: 'Add a card', icon: 'Plus', onClick },
  secondary: { label: 'Import', icon: 'Download', onClick } });`,{parameters:{ds:{wide:!0}}})}})))()}export{y as a,p as c,_ as d,x as i,w as l,S as n,v as o,b as r,h as s,C as t,g as u};