// Card: a surface with optional Media, the Card header and a Content slot.
// A card that is one link (href) is an <a>: the whole card is the target and it gets the Hovered, Pressed and
// Focused looks; any other card is an <article> and never reacts to the pointer.
// header: the Card header's own properties ({ '✏️ Title': 'Trip', Subtitle: true, ... }).
// media: the picture's address, or false for none.
// content: what goes in the Content slot (a Node, a list of Nodes, or text); none turns the slot off.
import { render } from '../render.js';

export function Card({ href, header = {}, content, media, ...props } = {}) {
  // no content: the slot is off, so its sample sentence never shows (Figma's Slot boolean)
  if (content == null && !('Slot' in props)) props = { ...props, Slot: false };
  // media: the picture's address; false hides the picture (Figma's Media boolean)
  if (media === false) props = { ...props, Media: false }; else if (typeof media === 'string' && !('Media' in props)) props = { ...props, Media: true };
  const el = render('Card', props, {
    tag: href ? 'a' : 'article',
    nested: { 'Card header': header },
    slots: content != null ? { Content: content } : {},
  });
  if (href) el.href = href; else el.dataset.static = '';
  const m = el.querySelector('.card__media');
  if (m) {
    m.setAttribute('aria-hidden', 'true');
    if (media) { m.style.backgroundImage = `url("${media}")`; m.style.backgroundSize = 'cover'; m.style.backgroundPosition = 'center'; }
  }
  return el;
}
