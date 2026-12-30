// fundational/react: every component as a React component, drawn by the same functions as the plain ones (one CSS, one
// behaviour, so React, Vue and plain HTML can't drift apart).
//
//   import { Button, TextInput, Modal } from 'fundational/react';
//   <Button label="Save" leadingIcon="Check" onClick={save} />
//   <TextInput label="Email" value={email} onChange={setEmail} />          // controlled: value + onChange
//   <Modal open={open} onClose={() => setOpen(false)} title="Delete project?" action="Delete" kind="destructive">
//     <p>Its files are deleted for everyone.</p>                            // children go in the content area
//   </Modal>
//
// Props are the code names of src/naming.js (variant, size, leadingIcon ...); className and style go on the component.
import { createElement, forwardRef, useLayoutEffect, useRef, useState, useImperativeHandle } from 'react';
import { createPortal } from 'react-dom';
import { NAMES, specOf, mount } from './adapter.js';
export { setup, toast, tooltip, popover } from './index.js';

const useIso = typeof window === 'undefined' ? () => {} : useLayoutEffect;   // nothing to draw on the server

function wrap(name) {
  const spec = specOf(name);
  const Comp = forwardRef(function FundationalComponent({ children, className, style, ...props }, ref) {
    const host = useRef(null), m = useRef(null);
    const [slot] = useState(() => (spec.content && typeof document !== 'undefined' ? Object.assign(document.createElement('div'), { style: 'display:contents' }) : null));
    useImperativeHandle(ref, () => host.current && host.current.firstElementChild, []);
    useIso(() => { m.current = mount(spec, host.current, children != null ? slot : null); return () => m.current.destroy(); }, []);
    useIso(() => { m.current.update(props, { className, style }); });
    return createElement('div', { ref: host, style: { display: 'contents' }, 'data-fundational': name },
      slot && children != null ? createPortal(children, slot) : null);
  });
  Comp.displayName = name;
  return Comp;
}

const all = Object.fromEntries(NAMES.map((n) => [n, wrap(n)]));
export const {
  Accordion, AccordionGroup, Avatar, AvatarGroup, Badge, Banner, BottomSheet, Breadcrumbs, Button, ButtonGroup, Calendar, Card,
  CardReveal, CarouselCards, CarouselHero, Chart, ChatComposer, ChatMessage, ChatTyping, ChatWindow, Checkbox, CheckboxCard, CheckboxGroup,
  Chip, Combobox, Comment, CommentComposer, CommentThread, Counter, DataGrid, DataTable, DatePicker, DescriptionList, Divider,
  Drawer, EmptyState, FeatureItem, FileUpload, FilterChip, FloatingActionButton, Footer, IconButton, InlineMessage, Link, List,
  IconTile, Listbox, Loading, MenuButton, Skeleton, Modal, ModalBrand, MultiSelect, NavigationBar, NumberInput, NumberStepper, OTP, Pagination,
  PasswordInput, PhoneInput, PricingCard, ProgressBar, Quote, Radio, RadioCard, RadioGroup, Rating, RatingField, Schedule, SearchInput,
  SectionHeader, SegmentedControl, Select, Sidebar, Slider, SliderRange, Spinner, SplitButton, StatCard, StatGroup, Stepper,
  StepperCompact, Switch, SwitchCard, TableCards, Tabs, TextArea, TextInput, TimePicker, Timeline, ToggleButton,
  ToggleButtonGroup, Tree,
} = all;
export default all;
