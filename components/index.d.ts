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

/** Reaction wiring: two kinds only (suka, setuju); names newest first, "Kamu" first when mine. */
export interface ReactionState { count: number; mine: boolean; names: string[] }
export interface ReactionConfig {
  reactions?: Partial<Record<'suka' | 'setuju', ReactionState>>;
  disabled?: boolean; status?: HTMLElement;
  onToggle?(kind: 'suka' | 'setuju', mine: boolean, value: Partial<Record<'suka' | 'setuju', ReactionState>>): void;
}
export interface ReactionHandle {
  value(): Partial<Record<'suka' | 'setuju', ReactionState>>;
  toggle(kind: 'suka' | 'setuju'): boolean;
  set(reactions: Partial<Record<'suka' | 'setuju', ReactionState>>): void;
}
/** Sidebar wiring: one active item; onNavigate preventDefaults and the consumer routes. */
export interface SidebarConfig { status?: HTMLElement; onNavigate?(label: string, item: HTMLElement): void; onCollapse?(collapsed: boolean): void }
export interface SidebarHandle { active(): string | null; setActive(item: HTMLElement | string): boolean; collapse(on?: boolean): boolean; collapsed(): boolean }
/** PageHead wiring: onBack preventDefaults and the consumer routes; every action button reports. */
export interface PageHeadConfig { status?: HTMLElement; onBack?(destination: string, link: HTMLElement): void; onAction?(label: string, btn: HTMLElement): void }
export interface PageHeadHandle { title(): string }
/** StatusBar wiring: sync state read from the markup; set swaps class and words together. */
export type SyncState = 'saved' | 'saving' | 'error' | 'offline';
export interface StatusBarConfig { status?: HTMLElement; onChange?(state: SyncState, text: string): void }
export interface StatusBarHandle { state(): SyncState; set(state: SyncState, text?: string): boolean; setCounts(text: string): void }
/** Banner wiring: role follows the tone (error is alert); close dismisses, show restores. */
export type BannerTone = 'info' | 'success' | 'warning' | 'error';
export interface BannerConfig { status?: HTMLElement; returnFocus?: HTMLElement; onAction?(label: string, btn: HTMLElement): void; onDismiss?(): void }
export interface BannerHandle { tone(): BannerTone; setTone(tone: BannerTone): boolean; dismiss(): boolean; show(): void; visible(): boolean }
/** ConfirmDialog wiring: one at a time; expect arms the type-to-confirm input, reset on every open. */
export interface ConfirmDialogConfig {
  /** exact text the .confirm-type input must match (trimmed, case-sensitive) */
  expect?: string;
  status?: HTMLElement; returnFocus?: HTMLElement;
  openStatus?: string; cancelStatus?: string; okStatus?: string;
  onConfirm?(): void; onCancel?(): void;
}
export interface ConfirmDialogHandle { open(trigger?: HTMLElement): void; close(): void; isOpen(): boolean }
/** PropertyList wiring: Salin buttons copy data-copy, else the row's .pv-mono, else the value text. */
export interface PropertyListConfig { status?: HTMLElement; onCopy?(value: string, ok: boolean): void }
export interface PropertyListHandle { copy(): Promise<boolean> }
/** CodeBlock wiring: Salin copies source, else the .code-line texts, else the code text. */
export interface CodeBlockConfig { /** exact copy string when it differs from the visible text */ source?: string; status?: HTMLElement; onCopy?(value: string, ok: boolean): void }
export interface CodeBlockHandle { source(): string; copy(): Promise<boolean> }

