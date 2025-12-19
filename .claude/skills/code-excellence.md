# Code Excellence Skill

> **Load this skill before any code generation task to ensure consistent, high-quality output.**

## Purpose

Ensure all generated code follows TDD principles and adheres to project standards defined in CONSTITUTION.md.

---

## TDD Workflow (Red-Green-Refactor)

Follow this guided workflow for all code changes:

### 1. RED - Write Failing Test First

Before writing implementation code:
- Identify the expected behavior
- Write a test that captures that behavior
- Run the test to confirm it fails
- Test file goes next to source: `Component.tsx` → `Component.test.tsx`

```typescript
// Example: Testing a new utility function
describe('calculateRoomArea', () => {
  it('returns correct area for valid dimensions', () => {
    expect(calculateRoomArea(10, 12)).toBe(120);
  });

  it('throws error for invalid dimensions', () => {
    expect(() => calculateRoomArea(-1, 12)).toThrow();
  });
});
```

### 2. GREEN - Write Minimal Code to Pass

- Write only enough code to make the test pass
- Do not over-engineer or add extra features
- Run `npm test` to verify

### 3. REFACTOR - Clean Up While Green

- Improve code structure without changing behavior
- Keep tests passing throughout
- Apply patterns from CONSTITUTION.md

---

## Tech Stack Requirements

### TypeScript (Strict Mode)

```typescript
// NO - Avoid any
function process(data: any) { ... }

// YES - Use proper types
function process(data: EstimateData): ProcessedResult { ... }

// YES - Explicit return types for exports
export function calculateTotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

### React Components

```typescript
// YES - Props interface required
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

// YES - Functional components with hooks
export const Button = ({ label, onClick, disabled = false }: ButtonProps) => {
  return (
    <MuiButton onClick={onClick} disabled={disabled}>
      {label}
    </MuiButton>
  );
};
```

### MUI Styling

```typescript
// NO - Hardcoded values
<Box sx={{ padding: '16px', color: '#0060A9' }}>

// YES - Theme tokens
<Box sx={{ p: 2, color: 'primary.main' }}>

// YES - Responsive with breakpoints
<Box sx={{
  width: '100%',
  md: { width: '50%' }
}}>
```

---

## Quality Checklist

Before completing any code generation task, verify:

### Code Quality
- [ ] No `any` types
- [ ] Explicit return types on exported functions
- [ ] Props interfaces for all components
- [ ] No console.log statements
- [ ] No hardcoded colors/spacing (use theme tokens)

### Testing
- [ ] Test file created/updated (colocated with source)
- [ ] Tests cover happy path and edge cases
- [ ] All tests passing (`npm test`)

### Standards
- [ ] Follows CONSTITUTION.md articles
- [ ] Components under 200 lines
- [ ] Functions under 50 lines
- [ ] Descriptive naming (no abbreviations)

### Accessibility
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation supported
- [ ] Touch targets minimum 44x44px
- [ ] No color-only information

---

## File Organization

```
src/
├── components/
│   ├── MyComponent.tsx        # Component
│   └── MyComponent.test.tsx   # Colocated test
├── utils/
│   ├── validation.ts          # Utility
│   └── validation.test.ts     # Colocated test
└── hooks/
    ├── useCustomHook.ts       # Hook
    └── useCustomHook.test.ts  # Colocated test
```

---

## Test Commands

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode for development
npm run test:coverage # Generate coverage report
```

---

## References

For detailed guidelines, see:
- @CONSTITUTION.md - Full project standards
- Article II: Test-Driven Development
- Article III: Type Safety
- Article VI: Styling & Theming
- Article VII: Accessibility
