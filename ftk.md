Build a personal-use "Family Tree Keeper" web application using Google Apps Script as the application/runtime layer and Google Drive as the durable storage layer.

Goal:
Create a visually clean, simple, modern web app for personal family tree management. The app should let a user create, edit, browse, and visualize people and family relationships, and answer relationship questions such as "How is A related to B?" The app itself may be lightweight, but the data must persist durably in Google Drive so the solution can be used whenever needed without paid hosting.

Architecture constraints:
- Use Google Apps Script as the backend and deployment platform
- Deploy as a Google Apps Script Web App
- Use Google Drive for durable storage
- Prefer storing app data inside either:
  - an app-specific Drive folder, or
  - appDataFolder if appropriate
- Do not use paid cloud infrastructure
- Keep the design suitable for single-user personal use
- Optimize for simplicity, maintainability, and reliability over enterprise-scale complexity

Platform constraints (Google Apps Script HTML Service):
- HTML Service runs inside a sandboxed IFRAME; no top-level page control
- google.script.run is async-only: every server call requires
  withSuccessHandler / withFailureHandler callbacks
- No streaming responses from server to client
- Maximum 6-minute execution time per server-side function invocation
- All external resources (CSS, JS libraries) must be loaded over HTTPS
- Links must use target="_top" or target="_blank" to escape the iframe
- No ES modules in .gs files; all server-side files share a single
  global namespace; use prefixed naming conventions (e.g., People_getAll,
  Rel_add) to avoid collisions
- Drive API quotas: ~2400 requests/60s per user, ~3 writes/sec sustained
- CacheService available (up to 100KB per key, 6hr TTL) for read caching
- PropertiesService available for small config values (9KB per property)
- google.script.run has a limit of ~30 concurrent outstanding calls;
  batch server calls where possible

Functional requirements:

1. Person Management
- Add, edit, view, and delete people
- Each person should support:
  - id
  - full name
  - preferred name / nickname
  - gender
  - date of birth
  - date of death
  - living/deceased flag
  - place of birth
  - notes / biography
  - optional photo
  - tags / custom metadata

2. Relationship Management
- Add and manage structured relationships between people
- Relationship types must include:
  - biological parent-child
  - spouse / partner
  - adoptive parent-child
  - guardian
  - step relationship metadata if needed
  - divorced / separated
- Relationships should be stored as first-class records, not embedded only in free text
- Support multiple marriages / partnerships and blended families
- Allow unknown or partial family information

3. Family Tree Display
- Build a clean, visually appealing UI with HTML, CSS, and JavaScript served by Apps Script
- Show an interactive family tree or relationship graph view
- Allow selecting a person to view details
- Show parent, child, partner, and sibling navigation
- Keep UI simple, elegant, mobile-friendly, and readable

4. Relationship Querying
- Let the user select any two people and ask:
  - How is X related to Y?
  - Who are X's parents / children / grandparents?
  - Are X and Y siblings or cousins?
- Implement graph/path traversal logic in Apps Script
- Return:
  - a short kinship answer
  - a plain-English explanation path
- Example:
  - "Alice is Bob's aunt because Alice is the sister of Bob's mother Carol."

5. Search and Browse
- Search people by name, nickname, year, or notes
- Filter by living/deceased
- Browse direct relatives from a selected person

Data storage requirements:
- Google Drive is the durable source of truth
- Store data in structured JSON files, not as unstructured text documents
- Use a folder structure like:

  FamilyTreeKeeper/
    trees/
      default/
        people.json
        relationships.json
        metadata.json
        audit/
          2026-03.jsonl
        snapshots/
          snapshot-YYYY-MM-DDTHH-mm-ssZ.json
        assets/
          photos...

- Avoid one giant monolithic file if possible
- Keep people and relationships in separate files
- Include metadata/version fields in major files
- Add an append-only audit log for every mutation
- Create periodic snapshots for recovery
- Never rely on local runtime storage for durability

Reliability requirements:
- The app may be ephemeral, but data must remain safe in Drive
- Implement versioned read/write strategy
- Use optimistic concurrency control where practical
- Prevent accidental overwrites by checking version metadata before saving
- Keep old snapshots and support restore from snapshot + audit log
- Validate writes before persisting
- Handle partial failure safely
- Include defensive checks against data corruption

