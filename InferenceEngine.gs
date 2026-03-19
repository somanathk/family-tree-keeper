/**
 * InferenceEngine.gs - Relationship inference, BFS path finding, kinship labeling
 */

/**
 * Find how person A is related to person B
 * Returns kinship label, explanation, and path
 */
function Infer_findRelationship(personIdA, personIdB) {
  try {
    if (personIdA === personIdB) {
      return { success: true, data: { label: 'Same Person', explanation: 'These are the same person.', path: [] } };
    }

    var peopleData = Storage_readJSON('people.json');
    var relData = Storage_readJSON('relationships.json');

    if (!peopleData || !relData) {
      return { success: false, error: 'Data not available' };
    }

    var people = {};
    peopleData.data.filter(function(p) { return !p.isDeleted; }).forEach(function(p) {
      people[p.id] = p;
    });
    var relationships = relData.data;

    if (!people[personIdA] || !people[personIdB]) {
      return { success: false, error: 'One or both people not found' };
    }

    // Build adjacency list
    var adj = Infer_buildAdjacency_(relationships);

    // BFS to find shortest path
    var pathResult = Infer_bfsPath_(personIdA, personIdB, adj);

    if (!pathResult) {
      return {
        success: true,
        data: {
          label: 'No Known Relationship',
          explanation: 'No known relationship path between ' + people[personIdA].fullName + ' and ' + people[personIdB].fullName + '.',
          path: [],
          found: false
        }
      };
    }

    // Analyze path to determine kinship
    var kinship = Infer_analyzeKinship_(pathResult.path, pathResult.edges, people, relationships);

    // Build path data for visualization
    var pathNodes = pathResult.path.map(function(id) {
      return { id: id, name: people[id].fullName, gender: people[id].gender };
    });

    return {
      success: true,
      data: {
        label: kinship.label,
        explanation: kinship.explanation,
        path: pathNodes,
        edges: pathResult.edges,
        found: true
      }
    };
  } catch (e) {
    Logger.log('Infer_findRelationship error: ' + e.message);
    return { success: false, error: 'Failed to find relationship: ' + e.message };
  }
}

/**
 * Build adjacency list from relationships
 */
function Infer_buildAdjacency_(relationships) {
  var adj = {};

  relationships.forEach(function(rel) {
    if (!adj[rel.personId1]) adj[rel.personId1] = [];
    if (!adj[rel.personId2]) adj[rel.personId2] = [];

    adj[rel.personId1].push({
      target: rel.personId2,
      rel: rel,
      direction: 'forward' // personId1 -> personId2
    });

    adj[rel.personId2].push({
      target: rel.personId1,
      rel: rel,
      direction: 'reverse' // personId2 -> personId1
    });
  });

  return adj;
}

/**
 * BFS to find shortest path between two people
 */
function Infer_bfsPath_(startId, endId, adj) {
  var visited = {};
  var queue = [{ id: startId, path: [startId], edges: [] }];
  visited[startId] = true;

  while (queue.length > 0) {
    var current = queue.shift();

    if (current.id === endId) {
      return { path: current.path, edges: current.edges };
    }

    var neighbors = adj[current.id] || [];
    for (var i = 0; i < neighbors.length; i++) {
      var neighbor = neighbors[i];
      if (!visited[neighbor.target]) {
        visited[neighbor.target] = true;
        queue.push({
          id: neighbor.target,
          path: current.path.concat([neighbor.target]),
          edges: current.edges.concat([{
            rel: neighbor.rel,
            direction: neighbor.direction,
            from: current.id,
            to: neighbor.target
          }])
        });
      }
    }
  }

  return null;
}

/**
 * Analyze a path to determine kinship label
 */
