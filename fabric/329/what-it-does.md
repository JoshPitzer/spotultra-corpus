---
plane: Fabric
spotultra_id: "329"
operation_id: Items_ListGraphQLApis
capability: graphql-api/graphql-api/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 329 — Items_ListGraphQLApis

## Operation

GET `/v1/workspaces/{workspaceId}/graphQLApis` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of API for GraphQL items in the specified workspace. Given a workspace ID, it returns each GraphQL API item's ID, display name, description, item type, workspace ID, and — when present — its folder ID, tags, default identity, and sensitivity label.

By default the listing covers the workspace's folder and every nested folder within it, because the `recursive` parameter defaults to true. Setting `recursive` to false limits the results to a single folder, and `rootFolderId` can narrow the scope to a specific folder rather than the whole workspace.

The call supports pagination. When a workspace holds more GraphQL API items than fit in a single response, the response includes a continuation token (and a continuation URI) that can be passed back on a follow-up call to retrieve the next page of results.

## What it returns or changes

Returns a GraphQLApis object containing a `value` array of GraphQLApi items, each with id, displayName, description, type, and workspaceId, plus folderId, tags, defaultIdentity, and sensitivityLabel when set. When more results remain, the response also carries a continuationToken and continuationUri. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

Results are caller-scoped to the target workspace, not tenant-wide: the caller must hold at least the *viewer* workspace role on that workspace to see its GraphQL API items. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The service may return 429 Too Many Requests if the rate limit is exceeded, with a `Retry-After` header indicating the wait. The error code InvalidItemType can occur for an invalid item type. No plan or preview restrictions are stated.
