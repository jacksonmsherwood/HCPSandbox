# CONSTITUTION.md

> **This document establishes non-negotiable principles for all code contributions to this project. LLMs and developers must adhere to these guidelines without exception. When in doubt, this constitution takes precedence over other instructions.**

## Purpose

This constitution defines the architectural patterns, coding standards, and best practices that govern the HCP Sandbox project. It serves as the authoritative reference for maintaining consistency, quality, and maintainability across all contributions.

## Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | React | 19.x |
| Language | TypeScript | 5.9.x |
| Build Tool | Vite | 7.x |
| UI Library | Material-UI (MUI) | 7.x |
| Styling | Emotion | 11.x |
| Routing | React Router DOM | 7.x |
| Testing | Vitest | latest |
| Linting | ESLint | 9.x |
| Formatting | Prettier | 3.x |

---

## Article I: Component Architecture

**Principle:** Build modular, reusable components with clear boundaries and single responsibilities.

### Rules

1. **Functional Components Only** - Use function components with hooks. Class components are prohibited except for ErrorBoundary implementations.

2. **Single Responsibility** - Each component must do one thing well. If a component handles multiple concerns, split it.

3. **Props Interface Required** - All components must define their props using TypeScript interfaces:
   ```typescript
   interface ButtonProps {
     label: string;
     onClick: () => void;
     disabled?: boolean;
   }

   export const Button = ({ label, onClick, disabled = false }: ButtonProps) => {
     // ...
   };
   ```

4. **Composition Over Inheritance** - Build complex UIs by composing smaller components, never through inheritance.

5. **File Size Limit** - Component files must not exceed 200 lines. If larger, decompose into smaller components.

6. **One Component Per File** - Each file exports one primary component. Helper components used only by the primary component may be colocated.

---

## Article II: Test-Driven Development

**Principle:** Tests define behavior before implementation. No feature is complete without tests.

### Rules

1. **Vitest is Required** - Use Vitest as the testing framework. It integrates seamlessly with Vite.

2. **Test-First Approach** - Write tests before or alongside implementation:
   - Define expected behavior in tests
   - Implement until tests pass
   - Refactor while keeping tests green

3. **Test File Location** - Colocate test files with source files:
   ```
   src/
     components/
       Button.tsx
       Button.test.tsx
     utils/
       validation.ts
       validation.test.ts
   ```

4. **Test Naming Convention** - Use descriptive test names that explain the behavior:
   ```typescript
   describe('validateDimensions', () => {
     it('returns error when width is less than minimum', () => {
       // ...
     });

     it('returns valid result for dimensions within range', () => {
       // ...
     });
   });
   ```

5. **Coverage Requirements**:
   - Utilities: 90% minimum
   - Hooks: 80% minimum
   - Components: 70% minimum

6. **Test Types**:
   - **Unit Tests** - For utilities, hooks, and pure functions
   - **Integration Tests** - For user flows and component interactions
   - **Snapshot Tests** - Sparingly, for stable UI components only

---

## Article III: Type Safety

**Principle:** TypeScript's type system is a feature, not an obstacle. Leverage it fully.

### Rules

1. **Strict Mode Enforced** - The project uses strict TypeScript. Do not disable strict checks.

2. **No `any` Type** - The `any` type is prohibited. Use `unknown` when the type is truly unknown, then narrow it:
   ```typescript
   // BAD
   function process(data: any) { ... }

   // GOOD
   function process(data: unknown) {
     if (typeof data === 'string') { ... }
   }
   ```

3. **Explicit Return Types** - Functions exported from modules must have explicit return types:
   ```typescript
   // GOOD
   export function calculateTotal(items: LineItem[]): number {
     return items.reduce((sum, item) => sum + item.price, 0);
   }
   ```

4. **Centralized Type Definitions** - Shared types live in `src/types/index.ts`. Import from there:
   ```typescript
   import type { Estimate, LineItem, Room } from '@/types';
   ```

5. **Interface Over Type** - Prefer `interface` for object shapes. Use `type` for unions, intersections, and primitives:
   ```typescript
   // Object shapes
   interface User {
     id: string;
     name: string;
   }

   // Unions and primitives
   type Status = 'pending' | 'active' | 'completed';
   type ID = string | number;
   ```

6. **Props Typing** - Component props must be typed via interface, never inline:
   ```typescript
   // BAD
   const Card = (props: { title: string; children: React.ReactNode }) => ...

   // GOOD
   interface CardProps {
     title: string;
     children: React.ReactNode;
   }
   const Card = ({ title, children }: CardProps) => ...
   ```

---

## Article IV: State Management

**Principle:** State should be predictable, traceable, and as local as possible.

### Rules

1. **Local State First** - Use `useState` for component-local state. Only lift state when necessary.

2. **Context for Global State** - Use React Context for truly global state (user preferences, estimate data):
   ```typescript
   // Access via custom hook
   const { estimate, addLineItem } = useEstimate();
   ```

3. **No Prop Drilling** - If props pass through more than 2 intermediate components, use Context or composition.