Validation rules:
- Prevent a person from being their own parent or spouse
- Prevent obvious direct ancestry cycles where practical
- Validate required fields
- Support partial dates
- Preserve data integrity when deleting people with relationships
- Use soft-delete if safer than hard-delete

---

UI Architecture & Design System:

Design system foundations:

  CSS framework: Tailwind CSS via CDN (cdn.tailwindcss.com)
  - No build step required, works over HTTPS, utility-first
  - Keeps HTML Service templates self-contained
  - CDN script is ~100KB, acceptable for a personal app

  Color palette (Tailwind classes):
  - Primary: indigo-600 / indigo-700 (buttons, active nav, links)
  - Surface: white cards on gray-50 background
  - Text: gray-900 primary, gray-500 secondary
  - Success: emerald-500, Error: red-500, Warning: amber-500
  - Borders: gray-200
  - Male accent: indigo-500, Female accent: pink-500, Other: gray-400

  Typography:
  - System font stack via Tailwind defaults (no external font load)
  - Page headings: text-2xl font-bold
  - Card headings: text-lg font-semibold
  - Body text: text-sm (14px base)
  - Monospace for IDs and dates: font-mono text-xs

  Spacing:
  - 4px grid throughout
  - Cards: p-4, sections: space-y-4, main shell: p-4 md:p-6
  - Border radius: rounded-lg on cards/modals, rounded-md on inputs/buttons

  Icons:
  - Use inline SVG icons (no icon font dependency)
  - Keep a small set: search, plus, edit, trash, arrow-left, chevron,
    user, users, settings, refresh, x-close

Application shell layout:

  Pattern: Single-page app with fixed top navbar and horizontal tab bar.
  No sidebar (sidebars fight the narrow iframe width on mobile).

  +----------------------------------------------------------+
  | FTK  Family Tree Keeper              [Backup] [Settings]  |  <- h-14, bg-white, border-b, shadow-sm
  +----------------------------------------------------------+
  | [Dashboard]  [People]  [Tree]  [Query]                    |  <- sticky tab bar, bg-gray-50, border-b
  +----------------------------------------------------------+
  |                                                            |
  |   (Active view content area, scrollable, bg-gray-50)       |
  |                                                            |
  +----------------------------------------------------------+

  Navigation tabs (4 total):
  1. Dashboard  - summary stats, recent edits, quick actions
  2. People     - searchable list, CRUD operations
  3. Tree       - interactive Cytoscape.js visualization
  4. Query      - relationship queries ("How is A related to B?")

  Mobile layout (< 640px):
  - Top navbar stays, tab bar moves to bottom as fixed bottom nav
  - 4 equal-width items with icon + label (standard mobile pattern)
  - No hamburger menu

