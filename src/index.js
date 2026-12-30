// fundational: every component as a plain function that returns a DOM element (any stack, no framework).
// React and Vue: 'fundational/react' and 'fundational/vue' wrap these same functions (src/react.js, src/vue.js).
//
//   import 'design-system/tokens.css';                 // the export: tokens, then every component's CSS
//   import { setup, Button } from 'fundational';
//   import components from 'design-system/components.json';
//   import icons from 'design-system/icons.json';
//   setup({ components, icons });
//   document.body.append(Button({ label: 'Save', variant: 'tonal', onClick: save }));
// Options take the code names of src/naming.js (label, variant, size, leadingIcon ...); Figma's own names still work.
import { useLibrary, useIcons } from './render.js';

// hands the export's components.json (and icons.json) to the renderer: call it once, before drawing anything
export function setup({ components, icons } = {}) {
  if (!components) throw new Error('setup() needs the export\'s components.json: setup({ components, icons })');
  useLibrary(components.components || components);
  useIcons(icons || null);
}

import * as C from './all.js';
import API from './api.json';
import { toOptions } from './naming.js';

const wrap = (n) => (o = {}) => C[n](toOptions(n, o));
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
} = Object.fromEntries(Object.keys(API).filter((n) => typeof C[n] === 'function' && n !== 'Field').map((n) => [n, wrap(n)]));
export { tooltip, popover, modalPreview, chartTheme } from './all.js';
// toast takes the code names too: variant (Style) and size (Size), as every component does
const figmaCase = (v) => (typeof v === 'string' && v === v.toLowerCase() ? v.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : v);
const toastOpts = ({ variant, size, ...o } = {}) => Object.assign(o, variant ? { Style: figmaCase(variant) } : {}, size ? { Size: figmaCase(size) } : {});
export const toast = (o) => C.toast(toastOpts(o));
export const toastPreview = (o) => C.toastPreview(toastOpts(o));
export { codeName, codeValue, propsOf, toOptions } from './naming.js';
