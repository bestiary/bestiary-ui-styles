/**
 * Ordered CSS Cascade Layers shared across `@bestiary-ui/styles` and `@bestiary-ui/styles-utils`.
 * Every built CSS entry point begins with this exact layer order.
 */
export const BESTIARY_LAYERS = [
    "bestiary.reset",
    "bestiary.tokens",
    "bestiary.theme",
    "bestiary.base",
    "bestiary.components",
    "bestiary.utilities",
] as const;

/** Union of valid Bestiary CSS cascade layer names. */
export type BestiaryLayer = (typeof BESTIARY_LAYERS)[number];

/** Exact `@layer` preamble prepended to every emitted CSS entry point. */
export const BESTIARY_LAYER_PREAMBLE = `@layer ${BESTIARY_LAYERS.join(", ")};` as const;

/** Semantic color intent applied via `data-severity`. */
export type Severity =
    | "primary"
    | "secondary"
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "contrast";

/** Standard component scale applied via `data-size`. */
export type ComponentSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Visual style variants for `.b-btn` (`data-variant`). */
export type ButtonVariant = "solid" | "soft" | "outline" | "ghost" | "link";

/** Surface style variants for text inputs and selects (`data-variant`). */
export type InputVariant = "outlined" | "filled";

/** Button placement layout for `.b-input-number` (`data-layout`). */
export type InputNumberLayout = "stacked" | "horizontal";

/** Password strength levels for `.b-password-meter` (`data-strength`). */
export type PasswordStrength = "weak" | "fair" | "good" | "strong";

/** Visual style variants for `.b-card` (`data-variant`). */
export type CardVariant = "elevated" | "outlined" | "filled";

/** Visual style variants for `.b-alert` (`data-variant`). */
export type AlertVariant = "soft" | "solid" | "outline";

/** Visual style variants for `.b-badge` (`data-variant`). */
export type BadgeVariant = "solid" | "soft" | "outline";

/** Visual style variants for `.b-chip` (`data-variant`). */
export type ChipVariant = "solid" | "soft" | "outline";

/** Visual style variants for `.b-tabs` (`data-variant`). */
export type TabsVariant = "line" | "pills" | "enclosed";

/** Workflow step status for `.b-step` (`data-status`). */
export type StepStatus = "pending" | "active" | "complete" | "error";

/** Screen edge placement for `.b-drawer` (`data-side`). */
export type DrawerSide = "left" | "right" | "top" | "bottom";

/** Action expansion direction for `.b-speed-dial` (`data-direction`). */
export type SpeedDialDirection = "up" | "down" | "left" | "right";

/** Layout axis applied via `data-orientation`. */
export type Orientation = "horizontal" | "vertical";

/** Open/closed disclosure state applied via `data-state`. */
export type DisclosureState = "open" | "closed";

/** Geometry shape for `.b-avatar` (`data-shape`). */
export type AvatarShape = "circle" | "square";

/** Geometry shape for `.b-skeleton` (`data-shape`). */
export type SkeletonShape = "text" | "rect" | "circle";

/** Width preset for `.b-modal` (`data-size`). */
export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

/** Viewport corner/edge placement for `.b-toast-viewport` (`data-position`). */
export type ToastPosition =
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center";

/** Built-in theme identifiers applied via `data-theme` (or `data-density="compact"`). */
export type ThemeName = "default" | "dark" | "system" | "high-contrast" | "compact";

/**
 * Canonical map of all `.b-*` CSS class names across all 55 Bestiary UI components.
 * Intended for zero-runtime consumption in `@bestiary-ui/vue`, `@bestiary-ui/react`, and `@bestiary-ui/vanilla`.
 */