View designs:

  DASHBOARD VIEW:
  - Top row: 3 stat cards side by side (md:grid-cols-3, grid-cols-1 on mobile)
    - "Total People" with count
    - "Total Relationships" with count
    - "Last Updated" with relative timestamp
  - Each stat card: bg-white rounded-lg shadow-sm p-4
  - Below stats: "Quick Add Person" button (bg-indigo-600 text-white, full width on mobile)
  - Below button: "Recent Activity" section
    - Heading: "Recent Activity"
    - Last 10 audit log entries in a divide-y list
    - Each entry: timestamp (gray-500, font-mono text-xs), action summary, person name
  - Empty state (first use):
    - Single centered card, max-w-md mx-auto, p-8
    - Heading: "Welcome to Family Tree Keeper"
    - Subtext: "Add your first family member to get started."
    - Large "Add First Person" button (bg-indigo-600)

  PEOPLE LIST VIEW:
  - Top bar: search input (w-full, placeholder "Search by name, year, or notes...")
    with magnifying glass icon, and "Add Person" button to the right
  - Filter chips below search: [All] [Living] [Deceased]
    - Toggle style, one active at a time
    - Active chip: bg-indigo-600 text-white, inactive: bg-white text-gray-700 border
  - Person cards in grid grid-cols-1 md:grid-cols-2 gap-3
    - Each card: bg-white rounded-lg shadow-sm p-4, hover:shadow-md transition
    - Left: photo thumbnail (40x40 rounded-full) or initials avatar
      (bg-indigo-100 text-indigo-700 font-semibold)
    - Right of photo: full name (font-semibold), preferred name in parentheses if different
    - Below name: birth year - death year, or "b. 1965 - Living"
    - Below dates: tag pills (bg-gray-100 text-gray-600 text-xs rounded-full px-2)
    - Click anywhere on card opens person detail
  - Pagination: "Load more" button at bottom (50 per page)
  - Client-side search/filter for datasets under 500 people
  - Empty state: "No people added yet. Start building your family tree."

  PERSON DETAIL VIEW (read mode):
  - Accessed by clicking a person card; replaces the list with back-arrow navigation
  - Header section:
    - Back arrow (top-left, clickable)
    - Photo or initials avatar (80x80 rounded-full)
    - Full name (text-2xl font-bold)
    - Birth date - death date or "Living" badge (bg-emerald-100 text-emerald-700 text-xs rounded-full px-2)
  - Info section: bg-white rounded-lg shadow-sm p-4
    - Grid of label-value pairs (grid grid-cols-2 gap-y-2)
    - Labels: text-xs text-gray-500 uppercase tracking-wide
    - Values: text-sm text-gray-900
    - Fields: Gender, Place of Birth, Notes
  - Relationships section: bg-white rounded-lg shadow-sm p-4 mt-4
    - Sub-sections with headings: Parents, Partners/Spouses, Children, Siblings (derived)
    - Each related person shown as a clickable chip:
      bg-gray-100 rounded-full px-3 py-1 text-sm hover:bg-indigo-100
      Shows: name + relationship qualifier (e.g., "Biological", "Step")
    - "Add Relationship" button at bottom of section (text-indigo-600, outline style)
  - Tags section: horizontal list of tag pills
  - Action buttons row at bottom:
    - "Edit" (bg-indigo-600 text-white)
    - "View in Tree" (bg-white text-indigo-600 border-indigo-600)
    - "Delete" (text-red-500, outline) - opens confirmation modal

  PERSON EDIT (slide-over panel):
  - Desktop: slide-over panel from right (w-96, fixed right-0, full height, bg-white shadow-xl)
  - Mobile: full-screen modal
  - Header: "Edit Person" or "Add Person" + X close button
  - Form fields, each with label above (text-xs text-gray-500 uppercase mb-1):
    - Full name (required, text input, border rounded-md)
    - Preferred name (optional)
    - Gender (select dropdown: Male, Female, Other, Unknown)
    - Date of birth (date input, optional)
    - Living / Deceased (toggle switch)
    - Date of death (date input, shown only if Deceased toggled on)
    - Place of birth (text input)
    - Notes (textarea, 4 rows)
    - Tags (comma-separated text input, rendered as removable pills below)
    - Photo (file input, max 2MB, shows current photo preview if exists)
  - Fixed bottom bar in panel:
    - "Cancel" (text-gray-600) and "Save" (bg-indigo-600 text-white)
    - Save shows spinner + "Saving..." and disables during save
  - Inline validation: red text below field + red border on error

  RELATIONSHIP EDITOR (modal):
  - Centered modal (max-w-lg, bg-white rounded-xl shadow-2xl p-6)
  - Backdrop: bg-black/50
  - "This person" shown as a fixed chip (the current person being viewed)
  - Relationship type dropdown:
    - Parent of, Child of, Spouse/Partner of
    - Adoptive parent of, Adoptive child of
    - Guardian of, Ward of
    - Step-parent of, Step-child of
  - "Related to" person picker:
    - Text input that filters people list on type
    - Dropdown shows top 10 matches with name + birth year
    - Selecting a match fills the field and closes dropdown
  - Relationship status (shown only for spouse/partner types):
    - Select: Active, Divorced, Separated, Widowed
  - Start date (optional date input)
  - End date (optional, shown for Divorced/Separated)
  - "Save" and "Cancel" buttons
  - On save: writes both directions of the relationship automatically
    (e.g., parent->child AND child->parent records)

  TREE VISUALIZATION VIEW:
  - Library: Cytoscape.js (handles blended families, multiple marriages,
    step-relationships that strict tree layouts like dTree cannot)
  - Layout: full-width, full remaining viewport height canvas
  - Controls bar above canvas (bg-white rounded-lg shadow-sm p-3 mb-3):
    - "Center on" person picker (searchable dropdown, same component as relationship editor)
    - Layout toggle: [Hierarchy] [Graph] (toggle buttons)
      - Hierarchy: dagre layout (top-down generational)
      - Graph: cola layout (force-directed, good for complex blended families)
    - Zoom: [+] [-] [Fit All] buttons
    - Depth slider: 1-5 generations from center person (default 3)
  - Node rendering:
    - Rounded rectangle, ~160x60px
    - Content: name (bold, 12px), birth year (10px), small gender icon
    - Border color: indigo-500 (male), pink-500 (female), gray-400 (other/unknown)
    - Selected node: thicker border (3px) + subtle box-shadow glow
    - Deceased: slightly faded opacity (0.75)
  - Edge rendering:
    - Solid line: biological parent-child (gray-400)
    - Dashed line: adoptive / step relationships (gray-300)
    - Colored line: spouse/partner (rose-400, thicker 2px)
    - Arrowheads: parent -> child direction
  - Interactions:
    - Click node: show tooltip/popover with name, dates, relationship to center person
      + "View Details" link that navigates to Person Detail view
    - Pan: click-drag on canvas
    - Zoom: scroll wheel or pinch on mobile
    - Double-click node: re-center tree on that person
  - Performance:
    - For trees > 200 nodes, only render nodes within selected depth from center person
    - Show a "..." indicator at boundary nodes (click to expand)
  - Initial state:
    - If no center person selected, auto-select person with most relationships
    - If no people exist, show empty state: "Add some family members first to see the tree."

  RELATIONSHIP QUERY VIEW:
  - Two person pickers side by side (md:flex-row, flex-col on mobile)
    - Each: labeled "Person A" and "Person B"
    - Same searchable dropdown component
  - "Find Relationship" button between/below them (bg-indigo-600 text-white)
  - Loading state: skeleton block below button while computing
  - Result area (bg-white rounded-lg shadow-sm p-6 mt-4):
    - Kinship label in large text: text-2xl font-bold text-indigo-700
      e.g., "Aunt" or "First Cousin"
    - Plain-English path below: text-sm text-gray-700
      e.g., "Lakshmi is Ravi's aunt because Lakshmi is the sister of Ravi's mother Sarada."
    - Visual path: small inline Cytoscape graph showing only the nodes and
      edges on the connecting path (height ~200px)
  - If no relationship found:
    - "No known relationship path between these two people."
    - Suggest: "Are you missing a connecting relationship? Check the People tab."
  - If multiple paths exist:
    - Show the shortest path by default
    - "See all N paths" expandable accordion below

