---
plane: Fabric
spotultra_id: "106"
operation_id: Workspaces_ListWorkspaces
capability: workspaces-folders/workspaces/list
method: GET
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 106 — Workspaces_ListWorkspaces

## Operation

GET `/v1/workspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Fabric workspaces that the calling principal can access. A workspace can be the caller's personal workspace ("My workspace"), a standard team workspace used to hold Fabric items, or an admin monitoring workspace that contains reports such as audit and usage-and-adoption reports.

The list can be narrowed with an optional `roles` parameter that filters to workspaces where the caller holds one or more specific workspace roles (for example Admin, Member, Contributor, or Viewer); if the parameter is omitted, every accessible workspace is returned regardless of role. Because the result set can be large, the operation supports pagination through a continuation token.

An optional `preferWorkspaceSpecificEndpoints` flag can be set to have each returned workspace include its own workspace-specific API endpoint URL, which supports API access over private links.

## What it returns or changes

Each returned workspace includes its id, display name, description, and type (Personal, Workspace, or AdminWorkspace). Depending on the workspace, the entry may also include the capacity it is assigned to, the domain it is assigned to, applied tags, the capacity's region, and — when requested — a workspace-specific API endpoint. When more results remain, the response carries a continuation token and continuation URI for retrieving the next page. The `roles` parameter changes which workspaces are included by filtering on the caller's role in each workspace; `preferWorkspaceSpecificEndpoints` changes whether the private-link-capable endpoint is included per workspace.

## Who can call it and at what scope

Results are scoped to the calling principal: only the workspaces that principal can access are returned, not every workspace in the tenant. The caller needs the delegated scope Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Large result sets are paginated via `continuationToken`/`continuationUri`.
