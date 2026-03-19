# User Guide

A practical guide to using Family Tree Keeper for managing your family history.

## Getting Started

After deploying the app (see [DEPLOYMENT.md](DEPLOYMENT.md)), open the Web app URL in your browser. You'll see the welcome screen with an "Add First Person" button.

## Adding People

### From the Dashboard
Click the **Add Person** button on the dashboard.

### From the People tab
1. Navigate to **People** in the sidebar
2. Click **+ Add Person** in the top-right
3. Fill in the form:
   - **Full Name** (required) — e.g., "Rajesh Kumar"
   - **Preferred Name** — nickname or short name
   - **Gender** — Male, Female, Other, or Unknown
   - **Date of Birth** — supports partial dates: `1965`, `1965-03`, or `1965-03-15`
   - **Living / Deceased** — toggle switch
   - **Date of Death** — only shown when Deceased is selected
   - **Place of Birth** — free text
   - **Notes** — biography, stories, any additional information
   - **Tags** — comma-separated labels for categorization (e.g., "gen-2, maternal, doctor")
4. Click **Save**

### Tips for data entry
- Start with the oldest known ancestor and work forward
- Use tags consistently to track generations (e.g., `gen-1`, `gen-2`) and branches
- Add notes with stories and context — this is your family's memory
- You can always edit any person later

## Managing People

### Viewing a person
Click any person card in the People list to see their full detail view, including:
- Personal information (dates, gender, birthplace)
- Relationships (parents, spouses, children, siblings)
- Tags
- Action buttons (Edit, View in Tree, Delete)

### Editing a person
1. Open the person's detail view
2. Click **Edit**
3. Modify any fields in the slide-over panel
4. Click **Save**

### Deleting a person
1. Open the person's detail view
2. Click **Delete**
3. Confirm in the modal dialog

Deletion is "soft" — the person is marked as deleted but not permanently removed from the JSON file. Their relationships are removed.

## Adding Relationships

1. Open a person's detail view
2. Scroll to the **Relationships** section
3. Click **+ Add Relationship**
4. In the modal:
   - The current person is shown as a fixed chip
   - Select the **relationship type**: Parent of, Child of, Spouse/Partner of (with subtypes)
   - Search for and select the **related person**
   - For spouse relationships, set the **status** (Active, Divorced, Separated, Widowed)
   - Optionally add start/end dates
5. Click **Save**

### Relationship types

| Type | Subtypes | Example |
|---|---|---|
| Parent → Child | Biological, Adoptive, Step, Guardian | "Rajesh is the biological parent of Priya" |
| Spouse | Marriage, Partnership | "Rajesh and Meera are married" |

### How relationships are stored
Each relationship is a single record. For parent-child, `personId1` is always the parent and `personId2` is the child. This means you only need to add the relationship once from either person's view.

### Removing a relationship
In the person's detail view, click the **×** button next to any relationship chip.

## Search and Filter

### Searching
On the **People** tab, type in the search bar to filter by:
- Full name
- Preferred name
- Place of birth
- Tags
- Notes content

Search is instant (client-side) for datasets under 1000 people.

### Filtering
Use the filter chips below the search bar:
- **All** — show everyone
- **Living** — only living members
- **Deceased** — only deceased members

## Family Tree Visualization

Navigate to **Family Tree** in the sidebar to see an interactive graph.

### Controls
- **Center on** — search and select a person to center the tree on
- **Hierarchy / Graph** — toggle between top-down generational layout and force-directed layout
- **+/−/Fit All** — zoom controls
- **Depth** — how many generations to show from the center person (1-8)

### Interactions
- **Click a node** — shows a tooltip with name, dates, status, and action buttons
- **Double-click a node** — re-centers the tree on that person
- **Drag** — pan the canvas
- **Scroll** — zoom in/out
- **Pinch** (mobile) — zoom

### Node appearance
- **Blue border** — Male
- **Rust border** — Female
- **Gold border** — Currently centered person
- **Faded opacity** — Deceased
- **Solid gold lines** — Parent-child connections
- **Dashed rust lines** — Spouse connections

## Relationship Queries

Navigate to **Relationships** in the sidebar.

1. Select **Person A** using the search picker
2. Select **Person B** using the search picker
3. Click **Find Relationship**

The result shows:
- **Kinship label** — e.g., "Uncle", "First Cousin", "Grandmother"
- **Explanation** — plain English path, e.g., "Alice is Bob's aunt because Alice is the sister of Bob's mother Carol"
- **Visual path** — a small graph showing only the connecting nodes and edges

If no connection exists, you'll see a suggestion to check if a connecting relationship is missing.

## Backup and Restore

### Creating a backup
1. Click the **download icon** in the top bar, or
2. Open **Settings** (gear icon) → **Create Snapshot**

This saves a complete copy of people.json, relationships.json, and metadata.json to the `snapshots/` folder in your Drive.

### Restoring from a backup
1. Open **Settings** → **Restore from Snapshot**
2. Select a snapshot from the list
3. Confirm the restore

A pre-restore snapshot is automatically created before overwriting data.

### Manual backup
You can also manually download the JSON files from `Google Drive / FamilyTreeKeeper / trees / default /` at any time.

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `/` | Focus the search bar (when not in a text field) |
| `Esc` | Close any open modal, slide-over panel, or tooltip |

## Mobile Usage

On screens narrower than 768px:
- The sidebar collapses and a **bottom navigation bar** appears
- The edit panel opens as a full-screen slide-over
- Tree controls stack vertically

## Data Privacy

- All data is stored in **your Google Drive** under your account
- The app runs with **"Only myself" access** — no one else can use it
- No data is sent to any external server (beyond Google's own infrastructure)
- Photos are stored as Drive files in the assets folder
- You can delete the `FamilyTreeKeeper` folder at any time to remove all data

## Tips

- **Tag consistently**: Use tags like `gen-1`, `gen-2`, `maternal`, `paternal` to organize large trees
- **Add notes generously**: Record stories, memories, and context — they're the most valuable part
- **Create backups** before major edits or imports
- **Use the tree view** to spot missing connections visually
- **Start with what you know**: It's fine to have incomplete data — add unknown parents/dates later