Loading, error, and feedback states:

  Loading patterns:
  - Full-page loader: only on initial app load
    - Centered spinner (animate-spin) + "Loading Family Tree Keeper..." text
    - Shown while initial google.script.run data fetch completes
  - Inline loaders: for tab switches and data fetches
    - Skeleton screen pattern (gray animated placeholder blocks matching expected content shape)
    - Do NOT use spinners for content areas
  - Button loaders: text changes to "Saving..." with small spinner, button disabled
  - Optimistic updates: update client-side state immediately on mutation,
    confirm with server, roll back on failure

  Error patterns:
  - Toast notifications for non-blocking errors:
    - Position: fixed bottom-right (bottom-4 right-4)
    - Red background (bg-red-50 border border-red-200 text-red-800)
    - Auto-dismiss after 5 seconds
    - Dismiss X button
    - Stack multiple toasts vertically (space-y-2)
    - For transient failures (Drive API throttle): include "Retry" button in toast
  - Inline form errors: red text below field + red border (border-red-500)
  - Fatal error (initial data load fails):
    - Full-page error card, centered
    - "Unable to load data. Please check your Drive permissions."
    - "Retry" button

  Success feedback:
  - Green toast (bg-emerald-50 border-emerald-200 text-emerald-800)
  - "Person saved successfully", auto-dismiss after 3 seconds
  - Relationship additions update the detail view immediately (optimistic)

---

Client-side architecture:

  State management:
  - Single global AppState object (plain JavaScript, no framework)
  - Structure:
    window.AppState = {
      people: Map<id, person>,       // full people cache
      relationships: [],              // full relationships cache
      currentView: 'dashboard',       // active tab
      selectedPersonId: null,         // for detail view
      searchQuery: '',
      filterStatus: 'all',           // all | living | deceased
      treeRootPersonId: null,
      treeDepth: 3,
      isLoading: false,
      toasts: []
    }
  - Simple pub/sub: AppState.subscribe(key, callback) pattern
  - When a state key changes, re-render only the affected view
  - Implementable in ~30 lines of vanilla JS
  - No Alpine.js or other framework: manual DOM updates are simpler to
    debug in Apps Script's limited tooling environment

  Data caching strategy:
  - On app load: fetch ALL people + ALL relationships in ONE batched
    google.script.run call. Store in AppState.
  - For datasets < 1000 people (expected personal use), keep everything
    client-side. All search, filter, and graph traversal runs in the browser.
  - On mutation: update client state optimistically, fire server write,
    confirm/rollback on response.
  - Server-side: use CacheService.getScriptCache() to cache JSON file
    contents with 5-minute TTL. Invalidate cache on every write.
  - Refresh indicator: subtle "Last synced: X min ago" in top bar.
    If app open > 10 minutes, silently re-fetch on next navigation.

