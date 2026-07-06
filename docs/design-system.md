# MOET Admin Design System

Design system này tổng hợp từ UI hiện có của 3 portal trong workspace:

- `app-school-portal`: panel nhà trường/BGH, Vite, Tailwind v4, Radix/shadcn-style UI.
- `app-teacher-portal`: cổng giáo viên, Next.js, Tailwind v3.
- `app-student-portal`: cổng học sinh, Next.js, Tailwind v3.

Mục tiêu: giữ UI/UX nhất quán trên toàn hệ thống giáo dục, ưu tiên giao diện nghiệp vụ dày thông tin, dễ quét, thao tác nhanh, ít trang trí không cần thiết.

## 1. Design Principles

1. **Operational first**  
   Màn hình là công cụ làm việc hằng ngày. Ưu tiên bảng, bộ lọc, trạng thái, hành động rõ ràng hơn layout marketing.

2. **One system, role-specific content**  
   BGH, giáo viên, học sinh có nội dung khác nhau nhưng dùng chung brand, nền, spacing, trạng thái, button và pattern điều hướng.

3. **Dense but calm**  
   Giao diện có thể hiển thị nhiều dữ liệu, nhưng mỗi vùng phải có phân cấp: header, filter/action row, content, pagination.

4. **Semantic before decorative**  
   Màu sắc phải gắn với ý nghĩa: primary/action, success, warning, danger, info, neutral. Không tạo màu mới nếu token hiện có đủ dùng.

5. **Reusable interaction contracts**  
   Table, badge, filter, pagination, modal/drawer, action menu phải hành xử giống nhau giữa các module.

## 2. Brand Tokens

### Core Brand

| Token | Value | Usage |
| --- | --- | --- |
| `brand.primary` | `#006bbc` | CTA chính, active nav, selected state, chart primary |
| `brand.primaryHover` | `#005a9e` | Hover cho primary button |
| `brand.primaryForeground` | `#ffffff` | Text/icon trên nền primary |
| `brand.secondary` | `#E6F2FB` | Active/hover nền nhẹ |
| `brand.muted` | `#CCE2F5` | Muted blue surface |
| `brand.border` | `#B2CFE8` | Border trong school portal |
| `brand.accent` | `#F59E0B` | Accent/warning action phụ |

Nguồn hiện có:

- `react/apps/app-school-portal/src/vschool/styles/theme.css`
- `react/apps/app-school-portal/src/vschool/vschool-theme.css`
- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Important Alignment Note

`app-teacher-portal` và các component panel học sinh đã thống nhất về `#006bbc`. `app-student-portal/src/styles/globals.css` vẫn khai báo `--primary: 221 83% 53%`; nên đổi về `206 100% 37%` khi muốn thống nhất token toàn app, không chỉ riêng `hs-panel`.

## 3. Color System

### Light Theme

| Token | School value | Teacher value | Recommended system value |
| --- | --- | --- | --- |
| `background` | `#F0F7FF` | `0 0% 100%` | App shell dùng layered bg `#F8FAFC`; cards dùng white |
| `foreground` | `#1a1a1a` | `240 10% 3.9%` | `#18181b` / `hsl(240 10% 3.9%)` |
| `card` | `#ffffff` | `0 0% 100%` | `#ffffff` |
| `border` | `#B2CFE8` | `240 5.9% 90%` | Module nghiệp vụ dùng `hsl(var(--border))`; school shell có thể dùng blue border |
| `mutedForeground` | `#666666` | `240 3.8% 46.1%` | `#71717a` |
| `ring` | `#006bbc` | `206 100% 37%` | `#006bbc` |

### Semantic Colors

| Semantic | Solid | Soft surface | Text | Usage |
| --- | --- | --- | --- | --- |
| `success` | `#16a34a` / `142 71% 35%` | `#f0fdf4` / `138 76% 97%` | green-700 | Approved, completed, valid |
| `warning` | `#d97706` / `32 95% 38%` | `#fffbeb` / `48 100% 96%` | amber-700 | Pending, scheduled, needs attention |
| `danger` | `#dc2626` | `#fee2e2` or `destructive/10` | red-600/700 | Rejected, delete, critical |
| `info` | `#006bbc` | `#eff6ff` / `214 100% 97%` | primary/info | Processing, school-side waiting |
| `neutral` | slate-100 | secondary | muted foreground | Draft, inactive, no status |

Nguồn hiện có:

