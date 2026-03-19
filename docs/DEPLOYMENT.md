# Deployment Guide

Step-by-step instructions for deploying FTK as a Google Apps Script Web App.

## Prerequisites

- A Google account (personal Gmail or Google Workspace)
- A modern web browser (Chrome, Firefox, Safari, Edge)

No other tools, installations, or paid services are required.

## Step 1: Create the Apps Script Project

1. Open [script.google.com](https://script.google.com)
2. Click **New project**
3. Click "Untitled project" at the top and rename it to **Family Tree Keeper**

## Step 2: Add Server-Side Files

For each `.gs` file listed below, do the following:

1. In the Apps Script editor, click **+** next to **Files**
2. Select **Script**
3. Name it exactly as shown (without the `.gs` extension)
4. Delete any default content and paste the file contents from this repository

| Repository file | Script name in editor |
|---|---|
| `Code.gs` | `Code` |
| `StorageService.gs` | `StorageService` |
| `Validators.gs` | `Validators` |
| `PeopleService.gs` | `PeopleService` |
| `RelationshipService.gs` | `RelationshipService` |
| `InferenceEngine.gs` | `InferenceEngine` |
| `AuditService.gs` | `AuditService` |

> **Tip**: The default `Code.gs` file already exists in a new project. Just replace its contents.

## Step 3: Add Client-Side Files

For each `.html` file listed below:

1. Click **+** next to **Files**
2. Select **HTML**
3. Name it exactly as shown (without the `.html` extension)
4. Delete any default content and paste the file contents

| Repository file | HTML name in editor |
|---|---|
| `Index.html` | `Index` |
| `Styles.html` | `Styles` |
| `AppShell.html` | `AppShell` |
| `StateManager.html` | `StateManager` |
| `Components.html` | `Components` |
| `DashboardView.html` | `DashboardView` |
| `PeopleView.html` | `PeopleView` |
| `TreeView.html` | `TreeView` |
| `QueryView.html` | `QueryView` |

## Step 4: Deploy

1. Click **Deploy** → **New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Fill in:
   - **Description**: `v1.0` (or any label)
   - **Execute as**: **Me** (your Google account)
   - **Who has access**: **Only myself**
4. Click **Deploy**
5. Click **Authorize access** when prompted
6. Select your Google account
7. On the "Google hasn't verified this app" screen:
   - Click **Advanced**
   - Click **Go to Family Tree Keeper (unsafe)**
   - This is safe — you are both the developer and user
8. Click **Allow** to grant Drive access permissions
9. Copy the **Web app URL** — this is your app's permanent address

## Step 5: First Launch

Open the Web app URL. On first load, the app will:

1. Create a `FamilyTreeKeeper` folder in your Google Drive
2. Inside it: `trees/default/` with empty JSON data files
3. Create `audit/` and `snapshots/` subfolders
4. Show the welcome screen

You can now start adding family members!

## Updating the App

After making changes to the code:

1. Click **Deploy** → **Manage deployments**
2. Click the **pencil icon** (edit) on your deployment
3. Change **Version** to **New version**
4. Click **Deploy**

The URL stays the same — just refresh the browser.

## Accessing Your Data

Your family data is stored in Google Drive under:

```
My Drive/
└── FamilyTreeKeeper/
    └── trees/
        └── default/
            ├── people.json
            ├── relationships.json
            └── metadata.json
```

You can:
- **View** the JSON files directly in Drive
- **Download** them for backup
- **Share** the folder (the data is portable JSON)
- **Delete** the folder to reset everything

## Troubleshooting

### "Loading" spinner never goes away

- Open browser DevTools (F12) → Console tab
- Look for error messages
- Common cause: Drive permissions not granted. Re-deploy and re-authorize.

### "Unable to load data" error

- Check that the `FamilyTreeKeeper` folder exists in your Google Drive
- Try running `App_initialize()` manually from the Apps Script editor (Run → select function → Run)

### Changes not showing after redeployment

- Make sure you selected **New version** when updating the deployment
- Hard-refresh the browser: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

### Slow initial load

- First load after a period of inactivity takes 3-10 seconds (Apps Script cold start)
- Subsequent loads are faster due to caching

## Quota Information

Google Apps Script quotas for consumer (free) accounts:

| Resource | Daily Limit |
|---|---|
| Script runtime | 90 minutes/day |
| URL fetch calls | 20,000/day |
| Drive reads | 20,000/day |
| Drive writes | Limited (~3/sec sustained) |
| Properties storage | 500KB total |
| Cache storage | 100KB per key |

For a personal family tree app, you'll never approach these limits.
