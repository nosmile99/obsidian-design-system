/** Obsidian motion runtime — window.Obsidian. Vanilla JS, no framework; pairs with bundle.css class names. */

export interface MotionPreset {
  /** Honey Bubble duration, ms (--hb-dur, 616). */ dur: number;
  /** Duration of a card flying between columns (dur × --hb-moved-k). */ moved: number;
  /** Delay between staggered items (dur × --hb-stagger-k ≈ 43ms). */ stagger: number;
  /** Blur an element enters from / exits to (--hb-blur, 12px). */ blur: string;
  /** Press swell scale (--hb-swell, 1.1). */ swell: number;
  ease: string; pop: string; soft: string;
  /** Dark Luxe: 161 / 175 / 137 ms × --speed-multiplier. */ dlDur: number; enter: number; exit: number;
  dlEase: string; exitEase: string;
  /** UX holds: toast 3200ms, confirmed-button 1600ms. */ toastHold: number; confirmHold: number;
}

export interface AppearOptions { delay?: number; /** 'hb' Honey Bubble (default) or 'dl' Dark Luxe enter */ kind?: 'hb' | 'dl'; /** gold glow on entry, default true */ glow?: boolean }
export interface VanishOptions { kind?: 'hb' | 'dl'; /** remove node after, default true */ remove?: boolean; /** px drift on X, default -16 */ dir?: number }

export interface RollerHandle { host: HTMLElement; reset(): void; set(n: number, o?: { delay?: number }): void }

export interface TabHandle { select(i: number): void }

export interface SelectOption { v: string; label: string; /** avatar/dot HTML lead, optional */ lead?: string; disabled?: boolean; note?: string }
export interface SelectGroup { group?: string | null; items: SelectOption[] }
export interface SelectConfig { value?: string; options: SelectGroup[]; onPick?(value: string, option: SelectOption): void }
export interface SelectHandle { value(): string; set(v: string): void; open(): void; close(): void }

export interface PaginationHandle { render(): void; current(): number }

/** Drawer wiring: [data-open="<id>"] triggers, [data-close], backdrop, Esc + focus trap. Installs once. */
export interface DrawerHandle { open(id: string, trigger?: HTMLElement): void; close(): void }
/** Ctrl K overlay on a `.palette` element; onRun defaults to a toast. */
export interface PaletteHandle { open(trigger?: HTMLElement): void; close(): void }
/** Filter bar: reports {query, chips}; consumer filters the list and calls setCount. */
export interface FilterBarConfig { total?: number; onChange?(query: string, chips: string[]): void }
export interface FilterBarHandle { setCount(shown: number): void }
/** Slider wiring: unit is the value suffix ("jam", or none); min is the optional minimum rule. */
export interface SliderConfig { unit?: string; min?: number; err?: HTMLElement; onValue?(value: number, text: string): void }
export interface SliderHandle { value(): number; set(v: number): void; checkMin(): boolean }
/** Stepper wiring: current is the zero-based index of the current step (default: the .is-current step, else 0). */
export interface StepperConfig { current?: number; onChange?(index: number, label: string): void }
export interface StepperHandle { current(): number; goTo(i: number): void; next(): void; back(): void }
/** Calendar card: title, status tone, and the label name the day-list row shows. */
export interface CalendarCard { t: string; tone: 'backlog' | 'doing' | 'blocked' | 'done'; label: string }
export interface CalendarConfig {
  year: number; month: number; /** today as 'YYYY-MM-DD' */ today?: string;
  cards?: Record<string, CalendarCard[]>;
  onSelect?(date: string, cards: CalendarCard[]): void; onOpen?(card: CalendarCard): void; onMonth?(year: number, month: number): void;
}
export interface CalendarHandle { setMonth(year: number, month: number, animate?: boolean): void; select(date: string): void; current(): { year: number; month: number; selected: string } }
/** Checkbox wiring: the "Pilih semua" parent is the one checkbox without a name (or cfg.parent); children share one name (or cfg.children). */
export interface CheckboxConfig { parent?: string | HTMLInputElement; children?: string; onChange?(checked: number, total: number): void }
export interface CheckboxHandle { checked(): number; total(): number; setAll(on: boolean): void }
/** TimePicker wiring: popover placed with Obsidian.popover; minute pick confirms and closes. */
export interface TimeValue { h: number; m: number }
export interface TimePickerConfig { step?: number; value?: TimeValue | null; onPick?(value: TimeValue | null): void }
export interface TimePickerHandle { value(): TimeValue | null; set(v: TimeValue | null): void; open(): void; close(): void }
/** Table row: the same card data the board uses, with a stable id and a sortable value per sortable column. */
export interface TableRow { id: string; title: string; status: 'backlog' | 'doing' | 'blocked' | 'done'; statusLabel: string; labels: string[]; due: string; dueLabel: string; owner: string; hue: number; ownerName: string }
export interface TableConfig {
  rows: TableRow[]; /** row selection on, default true */ selectable?: boolean;
  onSort?(key: string, dir: number): void; onSelect?(ids: string[]): void;
  onOpen?(row: TableRow): void; onAction?(act: string, ids: string[]): void;
}
export interface TableHandle { setRows(rows: TableRow[]): void; clearSelection(): void; selected(): string[]; sort(key: string): void }

