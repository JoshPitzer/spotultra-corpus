The workspace (GUID) whose OneLake settings to read.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_settings","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only. fabric-core takes no gateway `context`: sending it gives `context_invalid`.

Error `InsufficientPrivileges`, `UserNotAuthorizedSourceFolder`: workspace unknown or not yours to read.