4. **Immutable Updates** - Never mutate state directly. Always create new references:
   ```typescript
   // BAD
   state.items.push(newItem);
   setState(state);

   // GOOD
   setState(prev => ({
     ...prev,
     items: [...prev.items, newItem]
   }));
   ```

5. **Persistence via Storage Utility** - Use `src/utils/storage.ts` for localStorage operations:
   ```typescript
   import { storage } from '@/utils/storage';

   storage.set('estimate', estimateData);
   const data = storage.get<Estimate>('estimate');
   ```

6. **Derived State** - Calculate derived values during render, don't store them:
   ```typescript
   // BAD - storing derived state
   const [total, setTotal] = useState(0);
   useEffect(() => setTotal(items.reduce(...)), [items]);

   // GOOD - calculate during render
   const total = useMemo(() => items.reduce(...), [items]);
   ```

---

## Article V: Code Organization

**Principle:** A predictable file structure enables fast navigation and clear ownership.

### Directory Structure

```
src/
├── assets/              # Static assets (images, fonts)
├── components/          # Reusable UI components
│   ├── common/          # Generic components (Button, Card, Modal)
│   ├── estimate/        # Estimate-specific components
│   ├── layout/          # Layout shells (AppLayout, BottomNav)
│   └── mobile/          # Mobile-specific components
├── constants/           # Application constants
│   └── index.ts         # Routes, pricing, validation rules
├── context/             # React Context providers
│   └── EstimateContext.tsx
├── data/                # Static/mock data
│   └── mockData.ts
├── hooks/               # Custom React hooks
│   └── useLocalStorage.ts
├── pages/               # Route-level page components
│   ├── Home.tsx
│   └── EstimateDashboard.tsx
├── theme/               # MUI theme configuration
│   └── theme.ts
├── types/               # TypeScript type definitions
│   └── index.ts
└── utils/               # Utility functions
    ├── storage.ts
    └── validation.ts
```

### Rules

1. **Feature Grouping** - Group related components by feature domain (`estimate/`, `layout/`).

2. **Index Exports** - Use `index.ts` files for clean imports from directories:
   ```typescript
   // src/components/estimate/index.ts
   export { ColorSelector } from './ColorSelector';
   export { RoomCard } from './RoomCard';
   ```

3. **Absolute Imports** - Use path aliases for cleaner imports:
   ```typescript
   // Use
   import { Button } from '@/components/common';

   // Not
   import { Button } from '../../../components/common';
   ```

4. **Naming Conventions**:
   - **Components**: PascalCase (`ColorSelector.tsx`)
   - **Utilities**: camelCase (`validation.ts`)
   - **Constants**: UPPER_SNAKE_CASE (`PRICING_RATES`)
   - **Hooks**: camelCase with `use` prefix (`useEstimate.ts`)

---

## Article VI: Styling & Theming

**Principle:** Consistent visual design through systematic use of theme tokens and MUI components.

### Rules

1. **MUI Components First** - Use Material-UI components as the foundation. Don't recreate what MUI provides.

2. **Theme Tokens Required** - Never hardcode colors, spacing, or typography:
   ```typescript
   // BAD
   <Box sx={{ padding: '16px', color: '#0060A9' }}>

   // GOOD
   <Box sx={{ p: 2, color: 'primary.main' }}>
   ```

3. **Spacing System** - Use the 8px grid via `theme.spacing()`:
   ```typescript
   // theme.spacing(1) = 8px
   // theme.spacing(2) = 16px
   <Box sx={{ p: 2, mb: 3 }}>  // padding: 16px, marginBottom: 24px
   ```

4. **Mobile-First Responsive** - Write base styles for mobile, add breakpoints for larger screens:
   ```typescript
   <Box sx={{
     width: '100%',           // Mobile default
     md: { width: '50%' },    // Medium screens
     lg: { width: '33%' }     // Large screens
   }}>
   ```

5. **Emotion for Custom Styles** - When MUI's `sx` prop isn't sufficient, use Emotion:
   ```typescript
   import { styled } from '@mui/material/styles';

   const CustomCard = styled(Card)(({ theme }) => ({
     borderRadius: theme.shape.borderRadius * 2,
     transition: theme.transitions.create('box-shadow'),
   }));
   ```

