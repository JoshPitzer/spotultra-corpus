---
plane: PowerBI
spotultra_id: "237"
operation_id: GoalNotes_(Preview)_Post
capability: scorecards-goals/goal-notes/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 237 — GoalNotes_(Preview)_Post

## Commonly confused with

### PowerBI 238 — GoalNotes_(Preview)_DeleteByID

This deletes an existing note rather than adding a new one.

Choose PowerBI 238 when: the goal is to permanently remove a note that already exists on a check-in.
Choose this operation when: the goal is to add a brand-new note to a check-in.

### PowerBI 239 — GoalNotes_(Preview)_PatchByID

This updates an existing note's text rather than adding a new one.

Choose PowerBI 239 when: the goal is to change the text of a note that already exists.
Choose this operation when: the goal is to add a note that doesn't exist yet.
