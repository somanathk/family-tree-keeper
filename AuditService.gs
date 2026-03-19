/**
 * AuditService.gs - Audit logging, snapshots, and restore
 */

/**
 * Append an entry to the monthly audit log
 */
function Audit_log(action, entityId, details) {
  try {
    var auditFolder = Storage_getAuditFolder_();
    var now = new Date();
    var monthFile = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '.jsonl';

    var entry = JSON.stringify({
      timestamp: now.toISOString(),
      action: action,
      entityId: entityId,
      details: details || {}
    });

    var files = auditFolder.getFilesByName(monthFile);
    if (files.hasNext()) {
      var file = files.next();
      var content = file.getBlob().getDataAsString();
      file.setContent(content + '\n' + entry);
    } else {
      auditFolder.createFile(monthFile, entry, MimeType.PLAIN_TEXT);
    }
  } catch (e) {
    Logger.log('Audit_log error: ' + e.message);
    // Audit logging is non-critical, don't throw
  }
}

/**
 * Get recent audit entries
 * @param {number} count - Number of entries to return
 */
function Audit_getRecent(count) {
  try {
    count = count || 10;
    var auditFolder = Storage_getAuditFolder_();
    var files = auditFolder.getFiles();
    var allEntries = [];

    // Collect all JSONL files
    var fileList = [];
    while (files.hasNext()) {
      var file = files.next();
      if (file.getName().endsWith('.jsonl')) {
        fileList.push(file);
      }
    }

    // Sort by name descending (most recent month first)
    fileList.sort(function(a, b) { return b.getName().localeCompare(a.getName()); });

    // Read entries from most recent files
    for (var f = 0; f < fileList.length && allEntries.length < count; f++) {
      var content = fileList[f].getBlob().getDataAsString().trim();
      if (!content) continue;

      var lines = content.split('\n');
      for (var i = lines.length - 1; i >= 0 && allEntries.length < count; i--) {
        if (lines[i].trim()) {
          try {
            allEntries.push(JSON.parse(lines[i].trim()));
          } catch (e) {
            // Skip malformed entries
          }
        }
      }
    }

    return { success: true, data: allEntries };
  } catch (e) {
    Logger.log('Audit_getRecent error: ' + e.message);
    return { success: true, data: [] }; // Return empty on error, non-critical
  }
}

/**
 * Create a snapshot backup of current data
 */
function Audit_createSnapshot() {
  try {
    var snapshotsFolder = Storage_getSnapshotsFolder_();
    var people = Storage_readJSON('people.json');
    var relationships = Storage_readJSON('relationships.json');
    var metadata = Storage_readJSON('metadata.json');

    var snapshot = {
      createdAt: nowISO(),
      people: people,
      relationships: relationships,
      metadata: metadata
    };

    var filename = 'snapshot-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
    snapshotsFolder.createFile(filename, JSON.stringify(snapshot, null, 2), MimeType.PLAIN_TEXT);

    Audit_log('create_snapshot', filename, {});

    return { success: true, data: { filename: filename, createdAt: snapshot.createdAt } };
  } catch (e) {
    Logger.log('Audit_createSnapshot error: ' + e.message);
    return { success: false, error: 'Failed to create snapshot: ' + e.message };
  }
}

/**
 * Restore data from a snapshot
 */
function Audit_restoreSnapshot(snapshotFilename) {
  try {
    var snapshotsFolder = Storage_getSnapshotsFolder_();
    var files = snapshotsFolder.getFilesByName(snapshotFilename);

    if (!files.hasNext()) {
      return { success: false, error: 'Snapshot not found: ' + snapshotFilename };
    }

    var file = files.next();
    var snapshot = JSON.parse(file.getBlob().getDataAsString());

    // Create a pre-restore snapshot first
    Audit_createSnapshot();

    // Restore data
    if (snapshot.people) {
      Storage_writeJSON('people.json', snapshot.people);
    }
    if (snapshot.relationships) {
      Storage_writeJSON('relationships.json', snapshot.relationships);
    }
    if (snapshot.metadata) {
      Storage_writeJSON('metadata.json', snapshot.metadata);
    }

    Audit_log('restore_snapshot', snapshotFilename, {});

    return { success: true, data: 'Restored from ' + snapshotFilename };
  } catch (e) {
    Logger.log('Audit_restoreSnapshot error: ' + e.message);
    return { success: false, error: 'Failed to restore snapshot: ' + e.message };
  }
}

/**
 * List available snapshots
 */
function Audit_listSnapshots() {
  try {
    var snapshotsFolder = Storage_getSnapshotsFolder_();
    var files = snapshotsFolder.getFiles();
    var snapshots = [];

    while (files.hasNext()) {
      var file = files.next();
      if (file.getName().endsWith('.json')) {
        snapshots.push({
          filename: file.getName(),
          createdAt: file.getDateCreated().toISOString(),
          size: file.getSize()
        });
      }
    }

    snapshots.sort(function(a, b) { return b.createdAt.localeCompare(a.createdAt); });

    return { success: true, data: snapshots };
  } catch (e) {
    Logger.log('Audit_listSnapshots error: ' + e.message);
    return { success: false, error: 'Failed to list snapshots: ' + e.message };
  }
}
