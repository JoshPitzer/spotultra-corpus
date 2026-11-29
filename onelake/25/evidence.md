---
plane: OneLake
spotultra_id: "25"
operation_id: Blob_SetImmutabilityPolicy
capability: onelake/storage-blob/set-blob-immutability-policy
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 25 — Blob_SetImmutabilityPolicy

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-a3136fee3981.json` — the operation located by `"x-spotultra-spotultra-id": "25"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=immutabilityPolicies|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_SetImmutabilityPolicy`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- onelake-diagnostics-overview.html separately documents a Fabric-plane, workspace-level immutability control -- `OneLakeSettings_ModifyImmutabilityPolicy` (`POST /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy`, present in the local corpus at `tools/sources/authoring/onelake/actions/settings.json`, plane Fabric, host api.fabric.microsoft.com) -- described as configuring 'a retention period specifically for diagnostic logs within a workspace.' This is a distinct, narrower, workspace-wide default-policy control, not this per-blob wire operation; the two are not the same operation and this finding does not merge them (see 'aliases/non-substitutes considered' below).

## Application-owned decisions

- Durable allocation `onelake/25`.
- Slug `storage-blob-set-blob-immutability-policy`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