---

Code file organization:

  Server-side .gs files (prefixed naming to avoid namespace collisions):
  - Code.gs           -- doGet(), include() helper, initialization
  - StorageService.gs -- Storage_read(), Storage_write(), Storage_ensureFolder()
  - PeopleService.gs  -- People_getAll(), People_add(), People_update(), People_delete()
  - RelationshipService.gs -- Rel_getAll(), Rel_add(), Rel_remove()
  - InferenceEngine.gs -- Infer_findPath(), Infer_describeRelationship()
  - AuditService.gs   -- Audit_log(), Audit_snapshot()
  - Validators.gs     -- Validate_person(), Validate_relationship()

  Client-side HTML files (served via HtmlService.createTemplateFromFile()):
  - Index.html        -- main shell, loads Tailwind CDN, includes all view files
  - Styles.html       -- custom CSS (included via <?!= include('Styles') ?>)
  - AppShell.html     -- navbar, tab bar, view container divs
  - DashboardView.html -- dashboard markup + JS logic
  - PeopleView.html   -- people list + detail + edit panel
  - TreeView.html     -- Cytoscape.js canvas + controls
  - QueryView.html    -- relationship query UI
  - Components.html   -- shared: toasts, modals, person picker, loaders, avatar
  - StateManager.html -- AppState + pub/sub + google.script.run wrapper helpers

  The include() helper in Code.gs:
    function include(filename) {
      return HtmlService.createHtmlOutputFromFile(filename).getContent();
    }

---

Performance & batching strategies:

- Combine people + relationships + metadata into a single server call
  (App_getInitialData) on load. One round-trip instead of three.
- Audit log appends: collect entries client-side, flush to server every
  30 seconds or on tab/view change. Reduces write frequency.
- Snapshot creation: manual only (user clicks "Create Backup" in settings).
  Never automatic, to avoid unnecessary Drive writes.
- Photo uploads: use google.script.run with a form element
  (google.script.run.uploadPhoto(formElement)). Max 2MB per photo.
  Store as a Drive file in assets/ folder. Store the Drive file ID in
  the person record. Never expose raw file IDs in frontend URLs; use
  a server-side function to generate a temporary serving URL.
- For trees > 500 people:
  - Paginate the people list (50 per load)
  - Limit tree visualization to N-degree relatives of center person
  - Relationship query engine runs on full dataset server-side
- Initial load optimization: if data is small (< 100KB combined),
  embed it directly in the HTML template via scriptlets to eliminate
  the cold-start round-trip entirely.

---

Error handling strategy:

  Server-side:
  - Every google.script.run-exposed function returns a structured response:
    { success: boolean, data?: any, error?: string }
  - Never throw raw exceptions to the client; catch and wrap them
  - Log errors to the audit log with timestamps and context
  - For Drive API failures: implement a single retry with 1-second delay
    before returning failure to client

  Client-side:
  - Wrap every google.script.run call in a helper:
    serverCall(functionName, ...args) that returns a Promise,
    handles withSuccessHandler/withFailureHandler, and auto-shows
    error toasts on failure
  - Distinguish retriable errors (network, Drive throttle) from
    permanent errors (validation, not found) in toast UI
  - On failed save with optimistic update: revert client state,
    show "Save failed. Your changes were not saved." toast with Retry
  - On failed initial load: show full-page error with Retry button

---

Accessibility requirements:
- All interactive elements must be keyboard-navigable (tab order)
- Form inputs must have associated <label> elements
- Color is never the sole indicator of state (always icon + color)
- Modal dialogs trap focus and support Esc to close
- Tree visualization nodes have aria-label with person name and dates
- Minimum touch target size: 44x44px on mobile

---