function Infer_analyzeKinship_(path, edges, people, relationships) {
  var personA = people[path[0]];
  var personB = people[path[path.length - 1]];

  // Count ups (toward ancestors) and downs (toward descendants) from A's perspective
  var ups = 0;
  var downs = 0;
  var spouseSteps = 0;
  var lineage = []; // track the traversal

  for (var i = 0; i < edges.length; i++) {
    var edge = edges[i];
    var rel = edge.rel;

    if (rel.type === 'parent_child') {
      if ((edge.direction === 'forward' && rel.role1 === 'parent') ||
          (edge.direction === 'reverse' && rel.role2 === 'parent')) {
        // Moving from parent to child = going down
        if (edge.direction === 'forward') {
          downs++;
          lineage.push({ type: 'down', from: edge.from, to: edge.to });
        } else {
          ups++;
          lineage.push({ type: 'up', from: edge.from, to: edge.to });
        }
      } else {
        // Moving from child to parent = going up
        if (edge.direction === 'forward') {
          ups++;
          lineage.push({ type: 'up', from: edge.from, to: edge.to });
        } else {
          downs++;
          lineage.push({ type: 'down', from: edge.from, to: edge.to });
        }
      }
    } else if (rel.type === 'spouse') {
      spouseSteps++;
      lineage.push({ type: 'spouse', from: edge.from, to: edge.to });
    }
  }

  var label = Infer_getKinshipLabel_(ups, downs, spouseSteps, personA, personB, people, lineage, edges);
  var explanation = Infer_generateExplanation_(path, edges, people, label, lineage);

  return { label: label, explanation: explanation };
}

/**
 * Determine kinship label based on ups/downs/spouse steps
 */
function Infer_getKinshipLabel_(ups, downs, spouseSteps, personA, personB, people, lineage, edges) {
  var genderB = personB.gender;
  var genderA = personA.gender;

  // Determine maternal/paternal context
  var sidePrefix = Infer_getSidePrefix_(lineage, people, edges);

  // Direct parent-child
  if (ups === 0 && downs === 1 && spouseSteps === 0) {
    return genderA === 'female' ? 'Mother' : (genderA === 'male' ? 'Father' : 'Parent');
  }
  if (ups === 1 && downs === 0 && spouseSteps === 0) {
    return genderA === 'female' ? 'Daughter' : (genderA === 'male' ? 'Son' : 'Child');
  }

  // Grandparent/grandchild
  if (ups === 0 && downs === 2 && spouseSteps === 0) {
    var base = genderA === 'female' ? 'Grandmother' : (genderA === 'male' ? 'Grandfather' : 'Grandparent');
    return sidePrefix ? sidePrefix + ' ' + base : base;
  }
  if (ups === 2 && downs === 0 && spouseSteps === 0) {
    return genderA === 'female' ? 'Granddaughter' : (genderA === 'male' ? 'Grandson' : 'Grandchild');
  }

  // Great-grandparent/great-grandchild
  if (ups === 0 && downs >= 3 && spouseSteps === 0) {
    var greats = downs - 2;
    var prefix = '';
    for (var i = 0; i < greats; i++) prefix += 'Great-';
    var base = genderA === 'female' ? 'Grandmother' : (genderA === 'male' ? 'Grandfather' : 'Grandparent');
    return prefix + base;
  }
  if (ups >= 3 && downs === 0 && spouseSteps === 0) {
    var greats = ups - 2;
    var prefix = '';
    for (var i = 0; i < greats; i++) prefix += 'Great-';
    var base = genderA === 'female' ? 'Granddaughter' : (genderA === 'male' ? 'Grandson' : 'Grandchild');
    return prefix + base;
  }

  // Siblings (same parents: up 1, down 1)
  if (ups === 1 && downs === 1 && spouseSteps === 0) {
    return genderA === 'female' ? 'Sister' : (genderA === 'male' ? 'Brother' : 'Sibling');
  }

  // Uncle/Aunt (up 1, down 2 or up 2, down 1)
  if (ups === 1 && downs === 2 && spouseSteps === 0) {
    var base = genderA === 'female' ? 'Aunt' : (genderA === 'male' ? 'Uncle' : 'Parent\'s Sibling');
    return sidePrefix ? base + ' (' + sidePrefix + ')' : base;
  }
  if (ups === 2 && downs === 1 && spouseSteps === 0) {
    return genderA === 'female' ? 'Niece' : (genderA === 'male' ? 'Nephew' : 'Sibling\'s Child');
  }

  // Cousins
  if (ups > 0 && downs > 0 && spouseSteps === 0) {
    var minGen = Math.min(ups, downs);
    var diff = Math.abs(ups - downs);

    if (diff === 0) {
      var cousinNum = minGen - 1;
      if (cousinNum === 1) return sidePrefix ? 'First Cousin (' + sidePrefix + ')' : 'First Cousin';
      if (cousinNum === 2) return 'Second Cousin';
      if (cousinNum === 3) return 'Third Cousin';
      return cousinNum + 'th Cousin';
    } else {
      var cousinNum = minGen - 1;
      var removed = diff;
      if (cousinNum === 0) {
        // This is actually uncle/great-uncle territory
        if (ups < downs) {
          var greats = downs - ups - 1;
          var prefix = '';
          for (var i = 0; i < greats; i++) prefix += 'Great-';
          return genderA === 'female' ? prefix + 'Aunt' : (genderA === 'male' ? prefix + 'Uncle' : prefix + 'Parent\'s Sibling');
        } else {
          var greats = ups - downs - 1;
          var prefix = '';
          for (var i = 0; i < greats; i++) prefix += 'Great-';
          return genderA === 'female' ? prefix + 'Niece' : (genderA === 'male' ? prefix + 'Nephew' : prefix + 'Sibling\'s Child');
        }
      }
      var ordinal = cousinNum === 1 ? 'First' : cousinNum === 2 ? 'Second' : cousinNum === 3 ? 'Third' : cousinNum + 'th';
      return ordinal + ' Cousin ' + removed + 'x Removed';
    }
  }

  // Spouse
  if (spouseSteps === 1 && ups === 0 && downs === 0) {
    return genderA === 'female' ? 'Wife' : (genderA === 'male' ? 'Husband' : 'Spouse');
  }

  // In-law relationships (involves a spouse step)
  if (spouseSteps > 0) {
    if (ups === 0 && downs === 1 && spouseSteps === 1) {
      return genderA === 'female' ? 'Mother-in-Law' : (genderA === 'male' ? 'Father-in-Law' : 'Parent-in-Law');
    }
    if (ups === 1 && downs === 0 && spouseSteps === 1) {
      return genderA === 'female' ? 'Daughter-in-Law' : (genderA === 'male' ? 'Son-in-Law' : 'Child-in-Law');
    }
    if (ups === 1 && downs === 1 && spouseSteps === 1) {
      return genderA === 'female' ? 'Sister-in-Law' : (genderA === 'male' ? 'Brother-in-Law' : 'Sibling-in-Law');
    }
    return 'Related by Marriage';
  }

  return 'Related';
}

