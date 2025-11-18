# Design Guidelines: Media Download Gallery

## Design Approach
**System Selected:** Material Design-inspired with card-based architecture  
**Rationale:** Content gallery requiring clear visual organization, interactive feedback for downloads, and straightforward data display (view counters)

## Layout Architecture

**Grid System:**
- Desktop (lg:): 3-column grid (grid-cols-3)
- Tablet (md:): 2-column grid (grid-cols-2)  
- Mobile: Single column (grid-cols-1)
- Container: max-w-7xl with generous padding (px-6 lg:px-8)
- Vertical spacing: Standard spacing scale using py-12 (mobile) to py-20 (desktop)

**Spacing Primitives:**
Use Tailwind units of **2, 4, 6, and 8** consistently:
- Card padding: p-6
- Grid gaps: gap-6 lg:gap-8
- Section margins: my-8, my-12
- Button padding: px-6 py-3

## Typography

**Font Family:** Inter via Google Fonts (clean, modern, excellent readability)

**Hierarchy:**
- Page Title: text-4xl lg:text-5xl, font-bold
- Media Titles: text-xl, font-semibold
- Counter Labels: text-sm, font-medium, uppercase tracking-wide
- Counter Numbers: text-2xl, font-bold
- Button Text: text-base, font-medium

## Component Library

### Header
- Full-width container with centered content
- Page title with subtitle explaining the gallery purpose
- Total media count display (e.g., "15 Items Available")

### Media Cards
**Structure per card:**
- Elevated card with rounded corners (rounded-xl) and subtle shadow
- Media preview area (16:9 aspect ratio) with placeholder/thumbnail
- Media title prominently displayed
- View counter section with icon + number display
- Download button (full-width within card)

**Card Anatomy:**
```
┌─────────────────────┐
│  Media Preview      │
│  (16:9 ratio)       │
├─────────────────────┤
│  Media Title        │
│                     │
│  👁 Views: 1,234    │
│                     │
│  [Download Button]  │
└─────────────────────┘
```

### Download Buttons
- Full-width within each card
- Solid background with rounded corners (rounded-lg)
- Icon + text ("Download" with download icon from Heroicons)
- Prominent, tactile appearance
- Clear hover states (subtle scale/brightness change)

### View Counter Display
- Eye icon (Heroicons) + "Views:" label + number
- Positioned above download button
- Clear typographic hierarchy to make numbers scannable

### Footer
- Simple, minimal footer with copyright/credits
- Total downloads across all media (optional metric)

## Images

**Media Thumbnails:**
- Each of the 15 media cards requires a representative thumbnail/preview image
- Images should be 16:9 aspect ratio
- Use placeholder images for now (e.g., gradient backgrounds with media type icons)
- Position: Center of each card, above title

**No Hero Image** - This is a utility-focused gallery, jump straight to the content grid

## Navigation
- Sticky header optional (keep it simple)
- No complex navigation needed - single-page gallery
- Optional filter/sort controls above grid (by views, alphabetically, etc.)

## Key Interactions
- Download button triggers file download with visual feedback
- View counter increments are visible (number updates)
- Cards have subtle hover lift effect (transform scale + shadow increase)
- Loading states for download actions

## Accessibility
- All download buttons have descriptive aria-labels
- View counters have proper semantic markup
- Keyboard navigation fully supported
- Focus states clearly visible on all interactive elements