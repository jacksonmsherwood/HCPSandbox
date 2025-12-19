# Code Review Command

Review all code changes in this project and generate a comprehensive review document.

## Instructions

1. First, get all changed files by running `git status` and `git diff` to understand what has been modified
2. Read each changed file completely to understand the current implementation
3. Generate a markdown review file at `REVIEW.md` in the project root

## Tech Stack Context

This project uses:
- **React 19** with functional components and hooks
- **TypeScript** with strict typing
- **Vite** for build tooling
- **MUI (Material UI) v7** for UI components
- **Emotion** for CSS-in-JS styling
- **React Router v7** for navigation
- **PWA** capabilities with vite-plugin-pwa and Workbox

## Review Criteria

Analyze the code against these principles:

### Clean Code Guidelines
- **Meaningful Names**: Variables, functions, and components should have clear, descriptive names
- **Small Functions**: Functions should do one thing and do it well (Single Responsibility)
- **DRY Principle**: Identify repeated code that could be extracted
- **KISS Principle**: Flag overly complex solutions that could be simplified
- **Minimal Comments**: Code should be self-documenting; comments for "why", not "what"

### React/TypeScript Best Practices
- Proper use of React hooks (no rules of hooks violations)
- Correct dependency arrays in useEffect, useMemo, useCallback
- Appropriate component composition (avoid prop drilling)
- Proper TypeScript types (avoid `any`, use proper interfaces)
- Consistent file/folder structure
- Proper error boundaries where needed
- Memoization only where necessary (avoid premature optimization)

### MUI Best Practices
- Use MUI's `sx` prop or styled components consistently
- Leverage MUI's theme system for colors, spacing, typography
- Use MUI components instead of raw HTML where appropriate
- Proper responsive design using MUI's breakpoint system

### Code Quality
- No console.log statements in production code
- Proper error handling
- No hardcoded values (use constants or config)
- Consistent code formatting (Prettier compliance)
- No unused imports or variables

## Output Format

Generate `REVIEW.md` with the following structure:

```markdown
# Code Review Report

**Generated:** [Current Date]
**Files Reviewed:** [Number of files]

## Summary

[Brief overview of the changes and overall code quality]

## Critical Issues

[Issues that must be fixed - bugs, security concerns, breaking changes]

## Recommendations

### High Priority
[Important refactoring suggestions]

### Medium Priority
[Code quality improvements]

### Low Priority
[Nice-to-have improvements, style suggestions]

## File-by-File Analysis

### [filename]
- **Purpose:** [What this file does]
- **Issues Found:** [List of issues]
- **Suggestions:** [Specific improvements]

## Refactoring Opportunities

[Larger refactoring suggestions that span multiple files]

## Positive Observations

[What's done well - good patterns to continue]
```

## Important Notes

- Be specific with line numbers and code snippets when pointing out issues
- Provide concrete refactoring suggestions, not just criticisms
- Prioritize issues by impact on maintainability and readability
- Consider the PWA context when reviewing service worker related code
- Focus on practical improvements, not theoretical perfection
