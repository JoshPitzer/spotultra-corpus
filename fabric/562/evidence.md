---
plane: Fabric
spotultra_id: "562"
operation_id: Items_GetReflex
capability: reflexes/reflex/get
method: GET
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 562 — Items_GetReflex

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "562"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Returns properties of the specified Reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["get"].description`)
Required Delegated Scopes: Reflex.Read.All or Reflex.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/get-reflex

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes/{reflexId}`, with required path parameters `workspaceId` and `reflexId` (both uuid).
200 response schema is `Reflex`: `id`, `displayName`, `description`, `type` (`Reflex`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
The sample 200 response is a `Reflex` object carrying `displayName`, `description`, `type`, `workspaceId`, `id` and `sensitivityLabel.id`; of these only `type` is always present per the contract, and `id`, `workspaceId` and `sensitivityLabel.id` are uuid strings.
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `ItemNotFound` — the requested item was not found.

### https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction

A reflex holds all the information necessary to connect to data, monitor for conditions, and act — this operation returns that item's basic properties, distinct from the detailed definition (data sources, rules, actions) inside it.

## Upstream change

The spec copy was brought to `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes/{reflexId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
