# Minecraft Server Management Panel - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern developer platforms (Vercel, Railway, Render) combined with gaming-focused interfaces (Discord, Steam) to create a premium server management experience. The design balances technical functionality with visual sophistication, using glassmorphic elements strategically to create depth without sacrificing information density.

## Core Design Principles

1. **Information Hierarchy**: Console output and critical server stats take visual priority
2. **Purposeful Depth**: Glassmorphic effects create visual layers that organize functionality
3. **Technical Clarity**: Dense information presented in scannable, organized chunks
4. **Professional Gaming Aesthetic**: Premium feel that appeals to server administrators

## Typography System

**Primary Font**: Inter or SF Pro (via Google Fonts CDN)
- Headers: Font weight 700, sizes ranging from text-3xl (primary headings) to text-lg (section headers)
- Body Text: Font weight 400-500, text-sm to text-base for readability in data-dense areas
- Console/Code: JetBrains Mono or Fira Code at text-xs to text-sm with font-mono class

**Hierarchy Implementation**:
- Page titles: text-3xl font-bold tracking-tight
- Section headers: text-xl font-semibold
- Card titles: text-lg font-medium
- Body content: text-sm font-normal
- Console output: text-xs font-mono with line-height-relaxed for readability
- Stats/metrics: text-2xl font-bold for numbers, text-xs uppercase tracking-wide for labels

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4 to p-6
- Section spacing: space-y-4 to space-y-6
- Card gaps: gap-4 for grids
- Icon-to-text spacing: gap-2

**Grid Structure**:
- Primary Layout: Sidebar (w-64 fixed) + Main content area (flex-1)
- Dashboard: CSS Grid with grid-cols-1 md:grid-cols-2 lg:grid-cols-4 for stat cards
- File Manager: Two-column split - file tree (w-72) + file viewer/editor (flex-1)
- Console Area: Full-width, min-h-96 with max-height constraints

**Container Specifications**:
- Max widths: Use w-full with inner padding (px-6 to px-8)
- Console containers: Bounded by viewport height with overflow-y-auto
- Card components: Rounded corners (rounded-lg to rounded-xl)

## Component Library

### Navigation & Structure

**Sidebar Navigation**:
- Fixed left sidebar with backdrop-blur effect
- Navigation items with icon + label, gap-3 spacing
- Active state: Distinct visual treatment with indicator
- Collapsible on mobile with hamburger menu
- Height: h-screen with overflow-y-auto
- Contains: Logo (h-8), nav links, server selector dropdown, resource summary widget

**Top Bar**:
- Sticky header (sticky top-0 z-50) with backdrop-blur
- Height: h-16 with flex items-center justify-between
- Contains: Breadcrumb navigation, server status indicator (live/stopped/starting), quick actions (start/stop/restart buttons), user profile

### Primary Components

**Server Console Panel**:
- Full-width terminal-style container
- Background: Semi-transparent with backdrop-blur-md
- Border: Subtle glow effect
- Min height: min-h-96, max height: max-h-[600px]
- Scrollable output area with sticky input field at bottom
- Command input: Full-width with rounded borders, h-12
- Output lines: text-xs font-mono with alternating subtle background rows
- Timestamp prefix: Opacity-70 for visual separation

**File Manager Interface**:
- Split layout: Tree view (left, w-72) + Content area (right, flex-1)
- Tree view: Collapsible folders with indent spacing (pl-4 per level)
- File list: Table layout with columns: Name, Size, Modified, Actions
- Action buttons: Icon-only with tooltips, gap-2 spacing
- Drag-and-drop zone: Dashed border outline with prominent upload icon when active
- File editor: Full-height with syntax highlighting, line numbers (w-12)

**Resource Monitoring Cards**:
- Grid layout: 4 cards on desktop (grid-cols-4), 2 on tablet, 1 on mobile
- Card structure: Padding p-6, rounded-xl, backdrop-blur
- Metric display: Large number (text-3xl font-bold) + label (text-xs uppercase)
- Chart area: h-24 with smooth gradient fills
- Live indicator: Pulsing dot animation for real-time data

