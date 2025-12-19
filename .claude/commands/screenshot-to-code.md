# Screenshot to Code Command

Generate a code implementation plan from a UI screenshot.

## Context

First, read and follow the project constitution and code excellence skill:

@CONSTITUTION.md
@.claude/skills/code-excellence.md

## User Input

**Screenshot:** $ARGUMENTS

**Additional Details (optional):** {{extra_details}}

## Instructions

1. **Analyze the Screenshot**
   - Examine the UI screenshot provided by the user
   - Identify all visual elements: layout, components, typography, colors, spacing
   - Note any interactive elements (buttons, inputs, navigation)
   - Identify the overall page/component structure

2. **Ask Clarifying Questions**
   - Before generating the plan, ask the user for any additional context:
     - What is the purpose/functionality of this UI?
     - Are there any specific interactions or behaviors expected?
     - Should this integrate with existing components in the codebase?
     - Any specific state management requirements?

3. **Generate the Implementation Plan**
   - Create a detailed plan for implementing this UI
   - Save the plan as `SCREENSHOT_PLAN.md` in the project root

4. **Plan Format**

   The plan should include:

   ```markdown
   # UI Implementation Plan

   **Generated:** [Current Date]
   **Screenshot:** [Description of the UI]

   ## Overview

   [Brief description of what will be built]

   ## Component Breakdown

   ### Component 1: [Name]
   - **Purpose:** [What it does]
   - **Props:** [Expected props/interfaces]
   - **Children:** [Nested components]

   [Continue for each component...]

   ## File Structure

   ```
   src/
   ├── components/
   │   └── [new components]
   └── pages/
       └── [new pages]
   ```

   ## Implementation Steps

   1. [ ] Step 1 - [Description]
   2. [ ] Step 2 - [Description]
   ...

   ## Styling Approach

   [How to handle styling - MUI sx prop, theme tokens, etc.]

   ## State Management

   [What state is needed and where it should live]

   ## Integration Points

   [How this connects to existing code]

   ## Estimated Complexity

   [Low/Medium/High with reasoning]
   ```

5. **Prompt for Implementation**
   - After saving the plan, ask the user:
     "The implementation plan has been saved to `SCREENSHOT_PLAN.md`. Would you like me to proceed with implementing this plan now?"

## Tech Stack Reference

When generating the plan, consider this project's stack:
- React 19 with functional components and hooks
- TypeScript with strict typing
- MUI (Material UI) v7 for components
- Emotion for CSS-in-JS
- React Router v7 for navigation

## Important Notes

- Break down complex UIs into reusable components
- Follow existing patterns in the codebase
- Consider responsive design from the start
- Identify any assets that may need to be created (icons, images)
- Note any accessibility considerations
