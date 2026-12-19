---
plane: OneLake
spotultra_id: "12"
operation_id: Service_GetUserDelegationKey
capability: onelake/storage-blob/get-user-delegation-key
method: POST
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 12 — Service_GetUserDelegationKey

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-post-ceb06d0a6404.json` — the operation located by `"x-spotultra-spotultra-id": "12"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|POST|/|comp=userdelegationkey&restype=service|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Service_GetUserDelegationKey`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- OneLake caps the key's lifetime at 60 minutes; see Live verification.
- SAS built from this key is a user-delegation SAS only; OneLake does not support account SAS or Shared Key.
- A OneLake SAS 'can grant access to files and folders within data items only,' not management operations such as creating/deleting workspaces or items.
- sp=o (Ownership) and sp=p (Permissions) SAS permission letters are explicitly unsupported in OneLake.
- Calling this operation from a Fabric workload (e.g. a Python notebook) requires the regional OneLake endpoint; the general endpoint is documented as returning 200 Healthy instead of the delegation key in that context (preserved as stated, not independently verified).
- Token audience: Storage only; Shared Key auth is unavailable.

## Application-owned decisions

- Durable allocation `onelake/12`.
- Slug `storage-blob-get-user-delegation-key`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
- Source and derived carry `effect: read`: this POST is a non-mutating read.

## Live verification

Called on 2026-12-12 with a user token for the Storage audience and `x-ms-version` `2026-06-06`, on `api.onelake.fabric.microsoft.com`:

- With `Start` at the time of the request and `Expiry` 50 minutes ahead, `POST /?restype=service&comp=userdelegationkey` answered `200` with a key (`SignedOid` and `Value` present).
- With the same `Start` and `Expiry` two days ahead, it answered `400`: the JSON body's error code was `BadRequest` with the message "User Delegation Key expiry can not be greater than 60 minutes", and the `x-ms-error-code` header was `InternalError`.

Whether OneLake measures the 60 minutes from `Start` or from the time of the request was not tested. The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.

## Live action validation

Fresh isolated OneLake validation rejected fractional seconds in Start and Expiry and accepted whole-second values. Both inputs therefore retain date-time validation and additionally exclude fractional seconds. The returned Value is a signing credential and is marked sensitive.

## HTTP transport

The XML request root is KeyInfo and the response root is UserDelegationKey. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/get-user-delegation-key).