- `react/apps/app-teacher-portal/src/styles/globals.css`
- `react/apps/app-teacher-portal/src/components/ui/Badge.tsx`
- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Chart Colors

Use in this order unless a feature has explicit semantic mapping:

1. `#006bbc`
2. `#10b981`
3. `#3B82F6`
4. `#F59E0B`
5. `#8b5cf6`

## 4. Typography

Font stack:

```css
var(--font-inter), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif
```

### Scale

| Role | Size | Weight | Usage |
| --- | --- | --- | --- |
| Page title | `19px` to `24px` | 700 / 600 | Screen header, dashboard title |
| Section title | `18px` to `20px` | 600 | Card/module heading |
| Subsection title | `14.5px` to `16px` | 600/700 | Modal title, compact panel heading |
| Body | `13px` to `16px` | 400 | Forms, descriptions, table content |
| Table cell | `12.5px` to `13px` | 400/500 | Dense data tables |
| Table header | `11px` | 600, uppercase | Column labels |
| Badge | `10px` to `11px` | 600/700 | Status, ribbon |
| Button | `13px` default, `12.5px` small | 500 | Actions |

Rules:

- Use `Inter` everywhere.
- Avoid viewport-based font scaling.
- Do not use negative letter spacing.
- Use uppercase only for short labels, table headers, ribbons, and eyebrows.

## 5. Spacing, Radius, Elevation

### Radius

| Token | Value | Usage |
| --- | --- | --- |
| `radius.sm` | `4px` | Checkbox, tiny indicators |
| `radius.md` | `6px` | Compact shadcn controls |
| `radius.lg` | `8px` | Default buttons, inputs, filters, nav links |
| `radius.xl` | `12px` | Table container, modal, card default in school UI |
| `radius.2xl` | `16px` | Empty state, dashboard/stat cards, panel cards |
| `radius.full` | `9999px` | Badges, avatars, progress pills |

Base CSS token is `--radius: 0.5rem`.

### Spacing

| Pattern | Recommended |
| --- | --- |
| Page shell padding | `24px` desktop, `16px` mobile |
| Header bottom gap | `20px` |
| Card padding | `24px` normal, `16px` compact |
| Table cell padding | `16px x 12px` |
| Filter/action control height | `36px` |
| Default button height | `36px` |
| Small button height | `30px` to `32px` |
| Icon button | `28px` or `36px` depending context |

### Elevation

Use restrained shadows:

- `shadow-sm`: cards that need lift over white page.
- `shadow-lg`: dropdowns/popovers.
- `shadow-xl` / `shadow-2xl`: modal/drawer only.

Avoid stacked cards inside cards.

## 6. Layout System

### App Shell

Default structure:

1. Sidebar on desktop.
2. Mobile drawer nav on small screens.
3. Topbar for role/school/week/user context.
4. Main content scroll area.

Source:

- `react/apps/app-teacher-portal/src/components/layout/AppShell.tsx`
- `react/apps/app-teacher-portal/src/components/layout/Sidebar.tsx`

### Page Template

Use this order:

1. `ScreenHeader`: title, optional description, primary action.
2. Filters/search/action row.
3. Main content: table, split view, dashboard grid, or form.
4. Pagination or footer actions.

Source:

- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Layered Background

Teacher/student panels use the same calm system background:

- Base: `#F8FAFC`
- Blue glow: `#2563EB` at opacity `0.06`
- Purple glow: `#8B5CF6` at opacity `0.05`
- Noise overlay opacity `0.025`

Use only at app shell/page shell level. Do not repeat this background inside every card.

## 7. Component System

### Button

Variants:

| Variant | Style | Usage |
| --- | --- | --- |
| Primary | `bg-[#006bbc]`, white text, hover `#005a9e` | Main submit/create/save action |
| Secondary | white, slate border, slate text, hover slate-50 | Cancel, reset, secondary action |
| Danger | red-600, white text, hover red-700 | Delete/reject/destructive confirm |
| Ghost | transparent, hover secondary/accent | Toolbar/nav lightweight actions |
| Icon outline | fixed square, border, centered icon | Table/card action |
| Link | primary text underline on hover | Inline navigation |

Sizing:

- Default: `h-9`, `px-4`, `py-2`, `text-[13px]`.
- Small: `px-3`, `py-1.5`, `text-[12.5px]`.
- Icon: `h-7 w-7` in dense cards/tables or `size-9` in shadcn UI.

Rules:

