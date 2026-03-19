/**
 * StorageService.gs - Google Drive storage operations
 * Handles folder creation, JSON read/write, and caching
 */

var STORAGE_ROOT_FOLDER = 'FamilyTreeKeeper';
var STORAGE_TREES_FOLDER = 'trees';
var STORAGE_DEFAULT_TREE = 'default';
var STORAGE_AUDIT_FOLDER = 'audit';
var STORAGE_SNAPSHOTS_FOLDER = 'snapshots';
var STORAGE_ASSETS_FOLDER = 'assets';
var CACHE_TTL = 300; // 5 minutes

/**
 * Initialize the Drive folder structure
 */
function Storage_initialize() {
  var root = Storage_ensureFolder_(null, STORAGE_ROOT_FOLDER);
  var trees = Storage_ensureFolder_(root, STORAGE_TREES_FOLDER);
  var defaultTree = Storage_ensureFolder_(trees, STORAGE_DEFAULT_TREE);
  Storage_ensureFolder_(defaultTree, STORAGE_AUDIT_FOLDER);
  Storage_ensureFolder_(defaultTree, STORAGE_SNAPSHOTS_FOLDER);
  Storage_ensureFolder_(defaultTree, STORAGE_ASSETS_FOLDER);

  // Create empty data files if they don't exist
  Storage_ensureJSONFile_(defaultTree, 'people.json', {
    version: 1,
    lastModified: nowISO(),
    data: []
  });
  Storage_ensureJSONFile_(defaultTree, 'relationships.json', {
    version: 1,
    lastModified: nowISO(),
    data: []
  });
  Storage_ensureJSONFile_(defaultTree, 'metadata.json', {
    version: 1,
    createdAt: nowISO(),
    lastModified: nowISO(),
    treeName: 'My Family Tree'
  });
}

/**
 * Read a JSON file from the default tree folder
 */
function Storage_readJSON(filename) {
  var cache = CacheService.getScriptCache();
  var cacheKey = 'ftk_' + filename;
  var cached = cache.get(cacheKey);

  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      // Cache corrupted, read from Drive
    }
  }

  var folder = Storage_getDefaultTreeFolder_();
  var files = folder.getFilesByName(filename);

  if (!files.hasNext()) {
    return null;
  }

  var file = files.next();
  var content = file.getBlob().getDataAsString();
  var parsed = JSON.parse(content);

  // Cache the result (max 100KB per key)
  try {
    var jsonStr = JSON.stringify(parsed);
    if (jsonStr.length < 100000) {
      cache.put(cacheKey, jsonStr, CACHE_TTL);
    }
  } catch (e) {
    // Cache write failed, continue without caching
  }

  return parsed;
}

/**
 * Write a JSON file to the default tree folder with optimistic concurrency
 */
function Storage_writeJSON(filename, data, expectedVersion) {
  var folder = Storage_getDefaultTreeFolder_();
  var files = folder.getFilesByName(filename);

  if (files.hasNext()) {
    var file = files.next();

    // Optimistic concurrency check
    if (expectedVersion !== undefined && data.version !== undefined) {
      var current = JSON.parse(file.getBlob().getDataAsString());
      if (current.version !== expectedVersion) {
        throw new Error('Concurrency conflict: file was modified by another session. Please refresh.');
      }
      data.version = expectedVersion + 1;
    }

    data.lastModified = nowISO();
    file.setContent(JSON.stringify(data, null, 2));
  } else {
    data.lastModified = nowISO();
    folder.createFile(filename, JSON.stringify(data, null, 2), MimeType.PLAIN_TEXT);
  }

  // Invalidate cache
  var cache = CacheService.getScriptCache();
  cache.remove('ftk_' + filename);

  return data;
}

/**
 * Get the default tree folder
 */
function Storage_getDefaultTreeFolder_() {
  var root = Storage_findFolder_(null, STORAGE_ROOT_FOLDER);
  if (!root) throw new Error('FamilyTreeKeeper folder not found. Please initialize first.');
  var trees = Storage_findFolder_(root, STORAGE_TREES_FOLDER);
  if (!trees) throw new Error('Trees folder not found.');
  var defaultTree = Storage_findFolder_(trees, STORAGE_DEFAULT_TREE);
  if (!defaultTree) throw new Error('Default tree folder not found.');
  return defaultTree;
}

/**
 * Get the audit folder
 */
function Storage_getAuditFolder_() {
  var treeFolder = Storage_getDefaultTreeFolder_();
  return Storage_ensureFolder_(treeFolder, STORAGE_AUDIT_FOLDER);
}

/**
 * Get the snapshots folder
 */
function Storage_getSnapshotsFolder_() {
  var treeFolder = Storage_getDefaultTreeFolder_();
  return Storage_ensureFolder_(treeFolder, STORAGE_SNAPSHOTS_FOLDER);
}

/**
 * Get the assets folder
 */
function Storage_getAssetsFolder_() {
  var treeFolder = Storage_getDefaultTreeFolder_();
  return Storage_ensureFolder_(treeFolder, STORAGE_ASSETS_FOLDER);
}

/**
 * Ensure a folder exists, creating it if necessary
 */
function Storage_ensureFolder_(parent, name) {
  var folder = Storage_findFolder_(parent, name);
  if (folder) return folder;

  if (parent) {
    return parent.createFolder(name);
  } else {
    return DriveApp.createFolder(name);
  }
}

/**
 * Find a folder by name under a parent (or root)
 */
function Storage_findFolder_(parent, name) {
  var folders;
  if (parent) {
    folders = parent.getFoldersByName(name);
  } else {
    folders = DriveApp.getFoldersByName(name);
  }
  return folders.hasNext() ? folders.next() : null;
}

/**
 * Ensure a JSON file exists with default content
 */
function Storage_ensureJSONFile_(folder, filename, defaultContent) {
  var files = folder.getFilesByName(filename);
  if (!files.hasNext()) {
    folder.createFile(filename, JSON.stringify(defaultContent, null, 2), MimeType.PLAIN_TEXT);
  }
}

/**
 * Upload a photo to the assets folder, returns file ID
 */
function Storage_uploadPhoto(blob, personId) {
  var assetsFolder = Storage_getAssetsFolder_();
  var filename = 'photo_' + personId + '_' + new Date().getTime();
  var file = assetsFolder.createFile(blob).setName(filename);
  return file.getId();
}

/**
 * Get a temporary serving URL for a photo
 */
function Storage_getPhotoUrl(fileId) {
  if (!fileId) return null;
  try {
    var file = DriveApp.getFileById(fileId);
    return 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w200-h200';
  } catch (e) {
    return null;
  }
}
