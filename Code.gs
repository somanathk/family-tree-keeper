/**
 * Code.gs - Main entry point for Family Tree Keeper
 * Handles doGet(), include() helper, initialization, and app-level functions
 */

function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Family Tree Keeper')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Single batched call on app load - returns all data needed to bootstrap the client
 */
function App_getInitialData() {
  try {
    Storage_initialize();
    var people = People_getAll();
    var relationships = Rel_getAll();
    var recentActivity = Audit_getRecent(10);

    return {
      success: true,
      data: {
        people: people.data || [],
        relationships: relationships.data || [],
        recentActivity: recentActivity.data || []
      }
    };
  } catch (e) {
    Logger.log('App_getInitialData error: ' + e.message);
    return { success: false, error: 'Failed to load app data: ' + e.message };
  }
}

/**
 * First-time initialization - creates folder structure and empty data files
 */
function App_initialize() {
  try {
    Storage_initialize();
    return { success: true, data: 'Initialized successfully' };
  } catch (e) {
    Logger.log('App_initialize error: ' + e.message);
    return { success: false, error: 'Initialization failed: ' + e.message };
  }
}

/**
 * Generate a unique ID with prefix
 */
function generateId(prefix) {
  return prefix + '_' + new Date().getTime() + '_' + Math.random().toString(36).substr(2, 4);
}

/**
 * Get current ISO timestamp
 */
function nowISO() {
  return new Date().toISOString();
}
