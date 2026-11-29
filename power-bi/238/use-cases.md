---
plane: PowerBI
spotultra_id: "238"
operation_id: GoalNotes_(Preview)_DeleteByID
capability: scorecards-goals/goal-notes/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 238 — GoalNotes_(Preview)_DeleteByID

## 1. Removing a note added by mistake

Someone attaches a note to the wrong check-in by accident. Deleting that specific note by its ID removes it without affecting the check-in's recorded value or any other notes on it.

## 2. Taking down outdated commentary

A note explaining a past issue is no longer relevant now that the situation has been resolved and the explanation could be misleading if left in place. Deleting the note by its ID clears it from the check-in's history.

## 3. Removing a note containing incorrect information

A note was written with an inaccurate explanation for a goal's value on a given day. Deleting that note by its ID removes the incorrect commentary so it can be replaced or simply left out.