- Buttons with icons use `lucide-react`.
- Put icon before label unless the icon indicates forward movement.
- Disabled state: `opacity-40` or `opacity-50`, no hover color change.

Sources:

- `react/apps/app-school-portal/src/vschool/app/components/ui/button.tsx`
- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Card

Default:

- `bg-card`
- `border`
- `rounded-xl` or `rounded-2xl`
- Padding `16px` to `24px`
- Optional `shadow-sm`

Use cards for:

- Individual dashboard/stat widgets.
- Table/list containers.
- Empty states.
- Modal/drawer surfaces.

Do not nest UI cards inside other cards unless it represents an individual repeated item.

Source:

- `react/apps/app-school-portal/src/vschool/app/components/ui/card.tsx`

### Table

Default table container:

- `rounded-xl`
- `border border-border`
- `overflow-x-auto`
- `bg-card`

Header:

- Background `bg-secondary/60`
- Border bottom
- Text `11px`, semibold, uppercase, muted.

Cells:

- `px-4 py-3`
- `text-[12.5px]`
- `align-top`

Rules:

- Use horizontal scroll on small screens.
- Keep row actions in the final column.
- Use status badges instead of raw status text.
- Pagination sits under the table and shares the same container where possible.

Source:

- `react/apps/app-teacher-portal/src/components/ui/Table.tsx`

### Badge and Status

Default status badge:

- `inline-flex`
- `rounded-full`
- `px-2.5 py-1`
- `text-[11px]`
- `font-semibold`
- `whitespace-nowrap`

Standard tones:

| Tone | Class contract |
| --- | --- |
| Success | `bg-success-soft text-success` |
| Warning | `bg-warning-soft text-warning` |
| Danger | `bg-destructive/10 text-destructive` |
| Neutral | `bg-secondary text-muted-foreground` |
| Info | `bg-info-soft text-info` |

Domain mapping examples:

| Status | Tone |
| --- | --- |
| `Đã duyệt`, `Đã gửi`, `Hoàn tất` | Success |
| `Chờ GVCN xử lý`, `Nháp`, `Đã lên lịch` | Warning or Neutral depending workflow |
| `Chờ Nhà trường xử lý` | Info |
| `Đã từ chối`, failed validation | Danger |

Source:

- `react/apps/app-teacher-portal/src/components/ui/Badge.tsx`
- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Ribbon

Use for status pinned to the top-left of a card/detail surface:

- `absolute top-0 left-0`
- `rounded-tl-2xl rounded-br-2xl`
- `px-3 py-1.5`
- `text-[10px]`
- `font-bold uppercase`
- white text

Use sparingly; prefer badges in tables.

### Filter Select

Trigger:

- Height `36px`
- Min width `168px`
- Icon + label + chevron
- Active state: primary border and primary tinted background.

Panel:

- `rounded-lg`
- border
- card background
- `shadow-lg`
- option rows `px-3 py-2`, `text-[13px]`
- selected option uses primary checkbox/check indicator.

Rules:

- Include reset action when filter can be cleared.
- Close panel after single-select.
- Use `value: "all"` as no-filter state.

Source:

- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-student-portal/src/components/hs-panel/ui.tsx`

### Pagination

Teacher/student panel convention:

- `PAGE_SIZE = 10`
- Text: `Hiển thị X-Y / Z`
- Current page: primary background, white text.
- Prev/next icon buttons.

School portal has richer pagination:

- Items per page: `[10, 25, 50, 100]`
- First/previous/next/last controls.
- Ellipsis page range for large result sets.

Recommendation:

- Use fixed `10` for compact role panels.
- Use configurable page size for admin/master-data tables.

Sources:

- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`
- `react/apps/app-school-portal/src/vschool/app/components/common/Pagination.tsx`

### Modal

Use for focused confirmation or short form.

Default:

- Overlay `bg-black/40`
- Centered
- Surface `bg-card`, `rounded-xl`, `shadow-2xl`
- Header `px-5 py-4`, border bottom
- Body `px-5 py-4`
- Footer `px-5 py-4`, border top, actions right aligned
- z-index `60`

Source:

- `react/apps/app-teacher-portal/src/components/ui/Modal.tsx`

### Drawer

Use for larger side workflows: create/edit forms, detail review, long contextual actions.

Default:

- Slide from right.
- Width `max-w-md`.
- Full height.
- Overlay `bg-black/30 backdrop-blur-[1px]`.
- Header/body/footer structure matching modal.
- z-index `50`.

### Action Menu

