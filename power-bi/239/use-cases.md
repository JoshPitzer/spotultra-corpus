---
plane: PowerBI
spotultra_id: "239"
operation_id: GoalNotes_(Preview)_PatchByID
capability: scorecards-goals/goal-notes/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 239 — GoalNotes_(Preview)_PatchByID

## 1. Fixing a typo in an existing note

Someone spots a spelling mistake in a note already attached to a check-in. Patching the note by its ID corrects the text without removing and recreating the note.

## 2. Revising a note after learning new information

A note originally explained a dip in a goal's value as a data issue, but the real cause later turns out to be something else. Patching the note's text updates the explanation to stay accurate.

## 3. Expanding a brief note with more detail

A note was written quickly with minimal detail and now needs more context for future reviewers. Patching the note's `body` replaces the short text with a fuller explanation.
