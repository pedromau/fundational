import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{l as n,t as r}from"./Choice-Iew4w31J.js";import{o as i,s as a}from"./Field-CIBXKsJr.js";import{r as o,t as s}from"./Button-DgrdMu4Y.js";import{K as c,Y as l,d as u,f as d,l as f,m as p,u as m}from"./iframe-CFLqkbxt.js";var h=t({ErrorState:()=>E,FewCountries:()=>w,Filled:()=>S,FloatingLabel:()=>T,HelpText:()=>C,InAForm:()=>O,Overview:()=>x,ReadOnlyDisabled:()=>D,docs:()=>v,page:()=>y,playground:()=>b}),g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{l(),a(),n(),o(),u(),g=320,_=e=>m(g,c(e)),v={usage:`import { PhoneInput } from 'src/components/Composite.js';

PhoneInput({ label: 'Mobile', country: 'PT', value: '', onChange: ({ country, dial, number }) => {} });`,notes:'## Keyboard and screen readers\n\n- The country is a button ("Country: Portugal +351") that opens a list of countries; the arrows move, a letter jumps, Enter picks.\n- The number is a `tel` field (`autocomplete="tel-national"`), so phones show the number pad and offer the saved number.'},y={editorial:`phone`,usage:`import { PhoneInput } from 'src/components/Composite.js';

const mobile = PhoneInput({
  label: 'Mobile number',
  country: 'PT',                 // the country it starts on
  onChange: ({ country, dial, number }) => {},   // 'PT', '+351', '912 345 678'
});

// only the countries you serve, each with its dial code and a sample number
PhoneInput({ label: 'Mobile number', country: 'ES', countries: [
  { code: 'PT', name: 'Portugal', dial: '+351', sample: '912 345 678' },
  { code: 'ES', name: 'Spain', dial: '+34', sample: '612 34 56 78' },
] });`,when:`- **Phone input**: a phone number that may be from another country: the country button sets the dial code, the field takes the number.
- Start on the country most people are in; offer only the countries you can call or text.
- The placeholder is a sample number in that country's format, so people see how many digits to type.
- A **Text input** with \`type: 'tel'\` is enough when every number is local.
- To confirm the number, send a code and ask for it in the **OTP** field.`,a11y:`| Key | What it does |
|---|---|
| Tab | To the country button, then to the number |
| Enter, Space or ↓ on the country | Opens the list, in its search field |
| Typing in the search | Filters the countries by name or dial code |
| ↑ · ↓ | Move through the countries |
| A letter | Jumps to the next country starting with it |
| Enter | Picks the country and moves to the number |
| Escape | Closes the list, back on the country button |

- The country is a real \`<button>\` named with the country and its code ("Country: Portugal +351"), \`aria-haspopup="listbox"\` and \`aria-expanded\`.
- The number is an \`<input type="tel">\` with \`autocomplete="tel-national"\`: phones show the number pad and offer the saved number. Its label is tied to it (\`<label for>\`).
- The flag is decorative: the country's name is in the button's label.`,api:[[`label`,`string`,`Phone number`,`The field's name, shown above it.`,`Label (the label part's text)`],[`country`,`string`,`PT`,`The code of the country it starts on.`,`✏️ Country code + the Flag's Country`],[`countries`,`Array<{ code, name, dial, sample }>`,`about 11 countries`,`The countries in the list, in order; sample is the placeholder in that country's format.`,`the Listbox options`],[`value`,`string`,`''`,`The number, without the dial code.`,`✏️ Value (Filled = True)`],[`placeholder`,`string`,`the country's sample`,`A hint while it is empty; left out, it follows the country.`,`✏️ Placeholder`],[`message`,`string`,``,`Help text under it, or the error when State is Error.`,`Feedback Message + its text`],[`State`,`'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'`,`Enabled`,`Hovered, Active and Focused (on the country or the number) come from the pointer and keyboard.`,`State`],[`Size`,`'Medium' | 'Small'`,`Medium`,`Medium 44 px, Small 36 px.`,`Size`],[`onChange`,`({ country, dial, number }) => void`,``,`Runs on every key and when the country changes.`,``]]},b={render:({label:e,country:t,value:n,state:r})=>_({label:e,country:t,value:n,State:r===`Default`?void 0:r}),args:{label:`Mobile`,country:`PT`,value:``,state:`Default`},argTypes:{label:{control:`text`},country:{control:`select`,options:[`PT`,`ES`,`FR`,`DE`,`GB`,`BR`,`US`]},value:{control:`text`},state:{control:`inline-radio`,options:[`Default`,`Error`,`Read Only`,`Disabled`]}}},x={name:`Overview`,...f(`The country sets the dial code; the hint shows a number in its format.`,()=>_({label:`Mobile number`,country:`PT`}),`PhoneInput({ label: 'Mobile number', country: 'PT' });`,{parameters:{ds:{kind:`overview`}}})},S={name:`With a number`,...f(`Another country: its flag and code in the button, the number after it.`,()=>_({label:`Mobile number`,country:`GB`,value:`7400 123456`}),`PhoneInput({ label: 'Mobile number', country: 'GB', value: '7400 123456' });`)},C={name:`With help text`,...f(`Say why the number is asked and what it will be used for.`,()=>_({label:`Mobile number`,country:`PT`,message:`We text you when your order is on its way.`}),`PhoneInput({ label: 'Mobile number', country: 'PT', message: 'We text you when your order is on its way.' });`)},w={name:`Only the countries you serve`,...f(`Open the list: three countries, the one people are most likely in first.`,()=>_({label:`Contact number`,country:`ES`,countries:[{code:`ES`,name:`Spain`,dial:`+34`,sample:`612 34 56 78`},{code:`PT`,name:`Portugal`,dial:`+351`,sample:`912 345 678`},{code:`FR`,name:`France`,dial:`+33`,sample:`6 12 34 56 78`}]}),`PhoneInput({ label: 'Contact number', country: 'ES', countries: [
  { code: 'ES', name: 'Spain', dial: '+34', sample: '612 34 56 78' },
  { code: 'PT', name: 'Portugal', dial: '+351', sample: '912 345 678' },
  { code: 'FR', name: 'France', dial: '+33', sample: '6 12 34 56 78' },
] });`)},T={name:`Floating label`,...f(`The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.`,()=>m(g,c({labelPlacement:`inside`,label:`Phone number`}),c({labelPlacement:`inside`,Style:`Filled`,label:`Mobile`,value:`912 345 678`}),c({labelPlacement:`inside`,Style:`Underlined`,label:`Work phone`,value:`213 456 789`})),`PhoneInput({ labelPlacement: 'inside', label: 'Phone number' });
PhoneInput({ labelPlacement: 'inside', Style: 'Filled', label: 'Mobile' });
PhoneInput({ labelPlacement: 'inside', Style: 'Underlined', label: 'Work phone' });`)},E={name:`Error`,...f(`Digits missing: say how many the number needs.`,()=>_({label:`Mobile number`,country:`PT`,value:`912 345`,State:`Error`,message:`A Portuguese mobile number has 9 digits.`}),`PhoneInput({ label: 'Mobile number', country: 'PT', value: '912 345', State: 'Error',
  message: 'A Portuguese mobile number has 9 digits.' });`)},D={name:`Read only and disabled`,...f(`Read only shows a verified number; disabled is not in use here.`,()=>m(g,c({label:`Verified number`,country:`PT`,value:`912 345 678`,State:`Read Only`}),c({label:`Second number`,country:`PT`,State:`Disabled`,message:`Add a main number first.`})),`PhoneInput({ label: 'Verified number', country: 'PT', value: '912 345 678', State: 'Read Only' });
PhoneInput({ label: 'Second number', country: 'PT', State: 'Disabled' });`)},O={name:`In a form`,...f(`Contact details at checkout: email, phone, and the choice to get texts.`,()=>{let e=s({Label:`Continue to payment`});return e.style.width=`100%`,e.style.justifyContent=`center`,p(360,d(`Contact details`,`For your tickets and any changes to the trip.`),i({label:`Email`,type:`email`,placeholder:`name@example.com`}),c({label:`Mobile number`,country:`PT`}),r({label:`Text me gate changes and delays`}),e)},`TextInput({ label: 'Email', type: 'email' });
PhoneInput({ label: 'Mobile number', country: 'PT' });
Checkbox({ label: 'Text me gate changes and delays' });
Button({ Label: 'Continue to payment' });`)}})))()}export{C as a,D as c,h as d,y as f,T as i,v as l,w as n,O as o,b as p,S as r,x as s,E as t,k as u};