export const BESTIARY_CLASSES = {
    // Group 1: Forms & Inputs
    button: "b-btn",
    buttonGroup: "b-btn-group",
    input: "b-input",
    inputGroup: "b-input-group",
    inputAddon: "b-input-addon",
    textarea: "b-textarea",
    field: "b-field",
    fieldLabel: "b-field-label",
    fieldHint: "b-field-hint",
    fieldError: "b-field-error",
    checkbox: "b-checkbox",
    radio: "b-radio",
    radioGroup: "b-radio-group",
    switch: "b-switch",
    select: "b-select",
    listbox: "b-listbox",
    option: "b-option",
    slider: "b-slider",
    inputNumber: "b-input-number",
    inputNumberBtn: "b-input-number-btn",
    inputNumberActions: "b-input-number-actions",
    otp: "b-otp",
    otpSlot: "b-otp-slot",
    otpSeparator: "b-otp-separator",
    password: "b-password",
    passwordWrap: "b-password-wrap",
    passwordToggle: "b-password-toggle",
    passwordMeter: "b-password-meter",
    combobox: "b-combobox",
    comboboxChips: "b-combobox-chips",
    comboboxInput: "b-combobox-input",
    calendar: "b-calendar",
    calendarHeader: "b-calendar-header",
    calendarGrid: "b-calendar-grid",
    calendarDay: "b-calendar-day",
    timePicker: "b-time-picker",
    colorPicker: "b-color-picker",
    colorArea: "b-color-area",
    colorHue: "b-color-hue",
    colorAlpha: "b-color-alpha",
    colorSwatch: "b-color-swatch",
    upload: "b-upload",
    uploadDropzone: "b-upload-dropzone",
    uploadList: "b-upload-list",
    uploadItem: "b-upload-item",
    rating: "b-rating",
    ratingItem: "b-rating-item",
    segmented: "b-segmented",
    segmentedItem: "b-segmented-item",
    floatLabel: "b-float-label",

    // Group 2: Data Display & Media
    card: "b-card",
    cardHeader: "b-card-header",
    cardBody: "b-card-body",
    cardFooter: "b-card-footer",
    badge: "b-badge",
    avatar: "b-avatar",
    avatarWrap: "b-avatar-wrap",
    avatarGroup: "b-avatar-group",
    divider: "b-divider",
    table: "b-table",
    tableWrap: "b-table-wrap",
    skeleton: "b-skeleton",
    progress: "b-progress",
    progressBar: "b-progress-bar",
    spinner: "b-spinner",
    alert: "b-alert",
    alertTitle: "b-alert-title",
    alertBody: "b-alert-body",
    kbd: "b-kbd",
    chip: "b-chip",
    chipRemove: "b-chip-remove",
    tree: "b-tree",
    treeItem: "b-tree-item",
    treeRow: "b-tree-row",
    treeToggle: "b-tree-toggle",
    treeChildren: "b-tree-children",
    timeline: "b-timeline",
    timelineItem: "b-timeline-item",
    timelineMarker: "b-timeline-marker",
    timelineConnector: "b-timeline-connector",
    empty: "b-empty",
    result: "b-result",
    resultIcon: "b-result-icon",
    resultTitle: "b-result-title",
    resultActions: "b-result-actions",
    stat: "b-stat",
    statLabel: "b-stat-label",
    statValue: "b-stat-value",
    statTrend: "b-stat-trend",
    descriptions: "b-descriptions",
    descriptionsItem: "b-descriptions-item",
    carousel: "b-carousel",
    carouselTrack: "b-carousel-track",
    carouselSlide: "b-carousel-slide",
    carouselDots: "b-carousel-dots",
    carouselNav: "b-carousel-nav",
    image: "b-image",
    imagePreview: "b-image-preview",
    imageToolbar: "b-image-toolbar",
    meter: "b-meter",
    meterTrack: "b-meter-track",
    meterSegment: "b-meter-segment",
    meterLegend: "b-meter-legend",

    // Group 3: Navigation, Disclosure & Layout
    tabs: "b-tabs",
    tabList: "b-tab-list",
    tab: "b-tab",
    tabPanel: "b-tab-panel",
    accordion: "b-accordion",
    accordionItem: "b-accordion-item",
    accordionTrigger: "b-accordion-trigger",
    accordionPanel: "b-accordion-panel",
    breadcrumb: "b-breadcrumb",
    breadcrumbItem: "b-breadcrumb-item",
    pagination: "b-pagination",
    paginationItem: "b-pagination-item",
    stepper: "b-stepper",
    step: "b-step",
    stepIndicator: "b-step-indicator",
    stepConnector: "b-step-connector",
    menubar: "b-menubar",
    sidebarNav: "b-sidebar-nav",
    navGroup: "b-nav-group",
    navItem: "b-nav-item",
    command: "b-command",
    commandInput: "b-command-input",
    commandList: "b-command-list",
    commandGroup: "b-command-group",
    commandItem: "b-command-item",
    commandShortcut: "b-command-shortcut",
    splitter: "b-splitter",
    splitterPane: "b-splitter-pane",
    splitterHandle: "b-splitter-handle",
    toolbar: "b-toolbar",
    toolbarGroup: "b-toolbar-group",
    toolbarSeparator: "b-toolbar-separator",
    transfer: "b-transfer",
    transferList: "b-transfer-list",
    transferActions: "b-transfer-actions",
    scrollArea: "b-scroll-area",

    // Group 4: Overlays & Feedback
    modal: "b-modal",
    modalHeader: "b-modal-header",
    modalBody: "b-modal-body",
    modalFooter: "b-modal-footer",
    drawer: "b-drawer",
    drawerHeader: "b-drawer-header",
    drawerBody: "b-drawer-body",
    drawerFooter: "b-drawer-footer",
    menu: "b-menu",
    menuItem: "b-menu-item",
    menuSeparator: "b-menu-separator",
    popover: "b-popover",
    tooltip: "b-tooltip",
    toastViewport: "b-toast-viewport",
    toast: "b-toast",
    toastTitle: "b-toast-title",
    toastBody: "b-toast-body",
    speedDial: "b-speed-dial",
    speedDialTrigger: "b-speed-dial-trigger",
    speedDialActions: "b-speed-dial-actions",
} as const;

/** Keys of {@link BESTIARY_CLASSES}. */
export type BestiaryClassKey = keyof typeof BESTIARY_CLASSES;

/** Union of all `.b-*` CSS class names exported by `@bestiary-ui/styles`. */
export type BestiaryClassName = (typeof BESTIARY_CLASSES)[BestiaryClassKey];
