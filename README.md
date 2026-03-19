# FTK — Family Tree Keeper

A personal family tree management web app built entirely on **Google Apps Script** and **Google Drive**. No paid hosting, no databases, no build tools — just deploy and use.

![License](https://img.shields.io/badge/license-MIT-green)
![Platform](https://img.shields.io/badge/platform-Google%20Apps%20Script-blue)
![Storage](https://img.shields.io/badge/storage-Google%20Drive-yellow)

## What is FTK?

FTK lets you create, browse, and visualize your family tree from any browser. It stores all data as JSON files in your Google Drive, so your family history is always safe, private, and portable.

**Key features:**

- **People management** — Add, edit, search, and soft-delete family members with names, dates, gender, notes, tags, and photos
- **Relationship tracking** — Parent-child and spouse relationships with subtypes (biological, adoptive, step, guardian)
- **Interactive tree visualization** — Cytoscape.js-powered graph with hierarchy and force-directed layouts, zoom, pan, and depth control
- **Relationship queries** — "How is A related to B?" with kinship labels (aunt, cousin, grandparent, in-law), plain-English explanations, and visual path display
- **Backup & restore** — Manual snapshots saved to Drive, with point-in-time restore
- **Audit trail** — Append-only monthly logs of all data changes
- **Mobile-friendly** — Responsive layout with bottom navigation on small screens

## Screenshots

> Deploy the app to see it in action — the UI uses a warm heritage "Roots" design with serif headings, earthy tones, and a sidebar navigation.

## Architecture

```
┌─────────────────────────────────────────────────┐
│  Browser (HTML Service iframe)                  │
│  ┌───────────┐ ┌──────────┐ ┌────────────────┐ │
│  │ Tailwind  │ │Cytoscape │ │ Cormorant      │ │
│  │ CSS CDN   │ │ .js CDN  │ │ Garamond font  │ │
│  └───────────┘ └──────────┘ └────────────────┘ │
│  StateManager → Views → Components             │
│         ↕ google.script.run (async)             │
├─────────────────────────────────────────────────┤
│  Google Apps Script (server)                    │
│  Code.gs → PeopleService → StorageService       │
│            RelationshipService → Validators     │
│            InferenceEngine → AuditService       │
│                    ↕                            │
│  Google Drive (FamilyTreeKeeper/ folder)        │
│  ├── trees/default/people.json                  │
│  ├── trees/default/relationships.json           │
│  ├── trees/default/metadata.json                │
│  ├── trees/default/audit/YYYY-MM.jsonl          │
│  ├── trees/default/snapshots/*.json             │
│  └── trees/default/assets/ (photos)             │
└─────────────────────────────────────────────────┘
```

## Quick Start

### 1. Create an Apps Script project

1. Go to [script.google.com](https://script.google.com) and click **New project**
2. Rename it to "Family Tree Keeper" (or anything you like)

### 2. Add the files

For each `.gs` file in this repo, create a **Script** file in the Apps Script editor with the matching name (without the `.gs` extension):

| File | Apps Script type | Name in editor |
|------|-----------------|----------------|
| `Code.gs` | Script | `Code` |
| `StorageService.gs` | Script | `StorageService` |
| `Validators.gs` | Script | `Validators` |
| `PeopleService.gs` | Script | `PeopleService` |
| `RelationshipService.gs` | Script | `RelationshipService` |
| `InferenceEngine.gs` | Script | `InferenceEngine` |
| `AuditService.gs` | Script | `AuditService` |

For each `.html` file, create an **HTML** file with the matching name (without the `.html` extension):

| File | Apps Script type | Name in editor |
|------|-----------------|----------------|
| `Index.html` | HTML | `Index` |
| `Styles.html` | HTML | `Styles` |
| `AppShell.html` | HTML | `AppShell` |
| `StateManager.html` | HTML | `StateManager` |
| `Components.html` | HTML | `Components` |
| `DashboardView.html` | HTML | `DashboardView` |
| `PeopleView.html` | HTML | `PeopleView` |
| `TreeView.html` | HTML | `TreeView` |
| `QueryView.html` | HTML | `QueryView` |

### 3. Deploy

1. Click **Deploy** → **New deployment**
2. Select type: **Web app**
3. Set:
   - **Execute as**: Me
   - **Who has access**: Only myself
4. Click **Deploy**
5. Click the deployment URL to open your app

### 4. First launch

On first load, the app will:
- Create a `FamilyTreeKeeper/` folder in your Google Drive
- Initialize empty `people.json`, `relationships.json`, and `metadata.json` files
- Show the welcome screen

> **Note:** Google will show an "app not verified" warning since this is a personal script. Click **Advanced** → **Go to [project name] (unsafe)** to proceed. This is safe — you are both the developer and the user.

## Project Structure

### Server-side (.gs)

| File | Purpose |
|------|---------|
| `Code.gs` | Entry point: `doGet()`, `include()`, `App_getInitialData()` |
| `StorageService.gs` | Drive folder management, JSON read/write, CacheService (5-min TTL) |
| `Validators.gs` | Person and relationship validation, date formats, cycle detection |
| `PeopleService.gs` | CRUD for people with soft-delete, photo upload |
| `RelationshipService.gs` | CRUD for relationships (parent-child, spouse) |
| `InferenceEngine.gs` | BFS path finding, kinship labeling, explanation generation |
| `AuditService.gs` | Append-only audit logs, snapshot backup/restore |

### Client-side (.html)

| File | Purpose |
|------|---------|
| `Index.html` | Root template, CDN includes (Tailwind, Cytoscape, fonts) |
| `Styles.html` | Complete CSS design system (Roots heritage theme) |
| `AppShell.html` | Sidebar nav, top bar, view containers, mobile bottom nav, settings modal |
| `StateManager.html` | Global state (AppState), pub/sub, `serverCall()` Promise wrapper, navigation |
| `Components.html` | Shared UI: toasts, modals, person picker, avatar, skeleton loaders |
| `DashboardView.html` | Stats cards, family timeline, member overview, welcome state |
| `PeopleView.html` | Person list, detail view, edit slide-over, relationship modal |
| `TreeView.html` | Cytoscape.js tree visualization with dagre/cose layouts |
| `QueryView.html` | "How is A related to B?" with kinship result and path graph |

## Data Schemas

### people.json

```json
{
  "version": 1,
  "lastModified": "2026-01-15T10:30:00.000Z",
  "data": [
    {
      "id": "p_1705312200000_a1b2",
      "fullName": "Jane Doe",
      "preferredName": "Jenny",
      "gender": "female",
      "dateOfBirth": "1965-03-15",
      "dateOfDeath": null,
      "isLiving": true,
      "placeOfBirth": "Chennai",
      "notes": "Family matriarch",
      "photoFileId": null,
      "tags": ["gen-2", "maternal"],
      "isDeleted": false,
      "createdAt": "2026-01-15T10:30:00.000Z",
      "updatedAt": "2026-01-15T10:30:00.000Z"
    }
  ]
}
```

### relationships.json

```json
{
  "version": 1,
  "lastModified": "2026-01-15T10:30:00.000Z",
  "data": [
    {
      "id": "r_1705312200000_c3d4",
      "type": "parent_child",
      "subtype": "biological",
      "personId1": "p_parent_id",
      "personId2": "p_child_id",
      "role1": "parent",
      "role2": "child",
      "status": "active",
      "startDate": null,
      "endDate": null,
      "createdAt": "2026-01-15T10:30:00.000Z"
    }
  ]
}
```

**Relationship types:**
- `parent_child` — subtypes: `biological`, `adoptive`, `step`, `guardian`
- `spouse` — subtypes: `marriage`, `partnership`; status: `active`, `divorced`, `separated`, `widowed`

Single record per relationship (not mirrored). For `parent_child`: `personId1` = parent, `personId2` = child.

## Importing Existing Family Data

To bulk-import people, create a temporary `SeedData.gs` script file with a function like:

```javascript
function Seed_importFamily() {
  Storage_initialize();
  var now = new Date().toISOString();
  var people = [];
  var relationships = [];
  var idMap = {};
  var _n = 0;

  function addPerson(key, name, gender, opts) {
    opts = opts || {};
    _n++;
    var id = 'p_seed_' + _n;
    idMap[key] = id;
    people.push({
      id: id, fullName: name, preferredName: '', gender: gender,
      dateOfBirth: null, dateOfDeath: null,
      isLiving: opts.isLiving !== undefined ? opts.isLiving : false,
      placeOfBirth: '', notes: opts.notes || '', photoFileId: null,
      tags: opts.tags || [], isDeleted: false, createdAt: now, updatedAt: now
    });
  }

  function parentChild(parentKey, childKey) {
    _n++;
    relationships.push({
      id: 'r_seed_' + _n, type: 'parent_child', subtype: 'biological',
      personId1: idMap[parentKey], personId2: idMap[childKey],
      role1: 'parent', role2: 'child', status: 'active',
      startDate: null, endDate: null, createdAt: now
    });
  }

  // Add your family members here:
  addPerson('grandpa', 'John Smith', 'male', { tags: ['gen-1'] });
  addPerson('dad',     'Robert Smith', 'male', { tags: ['gen-2'], isLiving: true });
  parentChild('grandpa', 'dad');

  // Write to Drive
  Storage_writeJSON('people.json', { version: 1, lastModified: now, data: people });
  Storage_writeJSON('relationships.json', { version: 1, lastModified: now, data: relationships });
  Logger.log('Imported ' + people.length + ' people, ' + relationships.length + ' relationships');
}
```

Run `Seed_importFamily` from the Apps Script editor, then delete the file.

## Kinship Inference

The relationship query engine uses BFS to find the shortest path between two people, then analyzes the path to determine kinship:

| Path Pattern | Label |
|---|---|
| 1 down | Father / Mother |
| 1 up | Son / Daughter |
| 2 down | Grandfather / Grandmother |
| 1 up + 1 down | Brother / Sister |
| 1 up + 2 down | Uncle / Aunt |
| 2 up + 1 down | Nephew / Niece |
| N up + N down (N>1) | Nth Cousin |
| Unequal ups/downs | Cousin Removed |
| Spouse step | Wife / Husband |
| Spouse + parent | In-law relationships |

The engine also detects maternal vs. paternal lineage and generates plain-English explanations like:
> "Alice is Bob's aunt because Alice is the sister of Bob's mother Carol."

## Google Apps Script Constraints

- HTML Service runs inside a sandboxed iframe
- `google.script.run` is async-only (callbacks, not Promises natively — wrapped by `serverCall()`)
- 6-minute max execution time per server call
- Drive API: ~2400 reads/min, ~3 writes/sec sustained
- CacheService: 100KB per key, 6-hour TTL (used with 5-min TTL for reads)
- No ES modules in `.gs` files — all server files share a global namespace (hence prefixed naming: `People_add`, `Rel_getAll`, etc.)

## Quotas & Limits

For personal use, you're unlikely to hit any limits. For reference:

| Resource | Limit |
|---|---|
| People | Tested with ~500, limited by JSON file size |
| Drive storage | Uses your Google Drive quota |
| Script execution | 6 min/call, 90 min/day total |
| Concurrent `google.script.run` | ~30 outstanding calls |
| CacheService key size | 100KB |
| Photo upload | 2MB per image |

## Updating / Redeploying

1. Edit files in the Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the pencil icon on your deployment
4. Set **Version** to "New version"
5. Click **Deploy**

The deployment URL stays the same.

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes
4. Push and open a Pull Request

Since this is a Google Apps Script project, there's no build step. Test by deploying to your own Apps Script project.

## License

[MIT](LICENSE) — use it however you like.