**Player Management List**:
- Table format with player avatar (w-8 h-8 rounded-full) + name + status
- Action buttons per row: Kick, Ban, OP (icon buttons with tooltips)
- Search/filter bar above table (h-10 with icon prefix)
- Empty state: Centered illustration + helpful text when no players online

**Settings/Configuration Panels**:
- Tabbed interface for different config files
- Tab bar: Horizontal scroll on mobile, fixed on desktop
- Editor pane: Full-height code editor with syntax highlighting
- Side-by-side layout option: Split view for comparison
- Action bar: Sticky bottom with Save, Reset, Cancel buttons

### Interactive Elements

**Buttons**:
- Primary actions: h-10 px-6 rounded-lg font-medium
- Secondary actions: h-9 px-4 rounded-md
- Icon buttons: w-9 h-9 rounded-md flex items-center justify-center
- Danger actions: Distinct styling for destructive operations
- Button groups: Joined with gap-2, wrapped in flex container

**Form Inputs**:
- Text inputs: h-10 px-4 rounded-md with focus ring
- Dropdowns: Custom styled select with chevron icon
- Toggles: Modern switch design (w-11 h-6)
- File upload: Drag-drop zone with click-to-browse fallback

**Status Indicators**:
- Server status badge: Inline-flex items-center gap-2, rounded-full px-3 py-1
- Pulsing dot for live states
- Progress bars: h-2 rounded-full with animated fill
- Toast notifications: Fixed bottom-right, slide-in animation, max-w-sm

## Visual Treatment

**Glassmorphic Elements**:
- Applied to: Navigation sidebar, top bar, modal overlays, floating panels
- Effect: backdrop-blur-lg with semi-transparent backgrounds
- Borders: Subtle 1px borders with reduced opacity
- Shadows: Layered shadows for depth (shadow-lg to shadow-2xl)

**Card Design**:
- All cards use: Rounded corners (rounded-xl), padding (p-6), backdrop-blur-md
- Hover states: Subtle lift effect with shadow transition
- Nested cards: Reduced padding (p-4) with lighter backdrop-blur

**Data Visualization**:
- Charts: Smooth gradient fills, no harsh gridlines
- Height: h-24 for mini charts, h-64 for detailed views
- Tooltips: Positioned absolutely with backdrop-blur and arrow indicator

## Responsive Behavior

**Breakpoints**:
- Mobile (default): Single column, collapsed sidebar (drawer)
- Tablet (md:): 2-column layouts, side drawer for file tree
- Desktop (lg:): Full layout with fixed sidebar, 4-column grids

**Mobile Adaptations**:
- Sidebar becomes full-screen overlay
- Stats grid reduces to single column with horizontal scroll option
- Console input becomes sticky at bottom with safe area padding
- Tables switch to card-based layouts for better mobile readability

## Offline Mode Indicators

**Connectivity Status**:
- Persistent banner when offline: Fixed top with slide-down animation
- Syncing indicator: Small rotating icon in top bar when syncing cached changes
- Offline-first messaging: Helpful hints about which features work offline

**PWA Install Prompt**:
- Non-intrusive banner with "Install App" CTA
- Dismissible with "Don't show again" option
- Appears after 30 seconds on first visit

## Images & Media

**No Hero Image**: This is a utility application - no marketing hero needed

**Icons**:
- Use Heroicons via CDN (outline for inactive, solid for active states)
- Icon sizes: w-5 h-5 for nav items, w-4 h-4 for inline, w-6 h-6 for prominent actions
- Server type icons: Custom icons for Vanilla, Paper, Forge, etc. (SVG placeholders)

**Illustrations**:
- Empty states: Simple line art illustrations for empty file manager, no players online
- Size: max-w-xs centered in empty containers

## Special Considerations

**Console Design**: Must feel like actual terminal - monospace font, proper spacing, scrollback buffer with virtualization for performance

**Code Editor**: Integrate Monaco-style syntax highlighting with theme matching overall design

**Real-time Updates**: Visual feedback for all live data (pulsing indicators, smooth chart updates)

**File Operations**: Clear visual feedback for drag operations, upload progress, batch operations