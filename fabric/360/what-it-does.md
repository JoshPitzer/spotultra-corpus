---
plane: Fabric
spotultra_id: "360"
operation_id: ExternalDataSharesProvider_CreateExternalDataShare
capability: external-data-shares/external-data-shares/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new external data share for one or more paths inside a specified item, inviting a recipient in another Fabric tenant — a user (by user principal name) or a service principal (by principal ID and tenant ID) — to access that data. A valid path must start with "Files/" or "Tables/"; the root Files or Tables folder itself can't be shared, and up to 100 paths can be included in a single share. Creating the share sends an invitation to the named recipient, who must accept it before access becomes active. It is not a way to share an item with people in your own tenant: external data share links work only for users in other tenants, and sharing an item within the tenant is done in the Fabric portal.

## What it returns or changes

On success this creates a new external data share record in the tenant, in the "Pending" status until the recipient accepts. The response returns the new ExternalDataShare object — its ID, the shared paths, the creator principal, the recipient, its status, its expiration time, the workspace and item it belongs to, and the invitation URL the recipient uses to accept it — along with a Location header pointing to the new share. The request body's `recipient` field determines whether the invitation targets a user (by user principal name, with an optional recipient tenant ID) or a service principal (by principal ID and tenant ID).

## Who can call it and at what scope

Caller-scoped to the specified item: the effect is limited to the one item named in the request; it does not affect shares on other items. The caller must have *read* and *reshare* permissions on that item. The call requires either the generic Item.ExternalDataShare.All delegated scope or an item-type-specific scope such as Lakehouse.ExternalDataShare.All, and the tenant's *External data sharing* admin switch must be enabled for the calling principal. Both user identities and service principal/managed identities are supported.

## Limitations

Maximum 10 requests per minute. Only supported Fabric item types can be used as the source of an external data share, and a share holds at most 100 paths, each starting with "Files/" or "Tables/" and excluding the root folder itself.