/** Sparkline wiring: values from cfg or data-values, names from cfg.labels or data-labels; goodWhen colors the delta. */
export interface SparklineConfig {
  label?: string; values?: number[]; labels?: string[]; unit?: string;
  goodWhen?: 'up' | 'down'; format?(value: number): string; status?: HTMLElement;
  onScrub?(index: number, value: number): void; onChange?(values: number[]): void;
}
export interface SparklineHandle {
  set(values: number[], labels?: string[]): boolean; values(): number[];
  delta(): { dir: 'up' | 'down' | 'flat'; text: string; spoken: string } | null;
  scrub(index: number): boolean;
}
/** Priority wiring: level 0-4 from cfg or data-level; .prio renders bars plus word, .prio-pick is a five-option radiogroup. */
export interface PriorityConfig {
  level?: number; word?: boolean; label?: string; disabled?: boolean;
  status?: HTMLElement; onChange?(level: number, name: string): void;
}
export interface PriorityHandle {
  level(): number; name(): string; set(level: number): boolean;
}
/** Deadline wiring: ISO date from cfg or data-date; state (none, overdue, today, tomorrow, soon, later, done) is computed from the distance to cfg.today. */
export interface DeadlineConfig {
  date?: string | Date | null; today?: string | Date; done?: boolean; full?: boolean;
  onChange?(state: string, days: number | null): void;
}
export interface DeadlineHandle {
  state(): string; days(): number | null; label(): string;
  set(date: string | Date | null, opts?: { done?: boolean; full?: boolean }): boolean;
}
/** Estimate wiring: points on the 1, 2, 3, 5, 8, 13 scale or null, from cfg or data-points; .est renders pill plus words, .est-pick is a seven-option radiogroup. */
export interface EstimateConfig {
  points?: number | null; compact?: boolean; label?: string; disabled?: boolean;
  status?: HTMLElement; onChange?(points: number | null, band: string): void;
}
export interface EstimateHandle {
  points(): number | null; band(): string; label(): string;
  set(points: number | null): boolean;
}
/** WipLimit wiring: count against a limit (1-99) or null for none, from cfg or data-count/data-limit; slots plus mono count, five computed states. */
export interface WipLimitConfig {
  count?: number; limit?: number | null; name?: string; compact?: boolean;
  status?: HTMLElement; onChange?(state: string, count: number, limit: number | null): void;
}
export interface WipLimitHandle {
  count(): number; limit(): number | null; state(): string; label(): string;
  set(next: { count?: number; limit?: number | null }): boolean;
}
/** BlockedBy wiring: blockers as {id, title, done}; self, duplicate, and untitled entries dropped; three computed states (none, waiting, clear). */
export interface Blocker { id: string | number; title: string; done?: boolean }
export interface BlockedByConfig {
  blockers?: Blocker[]; selfId?: string | number; compact?: boolean;
  status?: HTMLElement;
  onOpen?(blocker: { id: string; title: string; done: boolean }): void;
  onChange?(state: string, waiting: number, total: number): void;
}
export interface BlockedByHandle {
  state(): string; waiting(): number; total(): number; label(): string;
  blockers(): { id: string; title: string; done: boolean }[];
  set(list: Blocker[]): boolean;
  resolve(id: string | number, done?: boolean): boolean;
}
/** CardAge wiring: entry day (ISO, Date, or null) plus column name; seven computed states, compact speaks only from aging up. */
export interface CardAgeConfig {
  since?: string | Date | null; today?: string | Date; column?: string;
  done?: boolean; compact?: boolean; status?: HTMLElement;
  onChange?(state: string, days: number | null): void;
}
export interface CardAgeHandle {
  state(): string; days(): number | null; label(): string;
  set(next: string | Date | null, opts?: { done?: boolean; column?: string }): boolean;
}
/** Workload wiring: used against capacity in one unit (poin by default), either null for none; six computed states, over drawn as a red excess segment. */
export interface WorkloadConfig {
  used?: number | null; capacity?: number | null; unit?: string; name?: string;
  compact?: boolean; status?: HTMLElement;
  onChange?(state: string, used: number | null, capacity: number | null): void;
}
export interface WorkloadHandle {
  state(): string; used(): number | null; capacity(): number | null;
  ratio(): number | null; remaining(): number | null; label(): string;
  set(next: { used?: number | null; capacity?: number | null; unit?: string; name?: string }): boolean;
}
/** Approval wiring: approvers as {id, name, state}; duplicate and unnamed entries dropped, unknown state reads as waiting; five computed states (none, pending, approved, rejected, changes), one rejection decides. */
export interface Approver { id: string | number; name: string; state?: 'waiting' | 'approved' | 'rejected' | 'changes' }
export interface ApprovalConfig {
  approvers?: Approver[]; compact?: boolean;
  status?: HTMLElement;
  onChange?(state: string, approved: number, total: number): void;
}
export interface ApprovalHandle {
  state(): string; approved(): number; waiting(): number; total(): number; label(): string;
  approvers(): { id: string; name: string; state: string }[];
  set(list: Approver[]): boolean;
  decide(id: string | number, state: 'waiting' | 'approved' | 'rejected' | 'changes'): boolean;
}
/** Recurrence wiring: a rule {freq, interval, start, ends, weekdays, monthDay}; three computed states (none, active, ended), next occurrence strictly after today, monthly day clamped to the month's last day. */
export interface RecurrenceRule {
  freq: 'daily' | 'weekly' | 'monthly'; interval?: number;
  start?: string | Date; ends?: string | Date | null;
  weekdays?: number[]; monthDay?: number;
}
export interface RecurrenceConfig {
  rule?: RecurrenceRule | null; today?: string | Date;
  compact?: boolean; status?: HTMLElement;
  onChange?(state: string, next: string | null): void;
}
export interface RecurrenceHandle {
  state(): string; pattern(): string; next(): string | null;
  label(): string; rule(): RecurrenceRule | null;
  set(rule: RecurrenceRule | null): boolean;
}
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
  /** Reaction wiring on a `.reacts` row; renders pills and the add menu from cfg.reactions. */
  reaction(root: HTMLElement, cfg?: ReactionConfig): ReactionHandle;
  /** Sidebar wiring on a `.sidebar` nav; collapse keeps item names in aria-label. */
  sidebar(root: HTMLElement, cfg?: SidebarConfig): SidebarHandle;
  /** PageHead wiring on a `.ph` header; back link plus the action row. */
  pagehead(root: HTMLElement, cfg?: PageHeadConfig): PageHeadHandle;
  /** StatusBar wiring on a `.statusbar` footer; one sync state at a time. */
  statusbar(root: HTMLElement, cfg?: StatusBarConfig): StatusBarHandle;
  /** Banner wiring on a `.banner` strip; one per view, never stacked. */
  banner(root: HTMLElement, cfg?: BannerConfig): BannerHandle;
  /** ConfirmDialog wiring on a `.confirm-wrap`; focus trapped, returned to the trigger. */
  confirmdialog(wrap: HTMLElement, cfg?: ConfirmDialogConfig): ConfirmDialogHandle;
  /** PropertyList wiring on a `.props` list; wires every `.prop-copy` button. */
  propertylist(root: HTMLElement, cfg?: PropertyListConfig): PropertyListHandle;
  /** CodeBlock wiring on a `.codeblock`; wires the `.code-copy` button when present. */
  codeblock(root: HTMLElement, cfg?: CodeBlockConfig): CodeBlockHandle;
  /** Sparkline wiring on a `.spark` figure; hover and arrows scrub one point. */
  sparkline(root: HTMLElement, cfg?: SparklineConfig): SparklineHandle;
  /** Priority wiring on a `.prio` span or `.prio-pick` radiogroup; Mendesak always shows its word. */
  priority(root: HTMLElement, cfg?: PriorityConfig): PriorityHandle;
  /** Deadline wiring on a `.due` span; renders the distance state and keeps aria-label in sync. */
  deadline(root: HTMLElement, cfg?: DeadlineConfig): DeadlineHandle;
  /** Estimate wiring on a `.est` span or `.est-pick` radiogroup; 13 says pecah kartu. */
  estimate(root: HTMLElement, cfg?: EstimateConfig): EstimateHandle;
  /** WipLimit wiring on a `.wip` span; a signal, never a lock, crossings morph the status. */
  wiplimit(root: HTMLElement, cfg?: WipLimitConfig): WipLimitHandle;
  /** BlockedBy wiring on a `.dep` root; a blocker is a card, not a status, crossings morph the status. */
  blockedby(root: HTMLElement, cfg?: BlockedByConfig): BlockedByHandle;
  /** CardAge wiring on an `.age` root; age is time in the column, crossings morph the status. */
  cardage(root: HTMLElement, cfg?: CardAgeConfig): CardAgeHandle;
  /** Workload wiring on a `.load` root; a signal, never a lock, crossings morph the status. */
  workload(root: HTMLElement, cfg?: WorkloadConfig): WorkloadHandle;
  /** Approval wiring on an `.appr` root; one rejection decides, verdict crossings morph the status. */
  approval(root: HTMLElement, cfg?: ApprovalConfig): ApprovalHandle;
  /** Recurrence wiring on a `.recur` root; pattern in words, next occurrence named, rule changes morph the status. */
  recurrence(root: HTMLElement, cfg?: RecurrenceConfig): RecurrenceHandle;
  /** Place a `.menu` under (or above) an anchor and animate it in. */
  popover(menu: HTMLElement, anchor: Element, o?: { gap?: number; minWidth?: number; layer?: HTMLElement }): HTMLElement;
  /** `<svg class="ic"><use href="#i-NAME"/></svg>` markup. */
  icon(name: 'plus' | 'x' | 'cal' | 'checksq' | 'msg' | 'arrow' | 'search' | 'grip' | 'chev' | 'check' | 'trash' | 'user' | 'tag' | 'status' | 'minus' | 'heart' | 'send', cls?: string): string;
  installIcons(): void;
  esc(s: string): string;
  el(tag: string, cls?: string, html?: string): HTMLElement;
}

declare global { interface Window { Obsidian: ObsidianRuntime } }
