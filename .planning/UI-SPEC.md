# UI-SPEC — VeloDrift Frontend

## Design System Source
Derived from `ui-ux-pro-max` (`design-system/velodrift/MASTER.md`) with dials:
- **Variance:** 7/10 (Balanced / Modern asymmetric bento & hero)
- **Motion:** 9/10 (GSAP ScrollTrigger, staggered reveals, interactive telemetry & reduced-motion support)
- **Density:** 5/10 (Spacious landing sections; structured standard density for `/app` dashboard)

## Color Tokens
- **Primary:** `#F59E0B` (Energetic Amber) / On-Primary: `#0F172A`
- **Secondary:** `#FBBF24` / On-Secondary: `#0F172A`
- **Accent / CTA:** `#2563EB` (Booking Blue) / On-Accent: `#FFFFFF`
- **Background:** `#FFFBEB` (Warm Alabaster) / Dark Accent Sections: `#0F172A` (Slate 950)
- **Foreground:** `#0F172A` (high-contrast body) & `#78350F` (warm amber-brown accents)
- **Card:** `#FFFFFF` with `#FDE68A` / `#E2E8F0` crisp borders
- **Destructive:** `#DC2626`

## Typography
- **Heading Font:** `Outfit` (600, 700, 800)
- **Body Font:** `Work Sans` (400, 500, 600)

## Component Architecture (`ui-styling` / shadcn-style)
- Reusable accessible primitives in `src/components/ui/`: `Button`, `Card`, `Badge`, `Dialog`, `Input`, `Select`, `Tabs`, `Slider`, `Switch`.
- Strictly SVG icons (`lucide-react`), no emoji icons.
- `prefers-reduced-motion` respected in GSAP & CSS transitions.
- Responsive breakpoints: `375px` (mobile), `768px` (tablet), `1024px` (laptop), `1440px` (desktop).
