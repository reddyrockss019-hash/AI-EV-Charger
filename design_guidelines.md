# EV Charging Infrastructure App - Design Guidelines

## Design Approach

**System Selected**: Material Design 3 (Material You)
**Justification**: Perfect for data-rich utility applications requiring strong visual feedback, card-based information architecture, and mobile-first responsive patterns. Excellent for complex workflows like trip planning and real-time monitoring.

**Key Design Principles**:
- Mobile-first responsive design (primary viewport: mobile, scales to tablet/desktop)
- Information hierarchy through elevation and containment
- Clear visual feedback for all interactions
- Scannable data presentation with progressive disclosure

---

## Typography System

**Font Family**: Roboto (Google Fonts CDN)
- Primary: Roboto (400, 500, 700)
- Monospace: Roboto Mono (for numerical data, percentages, distances)

**Hierarchy**:
- App Title/Headers: text-2xl to text-3xl, font-bold
- Section Headers: text-xl, font-medium
- Card Titles: text-lg, font-medium
- Body Text: text-base, font-normal
- Captions/Meta: text-sm, font-normal
- Data Values (battery %, range, price): text-lg to text-2xl, font-bold, Roboto Mono
- Labels: text-xs, font-medium, uppercase tracking-wide

---

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-6
- Card spacing: p-6, gap-4
- Section margins: my-6 to my-8
- Icon-text gaps: gap-2
- List item spacing: space-y-4
- Screen padding: px-4 on mobile, px-6 on tablet+

**Container Strategy**:
- Mobile: Full width with px-4 padding
- Tablet+: max-w-7xl centered with px-6
- Maps: Full viewport width (w-full)
- Modals/Sheets: max-w-lg for forms, max-w-2xl for details

**Grid Patterns**:
- Station cards: Single column mobile, 2-col tablet (md:grid-cols-2), 3-col desktop (lg:grid-cols-3)
- Quick stats: 2x2 grid mobile, 4-col desktop
- Amenities icons: 4-col grid (grid-cols-4, gap-3)

---

## Core Components

### 1. Navigation & App Shell

**Bottom Navigation** (Mobile Primary):
- 5 tabs: Home, Stations, Trip Planner, Wallet, Profile
- Fixed bottom position with safe-area padding
- Icons from Material Icons (via CDN)
- Active state with filled icon variant
- Height: h-16, icons at w-6 h-6
- Labels: text-xs below icons

**Top App Bar**:
- Sticky header (sticky top-0 z-50)
- Height: h-14
- Contains: Back button (when applicable), page title (text-lg font-medium), action icons (notifications, settings)
- Use elevation/shadow for scroll state

### 2. Authentication Screens

**Login/Register Cards**:
- Centered vertically on screen (min-h-screen flex items-center)
- Form container: max-w-md, p-8
- Logo/App icon: mb-8, w-20 h-20
- Input fields: Full width, h-12, rounded-lg, mb-4
- Primary CTA button: w-full, h-12, rounded-lg, font-medium
- Social login options: Grid 2 columns for Google/Apple sign-in
- Link text for "Forgot Password" / "Switch to Register": text-sm, underline

### 3. Vehicle Connection Interface

**Connection Card**:
- Prominent centered layout
- Vehicle type selector: Two large cards (2-wheeler / 4-wheeler) in grid-cols-2
- Each card: Aspect-square, rounded-xl, p-6, border-2
- Vehicle icon placeholder: w-24 h-24, mb-4
- OBD/Bluetooth pairing UI: Stepper component (3 steps)
- Connection status: Badge with pulsing animation for "searching"

### 4. Dashboard (Home Screen)

**Vehicle Status Panel** (Top of Home):
- Large card with rounded-xl, p-6
- Battery circle gauge: Centered, 160x160px
- Percentage display: text-5xl font-bold in center
- Range estimate below: text-xl, with "km" in text-sm
- Status indicators row: Grid 2x2 for tire pressure, charge time, efficiency score

**AI Insights Card**:
- Collapsible section (initially collapsed to h-16, expands to auto)
- Header with icon and "AI Recommendations" label
- Bullet points with icons for driving tips
- Expandable "Learn More" accordion for behavior analysis

**Quick Actions Grid**:
- 2x2 grid on mobile, 4 columns on tablet+
- Each action: Square card with icon (w-12 h-12), label below
- Actions: Find Charger, Start Trip, Add Funds, Vehicle Settings

### 5. Charging Stations Map View

**Map Container**:
- Full viewport height minus navigation (calc(100vh - 4rem))
- Google Maps integration with custom markers
- Station clusters for zoom-out view

**Station List Sheet** (Bottom Sheet):
- Draggable sheet overlay on map
- Initial height: 40% of viewport (peek state)
- Full height on drag/tap
- Station cards in scrollable list
- Each card: Horizontal layout with station image (w-24 h-24 rounded-lg), details, distance badge

**Station Filters Bar**:
- Horizontal scrollable chips above map
- Chip filters: "Available Now", "Fast Charge", "Type 2", "CCS", "CHAdeMO"
- Active state with filled background

### 6. Station Detail Page

**Hero Section**:
- Image carousel (aspect-video, rounded-t-xl)
- 3-5 photos of station, swipeable
- Overlay badges: "Available" status, connector types

**Station Info Cards**:
- Grid of info cards (2 cols on mobile, 3 on tablet)
- Connector types with pricing per kWh
- Availability status with live update indicator
- Operating hours with current status