Use a `MoreVertical` icon for card/table contextual actions.

Rules:

- Hide the menu trigger when there are no actions.
- Use portal for menus inside cards with overflow constraints.
- Destructive items use red text.
- Menu width minimum `160px`.

Source:

- `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx`

### Empty State

Default:

- `rounded-2xl`
- `border border-border`
- `bg-card`
- `py-12`
- Center aligned
- Icon `h-12 w-12`, muted at 40%
- Message `13.5px`, medium
- Hint `13px`, muted

Use an optional CTA only when the user can directly fix the empty state.

## 8. Forms

### Input and Select

Default:

- Height `36px`
- Border `border-input` / `border-border`
- Background `input-background` or white
- Radius `6px` to `8px`
- Focus ring: primary at 20-50% alpha
- Text `14px` or `13px` in dense panels

Rules:

- Labels should be visible and concise.
- Required indicators should be semantic, not just color.
- Error state uses destructive border/ring and short error text.
- Do not use placeholder as the only label.

### Checkbox, Radio, Switch

Use primary for checked state:

- Checkbox: `data-[state=checked]:bg-[#006bbc]`
- Radio: primary dot and text
- Switch: checked background `#006bbc`

Sources:

- `react/apps/app-school-portal/src/vschool/app/components/ui/checkbox.tsx`
- `react/apps/app-school-portal/src/vschool/app/components/ui/radio-group.tsx`
- `react/apps/app-school-portal/src/vschool/app/components/ui/switch.tsx`

## 9. Navigation

### Sidebar

Desktop:

- Width `240px`.
- Border right.
- Card/white background.
- Header height `64px`.
- Nav item: icon + label, `px-3 py-2.5`, `rounded-lg`, `text-[13px]`.
- Active: `bg-primary/10 text-primary`.
- Inactive: muted text, hover secondary background.

Mobile:

- Drawer width `288px`, max `80vw`.
- Overlay black 40%.
- Close icon in header.

Source:

- `react/apps/app-teacher-portal/src/components/layout/Sidebar.tsx`

## 10. Motion

Use motion only to clarify state:

- Modal: fade + zoom, `150ms`.
- Drawer: slide in from side.
- Dropdown/popover: fade/zoom/slide from origin.
- Refresh icon: spin for about `500ms`.

Avoid animation on large data tables unless it communicates loading or reorder state.

## 11. Accessibility

Minimum requirements:

- Modal/drawer uses `role="dialog"` and `aria-modal="true"`.
- Icon-only buttons need `aria-label` or `title`.
- Dropdown/select trigger needs accessible label.
- Disabled controls must be visually disabled and actually disabled.
- Focus states must be visible through ring/border.
- Status should not rely only on color; badge text must name the state.
- Tables need readable headers and horizontal scroll on small screens.

## 12. Implementation Map

Use these files as current sources of truth:

| Area | Source |
| --- | --- |
| School theme tokens | `react/apps/app-school-portal/src/vschool/styles/theme.css` |
| School scoped theme | `react/apps/app-school-portal/src/vschool/vschool-theme.css` |
| School shadcn-style primitives | `react/apps/app-school-portal/src/vschool/app/components/ui/*` |
| Teacher global tokens | `react/apps/app-teacher-portal/src/styles/globals.css` |
| Teacher common primitives | `react/apps/app-teacher-portal/src/components/ui/*` |
| Teacher panel utilities | `react/apps/app-teacher-portal/src/components/gv-panel/ui.tsx` |
| Student global tokens | `react/apps/app-student-portal/src/styles/globals.css` |
| Student panel utilities | `react/apps/app-student-portal/src/components/hs-panel/ui.tsx` |
| Teacher shell | `react/apps/app-teacher-portal/src/components/layout/*` |
| School pagination | `react/apps/app-school-portal/src/vschool/app/components/common/Pagination.tsx` |

## 13. Recommended Cleanup Backlog

1. Align `app-student-portal/src/styles/globals.css` primary token from `221 83% 53%` to `206 100% 37%`.
2. Extract shared button/filter/pagination/badge contracts into a shared package once `react/packages/shared` is initialized.
3. Replace older `#0066B3` usages in school portal with `#006bbc` unless they belong to legacy accounting modules with explicit brand requirements.
4. Normalize status names into a shared semantic mapper instead of duplicating domain-specific class maps.
5. Create a visual token playground page for QA: colors, typography, buttons, badges, form controls, tables, modals, empty states.
