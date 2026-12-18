---
plane: Fabric
spotultra_id: "337"
operation_id: Items_CreateGraphQuerySet
capability: graph/graph-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 337 — Items_CreateGraphQuerySet

## Operation

POST `/v1/workspaces/{workspaceId}/graphQuerySets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new graph queryset item in a specified Fabric workspace. A graph queryset holds one or more saved queries against a graph model, and this is how a new one is provisioned before anyone can run or edit its queries. The caller supplies a display name and, optionally, a description, a public definition (the actual query and graph content), and sensitivity label settings to apply to the new item.

Because provisioning can take time, this operation supports long-running operations: it can return the created item immediately, or accept the request and let the caller poll for completion. A graph queryset can be created with a public definition supplied inline in the request, in which case it comes into existence already populated with query content rather than empty.

## What it returns or changes

On synchronous success it returns the newly created GraphQuerySet, including its item ID, display name, description, item type, workspace ID, and sensitivity label. On a long-running response it instead returns a Location header and an operation ID that the caller uses to track completion and fetch the final result. The `definition` field, if supplied, seeds the new item's query and graph content immediately; the `sensitivityLabelSettings` field controls whether and how a sensitivity label is applied at creation time.

## Who can call it and at what scope

This is a write: it creates new tenant state (a new item) within the target workspace. Effects are scoped to that one workspace, not tenant-wide. The caller must hold the *contributor* workspace role. The required delegated scope is Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

The workspace must be on a supported Fabric capacity for creation to succeed. The operation supports long-running operations. A GraphQuerySet created without a definition has no content, and the service refuses to update its name or description (Fabric 340) until it is given a definition (Fabric 342). If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header.