**Infrastructure & Amenities**:
- Section with icon grid (grid-cols-4, gap-4)
- Icons for: Restrooms, Food, Water, Mechanic, Spares
- Each icon: w-12 h-12 with label text-xs below
- Available amenities in full opacity, unavailable at 30% opacity

**Action Buttons**:
- Sticky bottom bar with 2 CTAs
- "Navigate" (primary) and "Reserve Slot" (secondary)
- Full width on mobile, max-w-md centered on desktop

### 7. Trip Planner Interface

**Route Input Card**:
- Two location input fields with swap button between
- Current location auto-fill option
- Autocomplete dropdown for suggestions
- Date/Time picker (optional stop for charging)

**Route Preview Map**:
- Full-width map showing route with charging stop markers
- Charging stops numbered and color-coded by availability
- Route summary card overlay: Total distance, estimated time, number of stops

**Charging Stops List**:
- Expandable cards for each recommended stop
- Shows: Stop sequence number, station name, charging time needed, amenities available
- "Alternative Stations" accordion for each stop

**Route Options Toggle**:
- Preference toggles: "Fastest Route" vs "Most Reliable Stations"
- "Avoid toll roads" checkbox
- "Preferred connector type" dropdown

### 8. Wallet Interface

**Balance Card** (Top):
- Large card showing wallet balance: text-4xl font-bold
- "Add Funds" and "Transaction History" buttons below
- Recent activity preview (last 3 transactions)

**Add Funds Sheet**:
- Preset amount chips: ₹500, ₹1000, ₹2000, Custom
- Payment method selector (radio buttons)
- UPI ID input or card details form
- "Add to Wallet" CTA button

**Transaction History List**:
- Each transaction: Horizontal card with icon, station/action name, amount, timestamp
- Filter chips: All, Charging, Refunds, Added Funds
- Infinite scroll pagination

### 9. Profile & Settings

**Profile Header**:
- Avatar (w-24 h-24 rounded-full)
- User name (text-2xl font-bold)
- Member since badge
- Edit profile button

**Settings Sections**:
- Grouped list items with section headers
- Vehicle Management, Payment Methods, Notifications, Preferences, Help & Support
- Each item: Icon, label, chevron-right
- Toggle switches for notification settings

**Connected Vehicles List**:
- Card per vehicle with thumbnail image
- Vehicle name/model, connection status badge
- "Make Primary" and "Remove" actions

---

## Interactive Elements

**Buttons**:
- Primary: h-12, rounded-lg, font-medium, w-full on mobile
- Secondary: Same size with border-2
- Icon buttons: w-10 h-10, rounded-full
- Floating Action Button (FAB): w-14 h-14, rounded-full, fixed bottom-20 right-4 (for quick "Find Charger")

**Input Fields**:
- Height: h-12
- Border: rounded-lg with border
- Focus state with ring-2
- Label: text-sm font-medium, mb-2
- Error state with text-sm text-red-600 below

**Cards**:
- Rounded corners: rounded-xl
- Elevation via shadow-md to shadow-lg
- Padding: p-4 to p-6
- Interactive cards: Add subtle border on hover (desktop)

**Badges**:
- Pill shape: rounded-full, px-3, py-1
- Text: text-xs font-medium
- Usage: Status (Available/Busy), connector types, distance tags

**Chips** (Filters):
- Rounded: rounded-full, px-4, py-2
- Text: text-sm font-medium
- Active state with filled background

---

## Icons

**Library**: Material Icons (via CDN)
**Sizes**: w-5 h-5 (standard), w-6 h-6 (prominent), w-4 h-4 (small/inline)

**Key Icons**:
- Navigation: home, map, route, wallet, account_circle
- Actions: add, search, filter_list, more_vert, notifications
- Status: battery_charging_full, electric_car, bolt, check_circle, warning
- Amenities: restaurant, local_cafe, wc, build, water_drop
- Map: location_on, directions, navigation

---

## Data Visualization

**Battery Gauge**: Circular progress ring (SVG or canvas), 160x160px
**Range Indicator**: Horizontal progress bar with gradient fill
**Charging Speed Graph**: Simple line chart (use Chart.js via CDN)
**Availability Heatmap**: Calendar-style grid for station busy times

---

## Animations

**Use Sparingly**:
- Page transitions: Slide-in from right (0.2s ease-out)
- Bottom sheet drag: Smooth transform with spring physics
- Loading states: Skeleton loaders (pulsing gradient)
- Status changes: Fade transitions (0.3s)
- **No** hover animations on cards
- **No** scroll-triggered effects

---

## Images

**Hero Image**: NOT APPLICABLE (utility app, no marketing hero)

**Required Images**:
1. **Station Photos**: Rectangle (aspect-video), rounded-lg, in station detail carousel
2. **Vehicle Icons**: Illustration-style icons for 2-wheeler/4-wheeler selection (w-24 h-24)
3. **Empty States**: Illustrations for "No stations nearby", "No trips planned" (max-w-xs, centered)
4. **Station Thumbnails**: Small square images (w-20 h-20 rounded-md) in list views

**Placeholder Comments**:
```html
<!-- STATION IMAGE: Photo of charging station, 16:9 aspect ratio -->
<!-- VEHICLE ICON: Minimalist illustration of electric car, 96x96px -->
<!-- EMPTY STATE: Illustration of map with pin, friendly style -->
```