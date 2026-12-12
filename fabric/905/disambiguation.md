---
plane: Fabric
spotultra_id: "905"
operation_id: Assets_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 905 — Assets_Bulk_Add_(beta)

## Commonly confused with

### Fabric 908 — Recipients_Bulk_Add_(beta)

fabric/908 adds recipients to a share; this operation adds assets (items).

Choose Fabric 908 when: you want to offer the share to more people or service principals.

### Fabric 910 — Policies_Bulk_Add_(beta)

fabric/910 adds policies, such as an expiration, to a share.

Choose Fabric 910 when: you want to add a policy rather than items.

### Fabric 906 — Assets_Bulk_Remove_(beta)

fabric/906 removes assets from a share.

Choose Fabric 906 when: an item should no longer be offered.

### Fabric 907 — Items_Initialize_Share_(beta)

fabric/907 fills an empty share with assets, recipients and optional policies in one atomic call.

Choose Fabric 907 when: the share is new and you want to set assets and recipients together.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the share's whole definition, assets, recipients and policies together.

Choose Fabric 846 when: you manage the share as a definition, for example from source control.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

fabric/360 creates an external data share on an item, an older sharing feature separate from Share items.

Choose Fabric 360 when: you are sharing through external data shares rather than a Share item.
