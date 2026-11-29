---
plane: Fabric
spotultra_id: "522"
operation_id: OneLakeShortcuts_ResetShortcutCache
capability: onelake/shortcut-cache/reset
method: POST
path: /v1/workspaces/{workspaceId}/onelake/resetShortcutCache
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 522 — OneLakeShortcuts_ResetShortcutCache

## Commonly confused with

No sibling operations were identified for this operation. Its spec source, `tools/sources/authoring/onelake/actions/shortcut-cache.json`, contains only this single operation, and no other operation in the corpus shares its capability, `onelake/shortcut-cache/reset`.

A conceptually related family does exist elsewhere in the inventory, in a different action file: `tools/sources/authoring/onelake/actions/shortcuts.json` defines `OneLakeShortcuts_ListShortcuts`, `OneLakeShortcuts_CreateShortcut`, `OneLakeShortcuts_CreatesShortcutsInBulk`, `OneLakeShortcuts_GetShortcut`, and `OneLakeShortcuts_DeleteShortcut`. Those operations manage individual shortcut definitions on a single item; this operation instead clears cached file contents for an entire workspace and does not read, create, or delete any shortcut. Because it lives in a different action file, it is not treated as a same-file sibling here and no formal comparison subsection is given for it.
