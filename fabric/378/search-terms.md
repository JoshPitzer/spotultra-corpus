---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: search-terms
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## Search terms

1. create a shortcut in this lakehouse
2. add a OneLake shortcut pointing to another lakehouse
3. point this item at data in ADLS Gen2 without copying it
4. add an S3 shortcut to this Fabric item
5. create a shortcut to a Dataverse table
6. overwrite an existing shortcut with a new target
7. update the target this shortcut points to
8. create shortcut and avoid overwriting an existing one
9. generate a shortcut with a unique name on conflict
10. add a single reference to external storage in a lakehouse
