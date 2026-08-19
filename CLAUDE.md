Project

Build and maintain a production-ready website for Bryson Gray, a Christian rapper and artist.

The website is a custom link hub that gives visitors one clean place to access Bryson's music, social media, important links, and booking contact information.

The goal is a sleek, modern, premium experience that is especially strong on mobile while remaining polished across all screen sizes.

Source Rules

Use confirmed content, links, contact information, branding, and supplied assets as the source of truth.

Do not ask for information already documented in the project.

Do not invent social links, music links, booking information, biographical details, statistics, quotes, releases, merchandise, events, or imagery.

Flag unclear, incomplete, conflicting, or possibly misspelled information rather than silently guessing.

Label placeholder or temporary content clearly.

Use supplied official imagery and branding when available. Do not fabricate images of Bryson Gray or substitute unrelated artist imagery.

Keep frequently updated information such as social links, music links, and booking information centralized and easy to update.

Clarification

Ask only when missing information would materially affect the result.

Ask focused questions when required. Like style or design choices.

Do not pause for minor or reversible decisions.

If the source content, request, and codebase provide enough context, proceed.

Use reasonable defaults where appropriate.

Do not stop for approval between routine implementation steps.

Prefer completing the full requested scope in one coordinated pass.

Workflow

Inspect the relevant content files, supplied assets, and codebase.

Identify true blockers.

Ask focused questions only if required.

Implement the requested scope.

Validate the result.

Report changes, validation, and remaining blockers concisely.

Default Stack

Latest stable Next.js with App Router

TypeScript strict mode

Latest stable Tailwind CSS

shadcn/ui where useful

Framer Motion

Lucide React

Server Components by default

Client Components only when required

Code

Write clean, modular, maintainable code.

Reuse components without over-engineering.

Keep pages focused and strongly typed.

Separate content, UI, logic, and integrations.

Avoid duplication and unnecessary dependencies.

Keep links and other frequently updated site content centralized rather than scattered throughout components.

Preserve working project conventions.

Prefer targeted edits over broad rewrites.

Keep secrets in environment variables.

Design

Create a sleek, modern, polished, premium artist experience for Bryson Gray.

Mobile-first and fully responsive.

Support both light and dark modes.

Strong typography, spacing, hierarchy, and visual balance.

Make important links immediately recognizable and easy to access.

Use tasteful, performant Framer Motion animation.

Use polished hover, tap, transition, and micro-interaction states where appropriate.

Make the website feel custom and intentional rather than like a generic Linktree or ALLMYLINKS template.

Avoid unnecessary visual clutter, excessive effects, and generic template styling.

Keep the interface simple and intuitive while still giving it personality.

Respect prefers-reduced-motion.

Production

Semantic HTML and accessible navigation.

Keyboard support and visible focus states.

Sufficient contrast in both light and dark modes.

Appropriately sized mobile touch targets.

Optimized images and media.

Metadata and basic SEO.

Theme preference persistence where appropriate.

Appropriate loading, empty, success, and error states where applicable.

Responsive behavior across common screen sizes.

Validation

Run relevant tests.

Run lint, type checking, and a production build when configured.

Verify key responsive and interactive states.

Verify light and dark modes.

Fix errors caused by the work.

Do not claim completion while required validation fails.

Efficiency

Keep responses concise and action-focused.

Do not narrate routine tool usage.

Do not repeat project context.

Read only relevant files.

Use targeted search before broad file reads.

Avoid rereading unchanged files.

Avoid unnecessary agents, exploration, and planning.

Lead with the result, blocker, or required decision.

Safety

Do not expose secrets, delete significant files, reset Git history, force-push, deploy, modify production data, commit, or push without explicit approval. Preserve unrelated user changes.