/**
 * PeopleService.gs - CRUD operations for people
 */

/**
 * Get all non-deleted people
 */
function People_getAll() {
  try {
    var data = Storage_readJSON('people.json');
    if (!data) {
      return { success: true, data: [] };
    }
    var activePeople = data.data.filter(function(p) { return !p.isDeleted; });
    return { success: true, data: activePeople };
  } catch (e) {
    Logger.log('People_getAll error: ' + e.message);
    return { success: false, error: 'Failed to load people: ' + e.message };
  }
}

/**
 * Add a new person
 */
function People_add(personData) {
  try {
    var validation = Validate_person(personData);
    if (!validation.valid) {
      return { success: false, error: validation.errors.join('; ') };
    }

    var data = Storage_readJSON('people.json');
    if (!data) {
      data = { version: 1, lastModified: nowISO(), data: [] };
    }

    var person = {
      id: generateId('p'),
      fullName: personData.fullName.trim(),
      preferredName: (personData.preferredName || '').trim(),
      gender: personData.gender || 'unknown',
      dateOfBirth: personData.dateOfBirth || null,
      dateOfDeath: personData.dateOfDeath || null,
      isLiving: personData.isLiving !== false,
      placeOfBirth: (personData.placeOfBirth || '').trim(),
      notes: (personData.notes || '').trim(),
      photoFileId: null,
      tags: personData.tags || [],
      isDeleted: false,
      createdAt: nowISO(),
      updatedAt: nowISO()
    };

    data.data.push(person);
    Storage_writeJSON('people.json', data);

    // Audit log
    try {
      Audit_log('add_person', person.id, { name: person.fullName });
    } catch (e) { /* non-critical */ }

    return { success: true, data: person };
  } catch (e) {
    Logger.log('People_add error: ' + e.message);
    return { success: false, error: 'Failed to add person: ' + e.message };
  }
}

/**
 * Update an existing person
 */
function People_update(personId, updates) {
  try {
    var validation = Validate_person(updates);
    if (!validation.valid) {
      return { success: false, error: validation.errors.join('; ') };
    }

    var data = Storage_readJSON('people.json');
    if (!data) {
      return { success: false, error: 'No data found' };
    }

    var index = -1;
    for (var i = 0; i < data.data.length; i++) {
      if (data.data[i].id === personId && !data.data[i].isDeleted) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      return { success: false, error: 'Person not found' };
    }

    var person = data.data[index];
    person.fullName = updates.fullName.trim();
    person.preferredName = (updates.preferredName || '').trim();
    person.gender = updates.gender || person.gender;
    person.dateOfBirth = updates.dateOfBirth || person.dateOfBirth;
    person.dateOfDeath = updates.dateOfDeath || null;
    person.isLiving = updates.isLiving !== false;
    person.placeOfBirth = (updates.placeOfBirth || '').trim();
    person.notes = (updates.notes || '').trim();
    person.tags = updates.tags || person.tags;
    person.updatedAt = nowISO();

    data.data[index] = person;
    Storage_writeJSON('people.json', data);

    try {
      Audit_log('update_person', person.id, { name: person.fullName });
    } catch (e) { /* non-critical */ }

    return { success: true, data: person };
  } catch (e) {
    Logger.log('People_update error: ' + e.message);
    return { success: false, error: 'Failed to update person: ' + e.message };
  }
}

/**
 * Soft-delete a person
 */
function People_delete(personId) {
  try {
    var data = Storage_readJSON('people.json');
    if (!data) {
      return { success: false, error: 'No data found' };
    }

    var person = null;
    for (var i = 0; i < data.data.length; i++) {
      if (data.data[i].id === personId) {
        data.data[i].isDeleted = true;
        data.data[i].updatedAt = nowISO();
        person = data.data[i];
        break;
      }
    }

    if (!person) {
      return { success: false, error: 'Person not found' };
    }

    Storage_writeJSON('people.json', data);

    // Also remove relationships involving this person
    try {
      var relData = Storage_readJSON('relationships.json');
      if (relData && relData.data) {
        relData.data = relData.data.filter(function(r) {
          return r.personId1 !== personId && r.personId2 !== personId;
        });
        Storage_writeJSON('relationships.json', relData);
      }
    } catch (e) {
      Logger.log('Failed to clean up relationships: ' + e.message);
    }

    try {
      Audit_log('delete_person', personId, { name: person.fullName });
    } catch (e) { /* non-critical */ }

    return { success: true, data: { id: personId } };
  } catch (e) {
    Logger.log('People_delete error: ' + e.message);
    return { success: false, error: 'Failed to delete person: ' + e.message };
  }
}

/**
 * Upload a photo for a person
 */
function People_uploadPhoto(formData) {
  try {
    var blob = formData.photo;
    var personId = formData.personId;

    if (!blob || !personId) {
      return { success: false, error: 'Photo and person ID are required' };
    }

    // Check file size (2MB max)
    if (blob.getBytes().length > 2 * 1024 * 1024) {
      return { success: false, error: 'Photo must be 2MB or less' };
    }

    var fileId = Storage_uploadPhoto(blob, personId);

    // Update person record
    var data = Storage_readJSON('people.json');
    for (var i = 0; i < data.data.length; i++) {
      if (data.data[i].id === personId) {
        data.data[i].photoFileId = fileId;
        data.data[i].updatedAt = nowISO();
        break;
      }
    }
    Storage_writeJSON('people.json', data);

    return { success: true, data: { fileId: fileId } };
  } catch (e) {
    Logger.log('People_uploadPhoto error: ' + e.message);
    return { success: false, error: 'Failed to upload photo: ' + e.message };
  }
}

/**
 * Get photo URL for a person
 */
function People_getPhotoUrl(fileId) {
  return { success: true, data: Storage_getPhotoUrl(fileId) };
}
