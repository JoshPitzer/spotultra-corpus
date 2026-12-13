---
plane: Fabric
spotultra_id: "879"
operation_id: Policies_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 879 — Policies_List_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the policies of a Share, such as its expiration policy, with the IDs needed to update or remove them; the share's assets are listed by fabric/877 and its recipients by fabric/878.

## What it returns or changes

A read. The 200 response has a `value` array of policies, each with `id` (assigned by the service) and `type`; the only type today is `ShareExpiration`, whose `properties.expirationDateTime` is the UTC time at which the share expires. Results are paged: pass the returned `continuationToken` (or follow `continuationUri`) to get the next page. Errors: `InvalidItemType` (the item is not a share) and `ItemNotFound` (no such share).

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read permission on the share. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. `ShareExpiration` is the only policy type defined; others may be added.
