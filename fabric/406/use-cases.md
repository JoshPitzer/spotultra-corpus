---
plane: Fabric
spotultra_id: "406"
operation_id: Items_GetKQLQueryset
capability: kql/kql-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 406 — Items_GetKQLQueryset

## 1. Checking a specific queryset's current details

A person already has the id of a KQL queryset, perhaps saved from an earlier listing, and wants to see its current display name, description, and folder without pulling the whole workspace's list again. Getting the KQL queryset by id returns exactly that.

## 2. Confirming a queryset still exists before acting on it

Before updating or deleting a KQL queryset, a caller wants to confirm it still exists and hasn't already been removed. Fetching the item by id either returns its current properties or fails with `ItemNotFound`, giving a clear answer.

## 3. Verifying a sensitivity label was applied

After applying a sensitivity label to a KQL queryset, someone wants to confirm it took effect. Getting the KQL queryset by id shows its current `sensitivityLabel` field.
