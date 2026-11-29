---
plane: Fabric
spotultra_id: "281"
operation_id: Items_GetEventhouse
capability: eventhouse/eventhouse/get
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 281 — Items_GetEventhouse

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "281"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Returns properties of the specified eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["get"].description`)
Required Delegated Scopes: Eventhouse.Read.All or Eventhouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/get-eventhouse

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}`.
200 OK returns the `Eventhouse` object: item ID, display name, description, workspace ID, folder ID, item type, tags, default identity, sensitivity label, and eventhouse properties (`queryServiceUri`, `ingestionServiceUri`, `databasesItemIds`, `minimumConsumptionUnits`).
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Common error code: ItemNotFound - The requested item was not found.

## Upstream change

The spec copy was brought to `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses/{eventhouseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
