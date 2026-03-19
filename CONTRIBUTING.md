# Contributing to FTK

Thank you for your interest in contributing to Family Tree Keeper! This guide will help you get started.

## Development Setup

FTK runs entirely on Google Apps Script — there is no local build step, no `npm install`, no bundler. The development workflow is:

1. **Fork** this repository
2. Create a **Google Apps Script project** at [script.google.com](https://script.google.com)
3. Copy the files into the Apps Script editor (see [README.md](README.md#2-add-the-files) for the file mapping)
4. **Deploy** as a web app for testing
5. Make changes, test, then submit a PR against this repo

### File naming

| In this repo | In Apps Script editor |
|---|---|
| `Code.gs` | Script file named `Code` |
| `Index.html` | HTML file named `Index` |

Apps Script does not use file extensions in the editor — it infers the type.

## Code Conventions

### Server-side (.gs files)

- **Prefixed function names** to avoid global namespace collisions: `People_add()`, `Rel_getAll()`, `Storage_readJSON()`, `Audit_log()`
- **Structured responses**: Every function callable from the client returns `{ success: boolean, data?: any, error?: string }`
- **Never throw raw exceptions** to the client — always catch and wrap
- Private/internal functions use a trailing underscore: `Storage_ensureFolder_()`
- Use `var` (not `let`/`const`) for compatibility with the Apps Script V8 runtime and older runtimes

### Client-side (.html files)

- Each `.html` file wraps its JavaScript in a single `<script>` tag
- **No frameworks** — vanilla JS with manual DOM updates
- Global state lives in `window.AppState` with a simple pub/sub pattern
- Server calls go through `serverCall(functionName, ...args)` which returns a Promise
- Use IIFE wrappers `(function() { ... })()` for module-scoped variables
- CSS follows the Roots design system defined in `Styles.html` — use the existing CSS classes and variables

### Design System (Styles.html)

The UI uses a warm "Roots" heritage theme:

| Token | Value | Usage |
|---|---|---|
| `--bark` | `#2C1A0E` | Sidebar, headings, dark surfaces |
| `--gold` | `#C8973A` | Primary buttons, accents, active states |
| `--moss` | `#3D5A3E` | Success states, living badges |
| `--rust` | `#A0442A` | Danger, female accents, delete actions |
| `--cream` | `#FAF6F0` | Page background |
| `--parchment` | `#F0E8D8` | Card backgrounds, muted surfaces |

Key CSS classes: `.card`, `.btn-gold`, `.btn-outline`, `.person-card-roots`, `.avatar-roots`, `.section-title`, `.field-input-roots`, `.slideover`, `.modal-panel-roots`

## What to Contribute

### Good first issues

- Add keyboard navigation for the person list (arrow keys)
- Add a "Clear all filters" button on the People view
- Improve mobile responsiveness for the Tree view controls
- Add person count to the sidebar "People" nav item dynamically

### Feature ideas

- **GEDCOM import/export** — standard genealogy file format
- **Multiple trees** — support more than one family tree per account
- **Photo gallery** — browse all uploaded photos
- **Print view** — CSS print styles for the tree visualization
- **Localization** — i18n support for non-English users
- **Offline support** — Service Worker for basic offline access
- **Search within tree** — highlight matching nodes in the Cytoscape view

### Architecture improvements

- Add unit tests (Apps Script supports basic test functions)
- Extract the kinship label logic into a configuration table
- Add optimistic concurrency control (version checking) to all writes
- Implement batched audit log flushing (collect client-side, flush periodically)

## Pull Request Guidelines

1. **Keep PRs focused** — one feature or fix per PR
2. **Test your changes** by deploying to your own Apps Script project
3. **Describe what you tested** in the PR description
4. **Don't include personal data** in seed scripts, test data, or examples
5. **Follow existing code style** — match the patterns in surrounding code
6. **Update documentation** if you add new features or change behavior

## Reporting Issues

Use [GitHub Issues](../../issues) to report bugs or request features. Please include:

- What you expected to happen
- What actually happened
- Browser and device information
- Console errors (if any)
- Steps to reproduce

## Code of Conduct

Be kind, be respectful, be constructive. We're all here to make family history more accessible.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
