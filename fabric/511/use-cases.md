---
plane: Fabric
spotultra_id: "511"
operation_id: Items_GetNotebook
capability: notebook/notebook/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 511 — Items_GetNotebook

## 1. Confirming a notebook's current metadata

A tool that already tracks a notebook by its ID wants to confirm its current display name and description haven't changed since it was last checked. Getting the notebook by ID returns its current properties in one call.

## 2. Checking whether a notebook still exists

Before running a scheduled job that references a notebook by ID, a caller wants to confirm the notebook hasn't been deleted. Calling get notebook and checking for an `ItemNotFound` error answers that directly.

## 3. Reading a notebook's sensitivity label before further action

A governance process needs to know the sensitivity label applied to a specific, already-identified notebook before deciding whether it's allowed to proceed with a downstream operation. Getting the notebook's properties returns its `sensitivityLabel` for that check.
