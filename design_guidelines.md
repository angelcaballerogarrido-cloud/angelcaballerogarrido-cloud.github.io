# Comprehensive Design Guidelines: Personal CV Web Page

## Design Approach: Professional Resume Portfolio
**Selected Approach:** Design System-inspired (Material Design principles)
**Justification:** CV presentation requires clarity, professional hierarchy, and information accessibility. The existing CV design demonstrates excellent information architecture that should be preserved and enhanced for web.

## Core Design Elements

### A. Typography System
**Primary Font Family:** 'Inter' or 'Roboto' from Google Fonts
- Headings (Name): 700 weight, 2.5rem (40px)
- Section Titles: 600 weight, 1.5rem (24px), uppercase, tracking-wide
- Body Text: 400 weight, 1rem (16px)
- Labels/Metadata: 500 weight, 0.875rem (14px)
- Small Text (Contact details): 400 weight, 0.875rem (14px)

**Secondary Font:** System font stack for optimal readability

### B. Layout System
**Structure:** Asymmetric two-column split layout
- Sidebar: Fixed width at 320px on desktop, full-width stacked on mobile
- Main Content: Flexible width, max-width of 900px
- Mobile Breakpoint: Stack to single column below 768px

**Spacing Primitives (Tailwind units):**
- Micro spacing: 2, 4 (p-2, m-4)
- Standard spacing: 6, 8 (p-6, mb-8)
- Section spacing: 10, 12 (py-10, my-12)
- Large gaps: 16, 20 (gap-16, py-20)

**Grid System:**
- Sidebar content: Single column, vertically stacked
- Main content: Single column with consistent padding (px-8 to px-12)
- Skills display: Grid with 1 column, gap-4

### C. Component Library

**1. Profile Header Component**
- Circular avatar: 160px diameter, centered
- Name display below avatar
- Professional title/tagline beneath name
- Vertical spacing: gap-6 between elements

**2. Contact Information Card**
- Icon-text pairs in vertical list
- Icons: 20px, aligned left with 12px gap to text
- Contact items: gap-4 between each
- Use Heroicons for contact icons (location-marker, phone, envelope)

**3. Section Containers**
- Section title with horizontal divider beneath
- Divider: 2px height, width: 60px, positioned below title
- Content padding: pt-6 after divider
- Sections separated by py-10

**4. Education Entry**
- Institution name: Bold, larger text (1.125rem)
- Degree/Program: Regular weight below institution
- Date range: Smaller text, positioned at top-right or below
- Description: Regular body text with line-height 1.6

**5. Skills Progress Indicators**
- Skill name with percentage/level indicator
- Visual progress bar: height 8px, rounded-full
- Progress indicators: gap-3 between each
- Container background for bar track
- Filled progress portion with rounded corners

**6. Course/Certification Entries**
- Course title: Medium weight, 1rem
- Institution and dates on separate line
- Compact spacing: gap-2 within entry, gap-6 between entries

**7. Sidebar Navigation (Optional Enhancement)**
- Smooth scroll anchor links to sections
- Subtle indicator for active section
- Fixed positioning on desktop scroll

### D. Responsive Behavior

**Desktop (1024px+):**
- Two-column layout maintained
- Sidebar fixed or sticky positioning
- Main content scrollable

**Tablet (768px - 1023px):**
- Reduce sidebar width to 280px
- Adjust main content padding to px-6
- Maintain two-column structure

**Mobile (<768px):**
- Stack to single column
- Sidebar content first (profile, contact)
- Main sections follow below
- Full-width sections with px-4 padding
- Avatar size reduced to 120px

### E. Interaction Design

**Minimal, Professional Interactions:**
- Contact links: Subtle underline on hover
- Email/phone: Click-to-action (mailto:, tel:)
- Smooth scroll behavior for any internal navigation
- NO complex animations or transitions
- Focus states: 2px outline offset for accessibility

### F. Content Hierarchy

**Information Priority:**
1. Profile identity (name, photo, title)
2. Contact information (immediately accessible)
3. Professional summary/objective
4. Education credentials
5. Technical skills
6. Certifications/Courses
7. Additional sections as needed

**Visual Weight Distribution:**
- Sidebar: 30% visual weight (denser, more compact)
- Main content: 70% visual weight (generous spacing, readable)

### G. Professional Elements

**Print Optimization:**
- CSS print styles to maintain layout
- Ensure contact info visible when printed
- Page breaks avoided mid-section

**Download/Share Functionality:**
- Optional: "Download PDF" button at top
- Social profile links if applicable
- Clean, shareable URL structure

### H. Accessibility Standards
- WCAG AA contrast ratios (4.5:1 minimum for text)
- Semantic HTML (header, main, section, article)
- ARIA labels for icon-only elements
- Keyboard navigation support
- Screen reader friendly structure

## Images
**Profile Photo:** 
- Circular professional headshot
- Position: Top of sidebar, centered
- Size: 160px diameter (desktop), 120px (mobile)
- Treatment: Subtle shadow for depth

**No hero image required** - this is a document-style CV presentation where information density takes precedence.