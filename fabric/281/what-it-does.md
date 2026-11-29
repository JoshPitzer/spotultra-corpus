---
plane: Fabric
spotultra_id: "281"
operation_id: Items_GetEventhouse
capability: eventhouse/eventhouse/get
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 281 — Items_GetEventhouse

## Operation

GET `/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full set of properties for a single eventhouse, identified by its item ID within a workspace. Rather than listing every eventhouse in the workspace, it targets exactly one already-known item and returns its current state, including its identity, description, and eventhouse-specific connection details.

## What it returns or changes

The response returns the eventhouse's item ID, display name, description, workspace ID, folder ID, item type, any applied tags, its default identity, and any sensitivity label. The eventhouse-specific properties include the `queryServiceUri` and `ingestionServiceUri` used to connect to its Kusto endpoints, the list of KQL database item IDs that belong to it, and its `minimumConsumptionUnits` setting. This is a read-only call — it does not modify tenant state.

## Who can call it and at what scope

The result is scoped to the single eventhouse named in the request, within the workspace named in the request — it is not a tenant-wide read. The caller must have *read* permissions for the eventhouse, and the request must carry the Eventhouse.Read.All, Eventhouse.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. The call fails with an ItemNotFound error if the requested eventhouse does not exist. None stated beyond rate limiting.
