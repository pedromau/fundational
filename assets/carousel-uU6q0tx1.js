import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{H as n,Mt as r,Nt as i,U as a,Y as o,_ as s,d as c,l,n as u,r as d,u as f}from"./iframe-CFLqkbxt.js";var p=t({Accounts:()=>E,Hero:()=>T,Overview:()=>w,docs:()=>x,page:()=>S,playground:()=>C}),m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{o(),i(),c(),m=(e,...t)=>f(e,...t),h=e=>{let t=s(e,`text-body-sm`);return t.style.color=`var(--foreground-neutral-muted)`,t},g=[[`Porto, riverside`,`3 nights · from €240`,`A port cellar tour and a river cruise.`],[`Madeira, Funchal`,`5 nights · from €410`,`Levada walks and the botanical garden.`],[`Douro valley`,`Day trip · from €89`,`Two quintas, lunch and a boat ride.`],[`Azores, São Miguel`,`4 nights · from €380`,`Crater lakes and hot springs.`],[`Algarve, Lagos`,`3 nights · from €210`,`Sea caves by kayak at Ponta da Piedade.`]],_=()=>g.map(([e,t,n])=>r({href:`#`,media:u,header:{"✏️ Title":e,Subtitle:!0,"✏️ Subtitle":t},content:h(n)})),v=[[`Everyday`,`•••• 4821`,`€2,340.18`],[`Savings`,`•••• 0937`,`€8,120.00`],[`Holiday fund`,`•••• 1264`,`€1,800.00`],[`Joint account`,`•••• 7710`,`€640.52`]],y=()=>v.map(([e,t,n])=>r({href:`#`,Arrow:!0,Media:!1,header:{"✏️ Title":e,Subtitle:!0,"✏️ Subtitle":t},content:s(n,`text-heading-sm-strong`)})),b=[{title:`Save for what matters`,action:`Start saving`,image:d},{title:`A card for every trip`,action:`Get the card`,image:d},{title:`Invest from €50 a month`,action:`See how`,image:d}],x={usage:`import { CarouselCards, CarouselHero } from 'src/components/Composite.js';

CarouselCards({ title: 'Weekend getaways', slides: cards });`},S={editorial:`carousel`,usage:`import { CarouselCards, CarouselHero } from 'src/components/Composite.js';
import { Card } from 'src/components/Card.js';

// cards that scroll sideways: any elements, usually link cards
CarouselCards({
  title: 'Weekend getaways',
  slides: trips.map((t) => Card({ href: t.url, media: t.photo, header: { '✏️ Title': t.name } })),
});

// one large slide at a time, with its own action
CarouselHero({ slides: [
  { title: 'Save for what matters', action: 'Start saving', image: photoUrl },
  { title: 'A card for every trip', action: 'Get the card', image: photoUrl },
] });`,when:`- **Carousel cards**: a row of similar things people browse but don't need to compare: trips, products, articles. People scroll it sideways or with the arrows; the first cards show at once.
- **Carousel hero**: a few promotions at the top of a page, one at a time; each slide has one action.
- Put what matters most first: many people never move past the first slides. Keep a hero to three to five slides.
- Nothing moves by itself: people move it.
- **Not a carousel:** items people compare or must all see are a **grid of cards** or a **Table**; steps in a task are a **Stepper**.`,a11y:`| Key | What it does |
|---|---|
| Tab | Moves to Previous, Next, then into the slides (each card is a link) |
| Enter or Space on Previous / Next | Moves by one slide; each is disabled at its end |

- A region with \`aria-roledescription="carousel"\` named by its title (the hero: "Highlights"); each slide a group read as "2 of 5".
- The slides scroll and snap with touch, a trackpad or the arrows; the dots show where you are and jump there on a click.
- The hero's slide is a polite live region: moving to the next slide reads its title.
- Nothing plays by itself, so nothing needs pausing.
- The pictures are decorative; the card's title says what it is.`,api:[[`CarouselCards · title`,`string`,``,`The row's heading and the carousel's name.`,`✏️ Title`],[`CarouselCards · slides`,`Node[]`,`[]`,`The cards, in order; usually Cards with href.`,`Slides slot`],[`CarouselHero · slides`,`Array<{ title, action, image }>`,``,`One large slide each: its headline, its button's label and a picture.`,`✏️ Title, Action`]]},C={render:()=>m(900,n({title:`Weekend getaways`,slides:_()}))},w={name:`Overview`,...l(`Trips to browse: scroll sideways, or use the arrows; each card is a link.`,()=>m(900,n({title:`Weekend getaways`,slides:_()})),`CarouselCards({
  title: 'Weekend getaways',
  slides: [
    Card({ href: '/trips/porto', media: photoUrl, header: { '✏️ Title': 'Porto, riverside', Subtitle: true, '✏️ Subtitle': '3 nights · from €240' }, content: line }),
    Card({ href: '/trips/madeira', media: photoUrl, header: { '✏️ Title': 'Madeira, Funchal', Subtitle: true, '✏️ Subtitle': '5 nights · from €410' }, content: line }),
    // ...
  ],
});`,{parameters:{ds:{kind:`overview`}}})},T={name:`Promotions at the top of a page`,...l(`One slide at a time, each with its own action; the dots show how many there are.`,()=>m(900,a({slides:b})),`CarouselHero({ slides: [
  { title: 'Save for what matters', action: 'Start saving', image: photoUrl },
  { title: 'A card for every trip', action: 'Get the card', image: photoUrl },
  { title: 'Invest from €50 a month', action: 'See how', image: photoUrl },
] });`,{parameters:{ds:{wide:!0}}})},E={name:`Cards without pictures`,...l(`Accounts on a home screen: each card a link to the account, its balance under its name.`,()=>m(900,n({title:`Your accounts`,slides:y()})),`CarouselCards({ title: 'Your accounts', slides: accounts.map((a) =>
  Card({ href: a.url, Arrow: true, Media: false, header: { '✏️ Title': a.name, Subtitle: true, '✏️ Subtitle': a.number }, content: balance })) });`,{parameters:{ds:{wide:!0}}})}})))()}export{x as a,C as c,p as i,T as n,D as o,w as r,S as s,E as t};