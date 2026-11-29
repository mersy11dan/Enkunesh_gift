#!/usr/bin/env sh
# ENKUNESH Front-end Style Skills
# This file defines practical rules for consistent typography, design, and animation.
#
# TYPOGRAPHY RULES
# 1) Use exactly two font families:
#    - Display/headings: "Cormorant Garamond", serif
#    - Body/UI: "Inter", system-ui, sans-serif
# 2) Mobile-first readable sizes:
#    - Body: min 16px
#    - Small helper text: min 13px
#    - Section headings: clamp(32px, 8vw, 48px)
#    - Hero brand title: clamp(48px, 14vw, 92px)
# 3) Comfortable line-height:
#    - Body copy: 1.6
#    - Headings: 1.1–1.2
# 4) Keep paragraph measure near 30–60 characters for readability.
#
# DESIGN RULES
# 1) One main brand color + soft neutrals only. No gradients.
# 1.1) Accent palette may be used delicately (small UI details only):
#      #f49cbb, #fbb02d, #3d2645, #89c2d9, #bacdb0, #c9184a, #03045e
# 2) Maintain clear visual hierarchy:
#    - Hero title > Section title > Card title > Body text > Helper text
# 3) Spacing rhythm:
#    - 8px grid baseline
#    - Section vertical padding grows by viewport size
# 4) Maintain visible keyboard focus ring and AA-level contrast.
# 5) Keep UI handcrafted and calm:
#    - Rounded corners
#    - Soft shadows
#    - Generous whitespace
#
# ANIMATION RULES
# 1) Animate only transform and opacity.
# 2) Keep background floating elements lightweight:
#    - Count: 8–12 moving items
#    - Duration per item: 18s–32s
# 3) Use linear drift for natural motion and low CPU overhead.
# 4) Pause animations when document is hidden.
# 5) Respect reduced motion:
#    - No continuous movement
#    - Show static decorative elements instead
#
# FUTURE:
# - Add dark-mode tokens when needed.
# - Add seasonal palettes while preserving brand tone.
