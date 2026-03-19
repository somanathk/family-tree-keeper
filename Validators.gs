/**
 * Validators.gs - Input validation for people and relationships
 */

/**
 * Validate a person object
 * Returns { valid: boolean, errors: string[] }
 */
function Validate_person(person) {
  var errors = [];

  if (!person) {
    return { valid: false, errors: ['Person data is required'] };
  }

  // Required fields
  if (!person.fullName || person.fullName.trim().length === 0) {
    errors.push('Full name is required');
  } else if (person.fullName.trim().length > 100) {
    errors.push('Full name must be 100 characters or less');
  }

  // Gender validation
  var validGenders = ['male', 'female', 'other', 'unknown'];
  if (person.gender && validGenders.indexOf(person.gender) === -1) {
    errors.push('Gender must be one of: ' + validGenders.join(', '));
  }

  // Date validation
  if (person.dateOfBirth && !Validate_dateFormat(person.dateOfBirth)) {
    errors.push('Date of birth must be in YYYY, YYYY-MM, or YYYY-MM-DD format');
  }

  if (person.dateOfDeath && !Validate_dateFormat(person.dateOfDeath)) {
    errors.push('Date of death must be in YYYY, YYYY-MM, or YYYY-MM-DD format');
  }

  // Death date requires deceased status
  if (person.dateOfDeath && person.isLiving) {
    errors.push('A living person cannot have a date of death');
  }

  // Birth before death
  if (person.dateOfBirth && person.dateOfDeath) {
    if (person.dateOfBirth > person.dateOfDeath) {
      errors.push('Date of birth must be before date of death');
    }
  }

  // Tags validation
  if (person.tags && !Array.isArray(person.tags)) {
    errors.push('Tags must be an array');
  }

  // Preferred name length
  if (person.preferredName && person.preferredName.length > 50) {
    errors.push('Preferred name must be 50 characters or less');
  }

  // Notes length
  if (person.notes && person.notes.length > 5000) {
    errors.push('Notes must be 5000 characters or less');
  }

  return { valid: errors.length === 0, errors: errors };
}

/**
 * Validate date format: YYYY, YYYY-MM, or YYYY-MM-DD
 */
function Validate_dateFormat(dateStr) {
  if (!dateStr) return true;
  return /^\d{4}(-\d{2}(-\d{2})?)?$/.test(dateStr);
}

/**
 * Validate a relationship object
 * Returns { valid: boolean, errors: string[] }
 */
function Validate_relationship(rel, allPeople, allRelationships) {
  var errors = [];

  if (!rel) {
    return { valid: false, errors: ['Relationship data is required'] };
  }

  // Required fields
  var validTypes = ['parent_child', 'spouse'];
  if (!rel.type || validTypes.indexOf(rel.type) === -1) {
    errors.push('Relationship type must be one of: ' + validTypes.join(', '));
  }

  var validSubtypes = ['biological', 'adoptive', 'step', 'guardian', 'marriage', 'partnership'];
  if (!rel.subtype || validSubtypes.indexOf(rel.subtype) === -1) {
    errors.push('Relationship subtype must be one of: ' + validSubtypes.join(', '));
  }

  if (!rel.personId1) {
    errors.push('First person is required');
  }
  if (!rel.personId2) {
    errors.push('Second person is required');
  }

  // Self-reference check
  if (rel.personId1 && rel.personId2 && rel.personId1 === rel.personId2) {
    errors.push('A person cannot have a relationship with themselves');
  }

  // Check people exist
  if (allPeople) {
    var peopleMap = {};
    allPeople.forEach(function(p) { peopleMap[p.id] = p; });

    if (rel.personId1 && !peopleMap[rel.personId1]) {
      errors.push('Person 1 not found');
    }
    if (rel.personId2 && !peopleMap[rel.personId2]) {
      errors.push('Person 2 not found');
    }
  }

  // Duplicate check
  if (allRelationships && rel.personId1 && rel.personId2) {
    var isDuplicate = allRelationships.some(function(existing) {
      if (rel.id && existing.id === rel.id) return false; // Skip self when editing
      return existing.type === rel.type &&
        ((existing.personId1 === rel.personId1 && existing.personId2 === rel.personId2) ||
         (existing.personId1 === rel.personId2 && existing.personId2 === rel.personId1));
    });
    if (isDuplicate) {
      errors.push('This relationship already exists');
    }
  }

  // Cycle detection for parent_child
  if (rel.type === 'parent_child' && allRelationships && errors.length === 0) {
    var cycleError = Validate_checkAncestorCycle_(rel.personId1, rel.personId2, allRelationships);
    if (cycleError) {
      errors.push(cycleError);
    }
  }

  // Status validation for spouse relationships
  if (rel.type === 'spouse') {
    var validStatuses = ['active', 'divorced', 'separated', 'widowed'];
    if (rel.status && validStatuses.indexOf(rel.status) === -1) {
      errors.push('Status must be one of: ' + validStatuses.join(', '));
    }
  }

  // Date validation
  if (rel.startDate && !Validate_dateFormat(rel.startDate)) {
    errors.push('Start date format is invalid');
  }
  if (rel.endDate && !Validate_dateFormat(rel.endDate)) {
    errors.push('End date format is invalid');
  }

  return { valid: errors.length === 0, errors: errors };
}

/**
 * Check if adding parentId as parent of childId would create a cycle
 * (i.e., childId is already an ancestor of parentId)
 */
function Validate_checkAncestorCycle_(parentId, childId, relationships) {
  // BFS upward from parentId - if we reach childId, it would create a cycle
  var visited = {};
  var queue = [parentId];
  visited[parentId] = true;

  while (queue.length > 0) {
    var current = queue.shift();
    if (current === childId) {
      return 'Adding this relationship would create a circular ancestry';
    }

    // Find parents of current
    relationships.forEach(function(r) {
      if (r.type === 'parent_child' && r.personId2 === current && !visited[r.personId1]) {
        visited[r.personId1] = true;
        queue.push(r.personId1);
      }
    });
  }

  return null;
}
