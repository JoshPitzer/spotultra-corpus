Manages Microsoft Fabric workspaces, items, item definitions, folders, workspace access and capacities, plus OneLake shortcuts, OneLake workspace settings and lakehouse data access roles. No `context`.

Use instead: `microsoft/onelake` for files and tables inside an item; `microsoft/warehouse` (T-SQL), `microsoft/eventhouse` (KQL) or `microsoft/powerbi` (DAX) to query data; `spotultra/api-operations` when the person names records instead of giving IDs, means many records, or the job takes several dependent operations (`operation_plan`, then `operation_run`, which asks for approval before any write), and for Fabric REST operations no tool here covers, such as creating a DataAgent or an Ontology, or following a long-running operation.

## Tools

- Find: `list_workspaces`, `get_workspace`, `list_items`, `get_item`, `search_catalog` (by name across workspaces), `list_capacities`.
- Workspaces: `create_workspace`, `update_workspace`, `delete_workspace`.
- Workspace access: `list_workspace_roles`, `get_workspace_role`, `add_workspace_role`, `update_workspace_role`, `delete_workspace_role`.
- Items: `create_item`, `update_item` (name, description), `delete_item`.
- Item content: `get_knowledge` (definition layouts), `get_item_definition`, `update_item_definition`.
- Folders: `list_folders`, `get_folder`, `create_folder`, `update_folder`, `move_folder`, `delete_folder`, `bulk_move_items`.
- OneLake shortcuts: `onelake_list_shortcuts`, `onelake_get_shortcut`, `onelake_create_shortcut`, `onelake_create_shortcuts_in_bulk`, `onelake_delete_shortcut`, `onelake_reset_shortcut_cache`.
- OneLake workspace settings: `onelake_get_settings`, `onelake_modify_default_tier`, `onelake_modify_diagnostics`, `onelake_modify_immutability_policy`.
- Lakehouse data access roles: `onelake_list_data_access_roles`, `onelake_create_or_update_single_data_access_role`, `onelake_create_or_update_data_access_roles` (replaces the whole set), `onelake_delete_data_access_role`.

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/fabric-core","tool":"<tool name>"}`.

- `list_workspaces`: `Roles`, `ContinuationToken`
- `get_workspace`: `WorkspaceId`
- `create_workspace`: `displayName`, `description`, `capacityId`
- `update_workspace`: `WorkspaceId`, `Details`
- `delete_workspace`: `WorkspaceId`
- `list_workspace_roles`: `WorkspaceId`, `ContinuationToken`
- `get_workspace_role`: `WorkspaceId`, `RoleAssignmentId`
- `add_workspace_role`: `WorkspaceId`, `Details`
- `update_workspace_role`: `WorkspaceId`, `RoleAssignmentId`, `Details`
- `delete_workspace_role`: `WorkspaceId`, `RoleAssignmentId`
- `list_items`: `WorkspaceId`, `ContinuationToken`, `Type`, `RootFolderId`, `Recursive`
- `get_item`: `WorkspaceId`, `ItemId`
- `create_item`: `WorkspaceId`, `Details`
- `update_item`: `WorkspaceId`, `ItemId`, `Details`
- `delete_item`: `WorkspaceId`, `ItemId`
- `get_item_definition`: `WorkspaceId`, `ItemId`, `Format`
- `update_item_definition`: `WorkspaceId`, `ItemId`, `UpdateMetadata`, `Details`
- `bulk_move_items`: `WorkspaceId`, `Details`
- `create_folder`: `WorkspaceId`, `Details`
- `list_folders`: `WorkspaceId`, `RootFolderId`, `Recursive`, `ContinuationToken`
- `get_folder`: `WorkspaceId`, `FolderId`
- `update_folder`: `WorkspaceId`, `FolderId`, `Details`
- `delete_folder`: `WorkspaceId`, `FolderId`
- `move_folder`: `WorkspaceId`, `FolderId`, `Details`
- `list_capacities`: `ContinuationToken`
- `search_catalog`: `search`, `pageSize`, `filter`, `continuationToken`
- `onelake_create_shortcut`: `WorkspaceId`, `ItemId`, `ShortcutConflictPolicy`, `Details`
- `onelake_get_shortcut`: `WorkspaceId`, `ItemId`, `ShortcutPath`, `ShortcutName`
- `onelake_list_shortcuts`: `WorkspaceId`, `ItemId`, `ParentPath`, `ContinuationToken`
- `onelake_delete_shortcut`: `WorkspaceId`, `ItemId`, `ShortcutPath`, `ShortcutName`
- `onelake_create_shortcuts_in_bulk`: `WorkspaceId`, `ItemId`, `ShortcutConflictPolicy`, `Details`
- `onelake_reset_shortcut_cache`: `WorkspaceId`
- `onelake_get_settings`: `WorkspaceId`
- `onelake_modify_default_tier`: `WorkspaceId`, `DefaultTier`
- `onelake_modify_diagnostics`: `WorkspaceId`, `Details`
- `onelake_modify_immutability_policy`: `WorkspaceId`, `Details`
- `onelake_list_data_access_roles`: `WorkspaceId`, `ItemId`, `ContinuationToken`
- `onelake_create_or_update_data_access_roles`: `WorkspaceId`, `ItemId`, `DryRun`, `Details`
- `onelake_create_or_update_single_data_access_role`: `WorkspaceId`, `ItemId`, `DataAccessRoleConflictPolicy`, `Details`
- `onelake_delete_data_access_role`: `WorkspaceId`, `ItemId`, `RoleName`
- `get_knowledge`: `topics`

## Across tools

- IDs: when the job goes on past finding an ID (a create, a change, a shortcut or another call that `spotultra/api-operations` covers), give the names to `spotultra/api-operations` `operation_plan`, which resolves them itself in fewer calls. Otherwise, as when the job ends in a query or file tool, look them up here: `list_workspaces` gives `WorkspaceId`; `list_items` (one workspace) or `search_catalog` `{"search":"<name words>","filter":"Type eq '<Type>'"}` (all workspaces) gives an item's `id` and `hierarchy.workspace.id`; a number as `hierarchy` is a key of `keyed.hierarchy`. The `Type` lists of `list_items` and `create_item` lack `DataAgent` and `Ontology`: use `search_catalog`, or `list_items` without `Type`.
- Long-running replies: `create_item` with a definition (and for Warehouse, SemanticModel, Report), `get_item_definition` for Notebook, SemanticModel and Warehouse, `update_item_definition` for Notebook, and `onelake_create_shortcuts_in_bulk` return `null` or headers only, with `x-ms-operation-id`. No tool here follows them: use `spotultra/api-operations` `fabric/91` (state) and `fabric/92` (result, saved to the reply's `download.path`). A failure shows only there.
- Writes, deletes and access changes are sent at once: get the person's agreement first.
- Replies are never trimmed: `list_workspaces` returns every workspace in one reply.
- Errors are Fabric JSON with `errorCode` (e.g. `EntityNotFound`, `InvalidInput`); a non-GUID ID gives the plain text "Invalid arguments for tool <tool>".