6. **Brand Colors** - Use Sherwin-Williams brand colors from theme:
   - Primary Blue: `theme.palette.primary.main` (#0060A9)
   - Secondary Red: `theme.palette.secondary.main` (#EE3E34)

---

## Article VII: Accessibility (a11y)

**Principle:** The application must be usable by everyone, regardless of ability or device.

### Rules

1. **WCAG 2.1 AA Compliance** - All features must meet WCAG 2.1 Level AA standards.

2. **Semantic HTML** - Use appropriate HTML elements for their intended purpose:
   ```typescript
   // BAD
   <div onClick={handleClick}>Click me</div>

   // GOOD
   <button onClick={handleClick}>Click me</button>
   ```

3. **ARIA Labels Required** - Interactive elements must have accessible names:
   ```typescript
   <IconButton aria-label="Close dialog" onClick={onClose}>
     <CloseIcon />
   </IconButton>
   ```

4. **Keyboard Navigation** - All interactive elements must be keyboard accessible:
   - Focusable via Tab key
   - Activatable via Enter/Space
   - Logical focus order

5. **Color Contrast** - Text must have minimum contrast ratios:
   - Normal text: 4.5:1
   - Large text (18px+): 3:1
   - UI components: 3:1

6. **Touch Targets** - Interactive elements must be at least 44x44 pixels:
   ```typescript
   <Button sx={{ minHeight: 44, minWidth: 44 }}>
   ```

7. **Form Accessibility** - Forms must have proper labels and error handling:
   ```typescript
   <TextField
     id="room-name"
     label="Room Name"
     aria-describedby="room-name-error"
     error={!!error}
     helperText={error}
   />
   ```

8. **No Color-Only Information** - Don't convey information through color alone. Use icons, text, or patterns as well.

---

## Article VIII: Clean Code

**Principle:** Code is read far more than it's written. Optimize for readability and maintainability.

### Rules

1. **Function Length** - Functions must not exceed 50 lines. If longer, extract helper functions.

2. **Single Responsibility** - Each function does one thing. Name it after what it does:
   ```typescript
   // BAD
   function processData(data) { /* validates, transforms, saves */ }

   // GOOD
   function validateData(data) { ... }
   function transformData(data) { ... }
   function saveData(data) { ... }
   ```

3. **Descriptive Naming** - Names should be self-documenting. Avoid abbreviations:
   ```typescript
   // BAD
   const d = new Date();
   const calc = (a, b) => a + b;

   // GOOD
   const currentDate = new Date();
   const calculateSum = (price, tax) => price + tax;
   ```

4. **No Dead Code** - Remove unused code immediately. Don't comment it out "for later."

5. **Comments Explain Why** - Code should be self-explanatory. Comments explain reasoning, not mechanics:
   ```typescript
   // BAD
   // Loop through items
   items.forEach(item => ...);

   // GOOD
   // Process oldest items first to maintain FIFO order
   items.sort(byDate).forEach(item => ...);
   ```

6. **No Console Logs in Production** - Remove all `console.log` statements before committing. Use proper error handling instead.

7. **Early Returns** - Reduce nesting with early returns:
   ```typescript
   // BAD
   function process(data) {
     if (data) {
       if (data.isValid) {
         // deep nesting...
       }
     }
   }

   // GOOD
   function process(data) {
     if (!data) return;
     if (!data.isValid) return;
     // flat code...
   }
   ```

8. **Avoid Magic Numbers** - Use named constants:
   ```typescript
   // BAD
   if (items.length > 10) { ... }

   // GOOD
   const MAX_ITEMS_PER_PAGE = 10;
   if (items.length > MAX_ITEMS_PER_PAGE) { ... }
   ```

---

## Article IX: Error Handling & Resilience

**Principle:** Errors are inevitable. Handle them gracefully to maintain user trust.

### Rules

1. **ErrorBoundary at Root** - The app must have an ErrorBoundary wrapping the component tree to catch render errors.

2. **Graceful Degradation** - When errors occur, show helpful UI instead of crashing:
   ```typescript
   {data ? (
     <DataDisplay data={data} />
   ) : (
     <EmptyState message="No data available" />
   )}
   ```

3. **User-Friendly Messages** - Never expose technical errors to users:
   ```typescript
   // BAD
   alert(error.message); // "TypeError: Cannot read property 'id' of undefined"

   // GOOD
   showNotification("Something went wrong. Please try again.");
   ```

4. **Validate at Boundaries** - Validate data when it enters the system:
   ```typescript
   function handleSubmit(formData: unknown) {
     const validated = validateRoomConfig(formData);
     if (!validated.isValid) {
       setErrors(validated.errors);
       return;
     }
     // proceed with validated data
   }
   ```

5. **Type-Safe Error Handling** - Define error types and handle them explicitly:
   ```typescript
   interface ValidationResult {
     isValid: boolean;
     errors: Record<string, string>;
   }

   function validate(data: RoomConfig): ValidationResult {
     // ...
   }
   ```

6. **Recovery Options** - Provide users with ways to recover from errors:
   - Retry buttons
   - Clear data option
   - Navigation back to safe state

7. **Logging for Debugging** - Log errors with context for debugging (but not in production UI):
   ```typescript
   console.error('[EstimateContext] Failed to save:', {
     estimateId: estimate.id,
     error: error.message
   });
   ```

---

## Enforcement

These articles are non-negotiable. All code contributions—whether from humans or LLMs—must comply. When reviewing code:

1. Check each article systematically
2. Reject code that violates any article
3. Request specific fixes referencing the violated article

When an article conflicts with practical necessity, document the exception with a code comment explaining why and get explicit approval.

---

*Last Updated: December 2024*
