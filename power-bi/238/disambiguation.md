---
plane: PowerBI
spotultra_id: "238"
operation_id: GoalNotes_(Preview)_DeleteByID
capability: scorecards-goals/goal-notes/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 238 — GoalNotes_(Preview)_DeleteByID

## Commonly confused with

### PowerBI 237 — GoalNotes_(Preview)_Post

This adds a new note, the inverse of this delete.

Choose PowerBI 237 when: the goal is to add a brand-new note to a check-in.
Choose this operation when: the goal is to permanently remove an existing note by its ID.

### PowerBI 239 — GoalNotes_(Preview)_PatchByID

This modifies an existing note's content rather than removing it.

Choose PowerBI 239 when: the goal is to change the text of an existing note while keeping it on the check-in.
Choose this operation when: the goal is to remove the note from the check-in entirely.