/**
 * Determine if the relationship is through maternal or paternal side
 */
function Infer_getSidePrefix_(lineage, people, edges) {
  // Look at the first 'up' traversal from person B's perspective to determine side
  for (var i = lineage.length - 1; i >= 0; i--) {
    if (lineage[i].type === 'up') {
      var parentId = lineage[i].to;
      var parent = people[parentId];
      if (parent) {
        if (parent.gender === 'male') return 'Paternal';
        if (parent.gender === 'female') return 'Maternal';
      }
      break;
    }
  }
  return '';
}

/**
 * Generate plain-English explanation of the relationship
 */
function Infer_generateExplanation_(path, edges, people, label, lineage) {
  var nameA = people[path[0]].fullName;
  var nameB = people[path[path.length - 1]].fullName;

  if (path.length === 2) {
    var rel = edges[0].rel;
    if (rel.type === 'parent_child') {
      if (edges[0].direction === 'forward') {
        return nameA + ' is ' + nameB + '\'s ' + label.toLowerCase() + '.';
      } else {
        return nameA + ' is ' + nameB + '\'s ' + label.toLowerCase() + '.';
      }
    } else {
      return nameA + ' is ' + nameB + '\'s ' + label.toLowerCase() + '.';
    }
  }

  // Build step-by-step explanation
  var steps = [];
  for (var i = 0; i < edges.length; i++) {
    var edge = edges[i];
    var fromName = people[edge.from].fullName;
    var toName = people[edge.to].fullName;

    if (edge.rel.type === 'parent_child') {
      if (edge.rel.personId1 === edge.from) {
        steps.push(fromName + ' is the parent of ' + toName);
      } else {
        steps.push(fromName + ' is the child of ' + toName);
      }
    } else if (edge.rel.type === 'spouse') {
      steps.push(fromName + ' is the spouse of ' + toName);
    }
  }

  return nameA + ' is ' + nameB + '\'s ' + label.toLowerCase() + ' because ' + steps.join(', and ') + '.';
}
