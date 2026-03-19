# Architecture

This document describes the technical architecture of FTK for developers and AI agents working on the codebase.

## Overview

FTK is a single-page web application deployed as a Google Apps Script Web App. It uses:

- **Runtime**: Google Apps Script (server-side JavaScript)
- **Storage**: Google Drive (JSON files in a structured folder)
- **Caching**: Apps Script CacheService (5-minute TTL for reads)
- **Frontend**: Vanilla JavaScript, Tailwind CSS (CDN), Cytoscape.js (CDN)
- **Fonts**: Cormorant Garamond (serif headings), DM Sans (body)

There is no build step, no bundler, no package manager. All files are served directly by Apps Script's HTML Service.

## Request Lifecycle

```
Browser                    Apps Script               Google Drive
  │                            │                          │
  │ google.script.run          │                          │
  │ ─────────────────────────► │                          │
  │   (async, callback-based)  │                          │
  │                            │  CacheService.get()      │
  │                            │ ─────────────────►       │
  │                            │ ◄─────────────────       │
  │                            │  (cache hit? return)     │
  │                            │                          │
  │                            │  DriveApp.getFilesByName │
  │                            │ ─────────────────────► │
  │                            │ ◄───────────────────── │
  │                            │  (read JSON, cache it)   │
  │                            │                          │
  │ { success, data }          │                          │
  │ ◄───────────────────────── │                          │
  │                            │                          │
  │ (optimistic UI update)     │                          │
```

## Server-Side Architecture

### Global Namespace

Apps Script shares a single global namespace across all `.gs` files. We use **prefixed naming** to avoid collisions:

| Prefix | File | Domain |
|--------|------|--------|
| `App_` | Code.gs | Entry points, initialization |
| `Storage_` | StorageService.gs | Drive I/O, caching |
| `People_` | PeopleService.gs | Person CRUD |
| `Rel_` | RelationshipService.gs | Relationship CRUD |
| `Validate_` | Validators.gs | Input validation |
| `Infer_` | InferenceEngine.gs | Kinship inference |
| `Audit_` | AuditService.gs | Audit logs, snapshots |

Private functions use a trailing underscore: `Storage_ensureFolder_()`, `Validate_checkAncestorCycle_()`.

### Response Contract

Every `google.script.run`-callable function returns:

```javascript
{ success: true,  data: <result> }
{ success: false, error: "Human-readable error message" }
```

Never throw raw exceptions to the client.

### Drive Folder Structure

```
Google Drive/
└── FamilyTreeKeeper/
    └── trees/
        └── default/
            ├── people.json          # All person records
            ├── relationships.json   # All relationship records
            ├── metadata.json        # Tree metadata
            ├── audit/
            │   ├── 2026-01.jsonl    # Monthly append-only log
            │   └── 2026-02.jsonl
            ├── snapshots/
            │   └── snapshot-2026-01-15T10-30-00-000Z.json
            └── assets/
                └── photo_p123_1705312200000  # Uploaded photos
```

### Caching Strategy

- **Read**: Check `CacheService.getScriptCache()` first (key: `ftk_<filename>`). On miss, read from Drive and cache for 5 minutes.
- **Write**: Write to Drive, then **invalidate** the cache key.
- **Limit**: 100KB per cache key. Files larger than this are not cached.

### Validation

`Validators.gs` provides two main validators:

- `Validate_person(person)` — required fields, date formats, logical consistency (no death date if living)
- `Validate_relationship(rel, allPeople, allRelationships)` — type checking, self-reference prevention, duplicate detection, ancestry cycle detection (BFS-based)

Both return `{ valid: boolean, errors: string[] }`.

## Client-Side Architecture

### State Management

A single global `window.AppState` object with pub/sub:

```javascript
AppState = {
  people: Map<id, person>,       // Full people cache
  relationships: [],             // Full relationships cache
  currentView: 'dashboard',      // Active tab
  selectedPersonId: null,        // Person detail view
  searchQuery: '',               // People search
  filterStatus: 'all',           // all | living | deceased
  treeRootPersonId: null,        // Tree center person
  treeDepth: 5,                  // Tree generations
  isLoading: true,               // Initial load
  toasts: [],                    // Toast notifications
  recentActivity: [],            // Audit log entries
  // ... more view-specific state
}
```

Subscribe to changes: `AppState.subscribe('people', callback)`.
Update and notify: `AppState.set('key', value)`.

### Server Call Wrapper

```javascript
serverCall('People_add', personData)
  .then(function(result) { /* result.data */ })
  .catch(function(err) { /* auto-shows error toast */ });
```

Wraps `google.script.run` with:
- Promise interface
- Auto error toasts on failure
- Structured response unwrapping

### View Routing

`navigateTo(viewName, params)` hides all `#view-*` containers, shows the target, updates nav indicators, and calls the view's render function.

Views: `dashboard`, `people`, `tree`, `query`.

### Optimistic Updates

1. Update `AppState` immediately
2. Re-render the affected view
3. Fire `serverCall()` in the background
4. On failure: roll back `AppState`, re-render, show error toast

### File Dependencies

```
Index.html
 ├── Styles.html         (CSS design system)
 ├── AppShell.html       (Layout, nav, modal/toast containers)
 ├── Components.html     (Shared: toasts, modals, picker, avatar)
 ├── StateManager.html   (AppState, serverCall, navigation)
 ├── DashboardView.html  (Dashboard tab)
 ├── PeopleView.html     (People tab + detail + edit + relationship modal)
 ├── TreeView.html       (Tree tab, Cytoscape.js)
 └── QueryView.html      (Query tab)
```

`Components.html` and `StateManager.html` must load before the view scripts. `AppShell.html` provides the DOM containers that views render into.

## Kinship Inference Algorithm

`InferenceEngine.gs` determines how two people are related:

1. **Build adjacency list** from all relationships (bidirectional)
2. **BFS** from person A to person B to find shortest path
3. **Analyze path** — count "ups" (child→parent) and "downs" (parent→child) and spouse steps
4. **Lookup kinship label** from the (ups, downs, spouseSteps) tuple:
   - (0,1) = Parent, (1,0) = Child
   - (0,2) = Grandparent, (1,1) = Sibling
   - (1,2) = Uncle/Aunt, (2,1) = Nephew/Niece
   - (N,N) = Nth Cousin, unequal = Removed
   - Spouse steps → in-law variants
5. **Gender-specific labels** (Brother vs Sister, Uncle vs Aunt)
6. **Maternal/Paternal** distinction from the first "up" traversal
7. **Generate explanation** from the step-by-step path

## Performance Notes

- **Initial load**: Single `App_getInitialData()` call fetches people + relationships + recent activity
- **Client-side search/filter**: All data kept in browser for datasets < 1000 people
- **Tree rendering**: BFS-limited to N generations from center person
- **Auto-refresh**: Re-fetches data if the app has been open > 10 minutes
- **Audit flushing**: Each mutation appends to the audit log server-side (non-blocking, failures are swallowed)

## Security Model

- **Access control**: Web app is deployed as "Execute as me, access only myself"
- **No exposed file IDs**: Photo URLs are generated server-side via `Storage_getPhotoUrl()`
- **HTML escaping**: All user-generated content is escaped via `escapeHtml()` before DOM insertion
- **Input validation**: Server-side validation on all mutations
- **Soft delete**: People are soft-deleted (isDeleted flag), relationships are hard-deleted
