---
plane: PowerBI
spotultra_id: "238"
operation_id: GoalNotes_(Preview)_DeleteByID
capability: scorecards-goals/goal-notes/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 238 — GoalNotes_(Preview)_DeleteByID

## Use this when

- A note left on a check-in is no longer relevant or was added by mistake and should be removed.
- You want to remove outdated commentary from a goal's history without touching its recorded values.
- Sensitive or incorrect information was accidentally included in a note and needs to be taken out.
- You're cleaning up test or placeholder notes that were added while trying out the goal-notes feature.
