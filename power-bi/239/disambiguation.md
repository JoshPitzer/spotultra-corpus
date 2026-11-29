---
plane: PowerBI
spotultra_id: "239"
operation_id: GoalNotes_(Preview)_PatchByID
capability: scorecards-goals/goal-notes/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 239 — GoalNotes_(Preview)_PatchByID

## Commonly confused with

### PowerBI 237 — GoalNotes_(Preview)_Post

This creates a new note rather than editing an existing one.

Choose PowerBI 237 when: the goal is to add a note that doesn't exist yet.
Choose this operation when: the goal is to change the text of a note that already exists.

### PowerBI 238 — GoalNotes_(Preview)_DeleteByID

This permanently removes a note rather than editing it.

Choose PowerBI 238 when: the goal is to permanently remove an existing note.
Choose this operation when: the goal is to change an existing note's text while keeping it on the check-in.
