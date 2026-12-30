// fundational/vue: every component as a Vue 3 component, drawn by the same functions as the plain ones.
//
//   import { Button, TextInput, Modal } from 'fundational/vue';
//   <Button label="Save" leading-icon="Check" @click="save" />
//   <TextInput label="Email" v-model="email" />                    // v-model: the component's value
//   <Modal v-model:open="open" title="Delete project?" action="Delete" kind="destructive">
//     <p>Its files are deleted for everyone.</p>                    // the default slot goes in the content area
//   </Modal>
//
// Props are the code names of src/naming.js (variant, size, leadingIcon ...; kebab-case works too).
// Events are the components' own callbacks: @change, @select, @close ... (onX props work as well).
import { defineComponent, h, ref, onMounted, onUpdated, onBeforeUnmount, Teleport } from 'vue';
import { NAMES, specOf, mount } from './adapter.js';
export { setup, toast, tooltip, popover } from './index.js';

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function wrap(name) {
  const spec = specOf(name);
  return defineComponent({
    name,
    inheritAttrs: false,
    props: { modelValue: { default: undefined }, open: { type: Boolean, default: undefined } },
    emits: ['update:modelValue', 'update:open'],
    setup(props, { attrs, slots, emit, expose }) {
      const host = ref(null);
      const slot = spec.content && typeof document !== 'undefined' ? Object.assign(document.createElement('div'), { style: 'display:contents' }) : null;
      let m = null;
      const current = () => {
        const p = {};
        for (const [k, v] of Object.entries(attrs)) if (k !== 'class' && k !== 'style') p[camel(k)] = v === '' ? true : v;
        // v-model -> the component's own value prop and change callback
        if (spec.model && props.modelValue !== undefined && !spec.overlay) {
          p[spec.model] = props.modelValue;
          const own = spec.typed ? p.onChange || p.onInput : p[spec.event];
          if (spec.typed) delete p.onChange;
          p[spec.event] = (v, ...rest) => { emit('update:modelValue', v); if (own) own(v, ...rest); };
        }
        if (!spec.overlay && props.open !== undefined) {   // an Accordion's open (v-model:open)
          p.open = props.open;
          if (spec.model === 'open') { const own = p[spec.event]; p[spec.event] = (v, ...rest) => { emit('update:open', v); if (own) own(v, ...rest); }; }
        }
        if (spec.overlay && props.open !== undefined) {
          p.open = props.open;
          const own = p.onClose;
          p.onClose = (...a) => { emit('update:open', false); if (own) own(...a); };
        }
        return p;
      };
      // class and style go on the component itself (the wrapper is display: contents); plain strings or objects
      const look = () => ({ className: typeof attrs.class === 'string' ? attrs.class : Array.isArray(attrs.class) ? attrs.class.filter((x) => typeof x === 'string').join(' ') : attrs.class && typeof attrs.class === 'object' ? Object.keys(attrs.class).filter((k) => attrs.class[k]).join(' ') : undefined, style: attrs.style });
      onMounted(() => { m = mount(spec, host.value, slots.default ? slot : null); m.update(current(), look()); });
      onUpdated(() => m && m.update(current(), look()));
      onBeforeUnmount(() => m && m.destroy());
      expose({ el: () => host.value && host.value.firstElementChild });
      return () => {
        void Object.keys(attrs).map((k) => attrs[k]); void props.modelValue; void props.open;   // redraw when any of them change
        return h('div', { ref: host, style: 'display:contents', 'data-fundational': name },
          slot && slots.default ? [h(Teleport, { to: slot }, slots.default())] : []);
      };
    },
  });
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
// app.use(Fundational) registers them all globally (<Button>, <TextInput> ...)
export default { install(app) { for (const [n, c] of Object.entries(all)) app.component(n, c); }, ...all };
