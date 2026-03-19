/**
 * RelationshipService.gs - CRUD operations for relationships
 */

/**
 * Get all relationships
 */
function Rel_getAll() {
  try {
    var data = Storage_readJSON('relationships.json');
    if (!data) {
      return { success: true, data: [] };
    }
    return { success: true, data: data.data };
  } catch (e) {
    Logger.log('Rel_getAll error: ' + e.message);
    return { success: false, error: 'Failed to load relationships: ' + e.message };
  }
}

/**
 * Add a new relationship
 * @param {Object} relData - Relationship data
 *   type: 'parent_child' | 'spouse'
 *   subtype: 'biological' | 'adoptive' | 'step' | 'guardian' | 'marriage' | 'partnership'
 *   personId1: parent or spouse1
 *   personId2: child or spouse2
 *   status: 'active' | 'divorced' | 'separated' | 'widowed'
 *   startDate, endDate
 */
function Rel_add(relData) {
  try {
    var peopleResult = Storage_readJSON('people.json');
    var relFile = Storage_readJSON('relationships.json');

    var allPeople = peopleResult ? peopleResult.data.filter(function(p) { return !p.isDeleted; }) : [];
    var allRels = relFile ? relFile.data : [];

    var validation = Validate_relationship(relData, allPeople, allRels);
    if (!validation.valid) {
      return { success: false, error: validation.errors.join('; ') };
    }

    if (!relFile) {
      relFile = { version: 1, lastModified: nowISO(), data: [] };
    }

    var role1, role2;
    if (relData.type === 'parent_child') {
      role1 = 'parent';
      role2 = 'child';
    } else {
      role1 = 'spouse';
      role2 = 'spouse';
    }

    var relationship = {
      id: generateId('r'),
      type: relData.type,
      subtype: relData.subtype,
      personId1: relData.personId1,
      personId2: relData.personId2,
      role1: role1,
      role2: role2,
      status: relData.status || 'active',
      startDate: relData.startDate || null,
      endDate: relData.endDate || null,
      createdAt: nowISO()
    };

    relFile.data.push(relationship);
    Storage_writeJSON('relationships.json', relFile);

    // Get person names for audit
    var name1 = '', name2 = '';
    allPeople.forEach(function(p) {
      if (p.id === relData.personId1) name1 = p.fullName;
      if (p.id === relData.personId2) name2 = p.fullName;
    });

    try {
      Audit_log('add_relationship', relationship.id, {
        type: relData.type,
        person1: name1,
        person2: name2
      });
    } catch (e) { /* non-critical */ }

    return { success: true, data: relationship };
  } catch (e) {
    Logger.log('Rel_add error: ' + e.message);
    return { success: false, error: 'Failed to add relationship: ' + e.message };
  }
}

/**
 * Remove a relationship (hard delete)
 */
function Rel_remove(relationshipId) {
  try {
    var relFile = Storage_readJSON('relationships.json');
    if (!relFile) {
      return { success: false, error: 'No relationships data found' };
    }

    var found = false;
    var removedRel = null;
    relFile.data = relFile.data.filter(function(r) {
      if (r.id === relationshipId) {
        found = true;
        removedRel = r;
        return false;
      }
      return true;
    });

    if (!found) {
      return { success: false, error: 'Relationship not found' };
    }

    Storage_writeJSON('relationships.json', relFile);

    try {
      Audit_log('remove_relationship', relationshipId, {
        type: removedRel.type,
        personId1: removedRel.personId1,
        personId2: removedRel.personId2
      });
    } catch (e) { /* non-critical */ }

    return { success: true, data: { id: relationshipId } };
  } catch (e) {
    Logger.log('Rel_remove error: ' + e.message);
    return { success: false, error: 'Failed to remove relationship: ' + e.message };
  }
}

/**
 * Get relationships for a specific person
 */
function Rel_getForPerson(personId) {
  try {
    var relFile = Storage_readJSON('relationships.json');
    if (!relFile) {
      return { success: true, data: [] };
    }

    var personRels = relFile.data.filter(function(r) {
      return r.personId1 === personId || r.personId2 === personId;
    });

    return { success: true, data: personRels };
  } catch (e) {
    Logger.log('Rel_getForPerson error: ' + e.message);
    return { success: false, error: 'Failed to load relationships: ' + e.message };
  }
}