/** DateRangePicker wiring: two month grids; first pick sets the start, second confirms and closes. */
export interface DateRange { start: Date; end: Date | null }
export interface DateRangeConfig { value?: DateRange | null; /** left month shown first */ view?: Date; onPick?(range: DateRange | null): void }
export interface DateRangeHandle { value(): DateRange | null; set(v: DateRange | null): void; open(): void; close(): void }
/** ColorPicker wiring: the five label tones plus no colour; one click confirms. */
export interface ColorTone { id: string; name: string; /** token reference, e.g. "var(--label-dev)"; null is no colour */ token: string | null }
export interface ColorPickerConfig { value?: string | null; tones?: ColorTone[]; onPick?(toneId: string | null): void }
export interface ColorPickerHandle { value(): string | null; set(v: string | null): void; open(): void; close(): void }
/** TreeView wiring: roving tabindex over visible rows, arrows, Home/End, type-ahead. */
export interface TreeViewConfig { status?: HTMLElement; onSelect?(label: string, item: HTMLElement): void; onToggle?(item: HTMLElement, open: boolean): void }
export interface TreeViewHandle { selected(): string | null }
/** MemberPicker wiring: searchable member list; one click confirms. */
export interface Member { id: string; name: string; role: string; initials: string; hue: number; /** reason shown instead of the check, e.g. "Cuti" */ disabled?: string }
export interface MemberPickerConfig { members: Member[]; value?: string | null; onPick?(memberId: string | null): void }
export interface MemberPickerHandle { value(): string | null; set(v: string | null): void; open(): void; close(): void }
/** TagInput wiring: Enter or comma adds, Backspace on empty removes the last tag; tone fixed by the word. */
export interface TagInputConfig { tags?: string[]; /** label cap, default 8 */ max?: number; status?: HTMLElement; onChange?(tags: string[]): void }
export interface TagInputHandle { value(): string[]; set(tags: string[]): void; add(word: string): boolean; remove(word: string): boolean }
/** Dropzone wiring: drop or pick files into an Attachment list; refused files are named, accepted ones still land. */
export interface DropFile { name: string; size: number }
export interface DropzoneConfig {
  /** seed records matching the rows already rendered */ files?: DropFile[];
  /** accepted extensions without dots, default pdf/png/jpg/jpeg */ accept?: string[];
  /** per-file limit in bytes, default 10 MB */ maxBytes?: number;
  list?: HTMLElement; status?: HTMLElement; err?: HTMLElement; note?: HTMLElement;
  onChange?(files: DropFile[]): void; onOpen?(name: string, row: HTMLElement): void; onDownload?(name: string, row: HTMLElement): void;
}
export interface DropzoneHandle { value(): DropFile[]; receive(files: Iterable<{ name: string; size: number }>): { accepted: number; rejected: number }; remove(name: string): void }
/** EditableText wiring: click to edit; Enter or blur commits, Escape reverts, empty commit reverts. */
export interface EditableTextConfig { value?: string; /** empty-state text, default "Belum diatur" */ emptyText?: string; /** status line label, default "Judul" */ statusLabel?: string; status?: HTMLElement; onCommit?(value: string): void }
export interface EditableTextHandle { value(): string; set(v: string): void; open(): void; editing(): boolean }
/** NotificationList wiring: row click marks read and opens; badge and status track the unread count. */
export interface NotificationListConfig { onOpen?(item: HTMLElement, row: HTMLElement): void; onRead?(item: HTMLElement): void }
export interface NotificationListHandle { unread(): number; markAllRead(): void; /** row markup plus its aria-label; null when the panel has no list (EmptyState) */ prepend(html: string, label: string): HTMLElement | null }

