---
plane: Fabric
spotultra_id: "113"
operation_id: Workspaces_GetWorkspace
capability: workspaces-folders/workspaces/get
method: GET
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 113 — Workspaces_GetWorkspace

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "113"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

"Returns specified workspace information." (`paths["/v1/workspaces/{workspaceId}"]["get"].summary`)
Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}"]["get"].description`)
`workspaceId` (path, required, string uuid): "The workspace ID." (`paths["/v1/workspaces/{workspaceId}"]["get"].parameters[0].description`)
`preferWorkspaceSpecificEndpoints` (query, boolean, optional): "A setting that controls whether to include workspace-specific or general public endpoints for API and OneLake access. True - Include workspace-specific endpoints for API and OneLake access, False - Include general public endpoints for OneLake access." (`paths["/v1/workspaces/{workspaceId}"]["get"].parameters[1].description`)
Responses: 200 OK returns a `WorkspaceInfo` object ("Request completed successfully." (`paths["/v1/workspaces/{workspaceId}"]["get"].responses["200"].description`)); 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header indicating, in seconds, how long the client must wait before retrying; other status codes return `ErrorResponse` with common error codes such as `UnknownError`.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-workspace

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}`, with an optional `preferWorkspaceSpecificEndpoints` query parameter.
`WorkspaceInfo` fields: `id` (workspace ID), `displayName` (workspace display name), `description` (workspace description), `type` (`WorkspaceType`: Personal, Workspace, or AdminWorkspace), `capacityId` (ID of the assigned capacity), `capacityRegion` (region of the assigned capacity), `capacityAssignmentProgress` (Completed, Failed, or InProgress), `domainId` (ID of the assigned domain), `workspaceIdentity` (applicationId and servicePrincipalId), `oneLakeEndpoints` (blobEndpoint and dfsEndpoint), `apiEndpoint` (workspace-specific API endpoint, returned only when `preferWorkspaceSpecificEndpoints` is enabled), and `tags` (list of applied tags with id and displayName).
Sample request: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}` returns a 200 response with a single workspace object carrying `id`, `displayName`, `description`, `type`, `domainId`, `capacityId`, `capacityAssignmentProgress`, `workspaceIdentity`, `capacityRegion`, `oneLakeEndpoints`, and `tags`; the contract marks only `id` (a uuid string), `displayName` and `description` (strings) as always present, and every other member as optional.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+workspaceIdentity.identityReference.referenceType]`
- `response.variants[200].members[+workspaceIdentity.identityReference.itemId]`
- `response.variants[200].members[+workspaceIdentity.identityReference.workspaceId]`
- `response.variants[200].members[+workspaceIdentity.identityReference.variableReference]`
- `response.variants[200].discriminators`