Implementation requirements:
- Generate the full Google Apps Script project structure, including:
  - Code.gs or backend service files
  - HTML templates
  - CSS
  - client-side JavaScript
  - utility modules
- Organize backend logic into clear service-style sections:
  - storage service
  - people service
  - relationship service
  - relationship inference engine
  - audit/snapshot service
  - UI endpoint / routing
- Use google.script.run for client-server interaction where appropriate
- Keep code readable and maintainable

---

Implementation phases:

  Phase 1 -- Core Data & People Management (MVP):
    Server:
    - Code.gs with doGet(), include() helper, initialization
    - StorageService.gs: Drive folder creation, JSON read/write, cache
    - PeopleService.gs: full CRUD for people
    - Validators.gs: person validation
    Client:
    - App shell (navbar, tab bar, view routing)
    - People list view with search and filter
    - Person detail view (read-only)
    - Person add/edit (slide-over form)
    - Loading states, error toasts, empty states
    Deliverable: working app where user can add, edit, search, and browse people.

  Phase 2 -- Relationships & Tree Visualization:
    Server:
    - RelationshipService.gs: relationship CRUD
    - Relationship validation (cycle detection, self-reference prevention)
    Client:
    - Relationship section in person detail view
    - Relationship add/edit modal with person picker
    - Tree visualization (Cytoscape.js with dagre and cola layouts)
    - Node click interaction, zoom/pan, depth control
    Deliverable: full relationship management and interactive tree view.

  Phase 3 -- Relationship Queries & Intelligence:
    Server:
    - InferenceEngine.gs: BFS path finding, kinship labeling,
      plain-English explanation generation
    Client:
    - Query view with dual person pickers
    - Result display: kinship label, English path, visual path
    Deliverable: "How is A related to B?" fully functional.

  Phase 4 -- Durability & Polish:
    Server:
    - AuditService.gs: append-only audit log, monthly rotation
    - Snapshot creation and restore
    - Optimistic concurrency (version checking on write)
    Client:
    - Dashboard view with stats and recent activity
    - Settings panel (create backup, restore from snapshot)
    - Photo upload support
    - Tags management
    - Mobile bottom navigation bar
    - Keyboard shortcuts (/ for search, Esc to close modals)
    Deliverable: production-quality personal app with data safety features.

---

Deployment requirements:
- Provide step-by-step deployment instructions for Google Apps Script Web App
- Include setup steps for:
  - creating the Apps Script project
  - enabling required Google services/APIs if needed
  - configuring Drive folder usage
  - setting deployment permissions
  - running first-time initialization
- Explain how the user can reopen and use the app later from the deployment URL
- Include instructions for updating/redeploying the app
- Include notes on quotas and practical usage boundaries for personal use

Security/privacy requirements:
- Design for personal/private usage
- Restrict access appropriately
- Ensure only the authorized Google account can access the app or data
- Avoid exposing Drive file IDs unnecessarily in the frontend
- Sanitize all user-generated HTML/text rendering

---

Deliverables:

  Generate the following, organized by implementation phase:

  1.  Complete Google Apps Script source code (all .gs files)
  2.  HTML/CSS/JS frontend (all .html template files)
  3.  Drive-based file schema documentation
  4.  JSON schema examples for people.json and relationships.json
  5.  Relationship inference logic
  6.  Initialization/bootstrap routine
  7.  Audit logging and snapshot logic
  8.  Error handling implementation (server + client)
  9.  Client-side state management code (StateManager)
  10. Shared component library (toasts, modals, person picker, loaders)
  11. Deployment guide
  12. Usage guide
  13. Future enhancement suggestions

Important modeling rules:
- Store base facts, not only derived kinship labels
- Parent-child and spouse/partner are primary facts
- Labels like aunt, cousin, or grandparent should be derived
- Keep relationship explanation logic understandable and traceable
- Design for incomplete family history

Output expectations:
- First provide the architecture overview
- Then provide the project folder/file structure
- Then provide text-based UI mockup descriptions for each view
- Then provide the full code for each file, phase by phase
  (each phase should be independently deployable and testable)
- Then provide a client-server contract mapping
  (which google.script.run functions are called by which client views)
- Then provide sample JSON seed data
- Then provide deployment and setup instructions
- Then provide examples of user flows and relationship query outputs

The final solution should be realistic, deployable, and tailored specifically for Google Apps Script + Google Drive with no paid hosting.