export interface ObsidianRuntime {
  motion(): MotionPreset;
  appear(el: Element, o?: AppearOptions): Promise<void>;
  vanish(el: Element, o?: VanishOptions): Promise<void>;
  toggleShown(el: HTMLElement, on: boolean): void;
  pop(el: Element, delay?: number, scale?: number): void;
  /** Morphing label: host is a `.ml` span. */
  morph(host: HTMLElement, text: string, animate?: boolean): void;
  /** FLIP: snap before a DOM change, play after. */
  snap(els: Iterable<Element>): Map<Element, DOMRect>;
  play(m: Map<Element, DOMRect>, o?: { skip?: Element[]; dur?: number; ease?: string }): void;
  /** Digit roller on a `.roller` span. */
  Roller(host: HTMLElement): RollerHandle;
  grow(ta: HTMLTextAreaElement): void;
  /** One toast at a time; tone is any CSS color for its dot. */
  toast(msg: string, tone?: string): HTMLElement;
  /** Wire a `.seg` segmented control (lens + ink). */
  segmented(el: HTMLElement, onChange?: (index: number, btn: HTMLElement) => void): { select(i: number): void };
  /** Wire a `.tabs` tablist (click + arrows + Home/End). */
  tabs(el: HTMLElement, onChange?: (index: number, tab: HTMLElement) => void): TabHandle;
  /** Set a `.progress` bar to pct (0-100); keeps aria-valuenow in sync. Returns the clamped value. */
  progress(el: HTMLElement, pct: number): number;
  /** Render a `.pagination` nav from its data-total/current/size/count attributes. */
  pagination(nav: HTMLElement, onPage?: (page: number) => void): PaginationHandle;
  /** Combobox on a `.select` root; renders the list, flips above on overflow. */
  select(root: HTMLElement, cfg: SelectConfig): SelectHandle;
  /** Set a `.pring` ring to value (0-100); check replaces the number at 100. */
  pring(el: HTMLElement, value: number): number;
  /** Wire the `.notice-close` button(s) inside a `.notice` to hide it. */
  notice(el: HTMLElement): HTMLElement;
  /** Wire the `.crumb-more` button in a `.crumbs` list to reveal collapsed levels. */
  breadcrumb(ol: HTMLElement): HTMLElement;
  /** Light up `.kbd[data-key]` keys while the matching physical key is held. Installs once. */
  kbd(): void;
  /** Wire drawers: [data-open="<id>"] triggers, [data-close], backdrop, Esc + focus trap. Installs once. */
  drawer(): void;
  /** Ctrl K overlay on a `.palette` element; onRun defaults to a toast. Returns {open, close}. */
  palette(el: HTMLElement, onRun?: (label: string, item: HTMLElement) => void): PaletteHandle;
  /** Wire a `.filter-bar`; reports {query, chips} via onChange, consumer filters and calls setCount. */
  filterbar(bar: HTMLElement, cfg?: FilterBarConfig): FilterBarHandle;
  /** Wire a `.slider` root; mirrors the native range input into the fill width, value text and aria-valuetext. */
  slider(root: HTMLElement, cfg?: SliderConfig): SliderHandle;
  /** Wire a `.stepper` ol; moves .is-done/.is-current as the flow advances, done steps become .step-go buttons. */
  stepper(ol: HTMLElement, cfg?: StepperConfig): StepperHandle;
  /** Render a `.calendar` month grid; consumer provides the month and cards keyed by date. */
  calendar(root: HTMLElement, cfg?: CalendarConfig): CalendarHandle;
  /** Checkbox wiring: the "Pilih semua" parent is the one checkbox without a name (or cfg.parent); children share one name (or cfg.children). */
  checkbox(group: HTMLElement, cfg?: CheckboxConfig): CheckboxHandle;
  /** TimePicker wiring: popover placed with Obsidian.popover; minute pick confirms and closes. */
  timepicker(root: HTMLElement, cfg?: TimePickerConfig): TimePickerHandle;
  /** Table wiring: renders rows from cfg.rows; consumer owns order, selection, and bar actions. */
  table(root: HTMLElement, cfg?: TableConfig): TableHandle;
  /** DateRangePicker wiring on a `.range-picker` root; popover placed with Obsidian.popover. */
  daterange(root: HTMLElement, cfg?: DateRangeConfig): DateRangeHandle;
  /** ColorPicker wiring on a `.color-picker` root; popover placed with Obsidian.popover. */
  colorpicker(root: HTMLElement, cfg?: ColorPickerConfig): ColorPickerHandle;
  /** TreeView wiring on a `.tree` list; one tab stop, disabled leaves skipped. */
  treeview(tree: HTMLElement, cfg?: TreeViewConfig): TreeViewHandle;
  /** MemberPicker wiring on a `.member-picker` root; popover placed with Obsidian.popover. */
  memberpicker(root: HTMLElement, cfg?: MemberPickerConfig): MemberPickerHandle;
  /** TagInput wiring on a `.tag-input` root; one field edits one label list. */
  taginput(root: HTMLElement, cfg?: TagInputConfig): TagInputHandle;
  /** Dropzone wiring on a `.dropzone` zone; one zone feeds one Attachment list. */
  dropzone(zone: HTMLElement, cfg?: DropzoneConfig): DropzoneHandle;
  /** EditableText wiring on an `.editable` wrapper; one editable per heading. */
  editabletext(root: HTMLElement, cfg?: EditableTextConfig): EditableTextHandle;
  /** NotificationList wiring on a `.notif` panel; newest first, at most 20 rows. */
  notificationlist(root: HTMLElement, cfg?: NotificationListConfig): NotificationListHandle;
  /** Place a `.menu` under (or above) an anchor and animate it in. */
  popover(menu: HTMLElement, anchor: Element, o?: { gap?: number; minWidth?: number; layer?: HTMLElement }): HTMLElement;
  /** `<svg class="ic"><use href="#i-NAME"/></svg>` markup. */
  icon(name: 'plus' | 'x' | 'cal' | 'checksq' | 'msg' | 'arrow' | 'search' | 'grip' | 'chev' | 'check' | 'trash' | 'user' | 'tag' | 'status' | 'minus' | 'heart' | 'send', cls?: string): string;
  installIcons(): void;
  esc(s: string): string;
  el(tag: string, cls?: string, html?: string): HTMLElement;
}

declare global { interface Window { Obsidian: ObsidianRuntime } }
