# Design Guidelines: Expense Management SaaS Landing Page

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern SaaS leaders like Stripe, Linear, and Notion for clean, trust-building interfaces that balance visual appeal with functional clarity. This expense management platform requires credibility through polish and professionalism while maintaining approachability.

## Core Design Principles
1. **Trust Through Clarity** - Clean layouts with generous whitespace build confidence
2. **Product-Forward** - App screenshots and UI mockups take center stage
3. **Progressive Disclosure** - Each section reveals value systematically
4. **Professional Accessibility** - B2B SaaS audience expects sophisticated yet intuitive design

---

## Typography System

**Primary Font**: Inter (via Google Fonts)
- Hero Headline: font-bold, text-5xl (mobile) to text-7xl (desktop), tracking-tight
- Section Headlines: font-bold, text-4xl to text-5xl, tracking-tight
- Feature Titles: font-semibold, text-2xl to text-3xl
- Body Copy: font-normal, text-lg, leading-relaxed (max-w-2xl for readability)
- Pricing/Numbers: font-bold, text-4xl to text-6xl
- UI Labels: font-medium, text-sm, uppercase, tracking-wide

**Secondary Font**: System UI stack for form elements and subtle UI text

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 (mobile) to py-32 (desktop)
- Component gaps: gap-8 to gap-16
- Card padding: p-8 to p-12
- Element spacing: space-y-6 to space-y-8

**Container Strategy**:
- Full-width sections with inner max-w-7xl mx-auto px-6
- Content sections: max-w-6xl
- Text-heavy areas: max-w-3xl for optimal reading

**Grid Patterns**:
- Features: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Pricing: 3-column equal-width cards
- App Screenshots: 2-column alternating image/text layout

---

## Component Library

### Navigation
- Sticky header with backdrop-blur effect
- Logo left, navigation center, CTA button right
- Navigation links: font-medium, text-base, hover underline effect
- Primary CTA button in header (contrasting treatment)

### Hero Section (80vh minimum)
- Large, centered headline with supporting tagline below
- Two-CTA pattern: Primary "Get Started" + Secondary "Watch Demo"
- Hero buttons with blurred backgrounds (backdrop-blur-md, bg-white/10 borders)
- Subtle animated gradient background or mesh pattern
- Optional: Floating dashboard mockup image below CTAs

### Feature Cards
- Icon (48px × 48px) at top
- Bold title (text-2xl)
- Description (text-lg, text-gray-600 equivalent)
- Rounded corners (rounded-2xl)
- Subtle shadow on hover (transition-shadow)
- Padding: p-8

### Product Showcase Sections
- Alternating left/right image-text layout
- Large mockup images (app screenshots, dashboard views)
- Rounded borders with subtle shadows (rounded-3xl, shadow-2xl)
- Text block with headline, description list, and supporting copy
- Mockups should appear to "float" with depth (shadow-2xl)

### Pricing Cards
- Three equal-width cards in container
- Card structure: Plan name, price (large, bold), billing cycle, feature list, CTA button
- Middle tier with "Popular" badge and elevated styling (transform scale-105, deeper shadow)
- Feature lists with checkmark icons (text-base, space-y-3)
- Full-width CTA buttons at card bottom

### Email Capture Section
- Centered layout with headline + tagline
- Inline form: email input + submit button in single row (flex)
- Input: rounded-l-full, large padding (px-6 py-4)
- Button: rounded-r-full, seamless connection to input
- Trust indicator text below form ("Join 10,000+ teams")

### Footer
- Four-column layout (Company, Product, Resources, Legal)
- Social media icons (24px, circular)
- Newsletter signup section
- Copyright and trust badges

---

## Images

### Hero Image
**Large dashboard mockup** positioned below CTA buttons, showing:
- Modern expense dashboard interface
- Clean data visualizations and cards
- Professional UI with clear hierarchy
- Rendered as floating perspective view (3D tilt effect)
- Dimensions: Full-width container, aspect ratio 16:9
- Treatment: Rounded corners (rounded-2xl), shadow-2xl

### Feature Section Images (4-6 images)
**App Screenshot Mockups** showing:
1. **Receipt Scanning Interface** - Mobile app capturing receipt with OCR highlights
2. **Analytics Dashboard** - Desktop view with charts, graphs, expense breakdowns
3. **Approval Workflow** - Multi-step approval interface with user avatars
4. **Mobile Expense View** - Smartphone showing expense list and categories
5. **Integration Panel** - Connected apps/services (QuickBooks, Xero, etc.)
6. **Reporting Interface** - Export and report generation screens

Each image: 
- High-fidelity mockups (not wireframes)
- Rounded-2xl borders
- Shadow-xl for depth
- Contained within max-w-xl to max-w-2xl
- Aspect ratio: 4:3 for dashboard views, 9:16 for mobile screenshots

### Decorative Elements
- Abstract geometric shapes or gradient orbs in background (subtle, low opacity)
- Icon set for features: Modern, outlined style (Heroicons or Lucide)

---

## Interaction Patterns

**Minimal Animations**:
- Fade-in on scroll for sections (subtle, one-time)
- Hover state for cards: slight lift (transform translateY(-4px))
- Button hover: subtle scale (scale-105)
- No parallax, no continuous animations

**Focus States**: 
- Visible focus rings on all interactive elements
- Keyboard navigation fully supported

---

## Accessibility

- Semantic HTML5 structure (header, nav, main, section, footer)
- All images with descriptive alt text
- Form labels properly associated
- Color contrast meeting WCAG AA standards minimum
- Touch targets minimum 44px × 44px

---

## Page Structure (8 Sections)

1. **Navigation** - Sticky header with logo, links, CTA
2. **Hero** - Headline, tagline, dual CTAs, hero dashboard image
3. **Feature Grid** - 3-column overview of key capabilities
4. **Product Showcase 1** - Image left, text right (Receipt Insights)
5. **Product Showcase 2** - Text left, image right (Analytics)
6. **Product Showcase 3** - Image left, text right (Integrations)
7. **Pricing Table** - Three-tier pricing with feature comparison
8. **Email Capture + CTA** - Waitlist signup with trust indicators
9. **Footer** - Multi-column with newsletter, links, social

**Total Page Length**: 6000-8000px vertical scroll (natural content flow, no forced viewport constraints)