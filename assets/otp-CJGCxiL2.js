import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{m as n,u as r}from"./Controls-mQFv9i7_.js";import{r as i,t as a}from"./Button-BJZq6X6Z.js";import{a as o,d as s,f as c,l,m as u,u as d}from"./iframe-Dpw4yrhT.js";var f=t({Confirmed:()=>b,Overview:()=>_,PartlyTyped:()=>v,SignIn:()=>S,Sizes:()=>x,Wrong:()=>y,docs:()=>p,page:()=>h,playground:()=>g}),p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),s(),p={usage:`import { OTP } from 'src/components/Controls.js';

OTP({ label: 'Code from the SMS', length: 6, onComplete: (code) => verify(code) });`,notes:`## Keyboard and screen readers

- A group named by its label, one input per digit ("Digit 2 of 6"), numbers only.
- The first box has \`autocomplete="one-time-code"\`, so the phone offers the code it just received.
- Typing moves to the next box, Backspace on an empty box goes back, the arrow keys move, and a pasted code fills every box.
- \`onComplete\` runs when the last digit is in.`},m=360,h={editorial:`otp`,usage:`import { OTP } from 'src/components/Controls.js';

OTP({
  label: 'Code from the SMS',
  message: 'Sent to +351 912 345 678.',
  onChange: (code) => {},              // every digit typed
  onComplete: (code) => verify(code),  // once all six are in
});`,when:`- **OTP**: a short numeric code sent to the person, typed to prove it is them: an SMS or email code, a two-step sign-in code.
- Check the code as soon as the last digit is in (\`onComplete\`); a Verify button is only a fallback.
- Say where the code was sent, and offer to send a new one: codes expire and messages get lost.
- **Not an OTP:** a password or a long code is a **Password input** or **Text input**; a number someone chooses is a **Number input**.`,a11y:`| Key | What it does |
|---|---|
| Tab | Moves to the next box (each box is a stop) |
| 0 to 9 | Fills the box and moves to the next |
| Backspace | On an empty box: clears the one before and goes back |
| ← → | The previous or next box |
| Paste | A pasted code fills every box from there |

- The boxes are \`role="group"\` named by the label; each box is an input named "Digit 2 of 6", numbers only (\`inputmode="numeric"\`, the phone's number pad).
- The first box has \`autocomplete="one-time-code"\`: iOS and Android offer the code from the message, and it fills all six.
- The message is the hint or the error; an error marks each box \`aria-invalid\`.
- Never clear the code on an error without saying so: tell people what went wrong and keep their digits.`,api:[[`label`,`string`,`Code`,`Names the code: shown above the boxes and read by screen readers.`,`Label (the label part's text)`],[`length`,`number`,`6`,`How many digits; the set has six boxes.`,`Digit 1 to Digit 6`],[`value`,`string`,`''`,`Digits already in, from the first box.`,`each digit's ✏️ Character`],[`message`,`string`,``,`Help text under the boxes, or the error when State is Error.`,`Feedback Message + its text`],[`State`,`'Enabled' | 'Error' | 'Success' | 'Disabled'`,`Enabled`,`Error and Success colour every box and the message; Disabled while it checks.`,`each digit's State`],[`Size`,`'Medium' | 'Small'`,`Medium`,`Medium on phones and in sign-in; Small in a dense panel.`,`Size`],[`onChange`,`(code) => void`,``,`Runs on every digit typed, with the digits so far.`,``],[`onComplete`,`(code) => void`,``,`Runs once the last box is filled: check the code here.`,``]]},g={render:({label:e,message:t,state:n,Size:i})=>r({label:e,message:t||void 0,Size:i,State:n===`Default`?void 0:n}),args:{label:`Code from the SMS`,message:``,state:`Default`,Size:`Medium`},argTypes:{label:{control:`text`},message:{control:`text`},state:{control:`inline-radio`,options:[`Default`,`Error`,`Success`,`Disabled`]},Size:{control:`inline-radio`,options:[`Medium`,`Small`]}}},_={name:`Overview`,...l(`Six boxes for the code, with where it was sent under them.`,()=>d(m,r({label:`Code from the SMS`,message:`Sent to +351 912 345 678.`})),`OTP({ label: 'Code from the SMS', message: 'Sent to +351 912 345 678.', onComplete: (code) => verify(code) });`,{parameters:{ds:{kind:`overview`}}})},v={name:`While typing`,...l(`Each digit has its own box; typing moves on to the next.`,()=>d(m,r({label:`Code from the email`,value:`4829`})),`OTP({ label: 'Code from the email', onChange: (code) => {} });`)},y={name:`A wrong code`,...l(`Say what went wrong and keep the digits, so people can correct one.`,()=>d(m,r({label:`Code from the SMS`,value:`482910`,State:`Error`,message:`That code is not right. Check the SMS or ask for a new one.`})),`OTP({ label: 'Code from the SMS', State: 'Error', message: 'That code is not right. Check the SMS or ask for a new one.' });`)},b={name:`Confirmed`,...l(`Once the code is checked, confirm it before moving on.`,()=>d(m,r({label:`Code from the SMS`,value:`482916`,State:`Success`,message:`Phone number confirmed.`})),`OTP({ label: 'Code from the SMS', value: '482916', State: 'Success', message: 'Phone number confirmed.' });`)},x={name:`Sizes`,...l(`Medium on phones and in sign-in; Small inside a dense panel.`,()=>d(m,r({label:`Medium`}),r({label:`Small`,Size:`Small`})),`OTP({ label: 'Code from the SMS' });                 // Medium
OTP({ label: 'Code from the SMS', Size: 'Small' });`)},S={name:`Two-step sign in`,...l(`Where it is sent, the code, and a way to get a new one.`,()=>u(m,c(`Check your phone`,`We sent a 6-digit code to +351 912 345 678. It expires in 10 minutes.`),r({label:`Code from the SMS`}),o(a({Label:`Verify`}),a({Label:`Send a new code`,Color:`Neutral`,Style:`Ghost`}))),`OTP({ label: 'Code from the SMS', onComplete: (code) => verify(code) });
Button({ Label: 'Verify' });
Button({ Label: 'Send a new code', Color: 'Neutral', Style: 'Ghost' });`)}})))()}export{x as a,C as c,g as d,S as i,f as l,_ as n,y as o,v as r,p as s,b as t,h as u};