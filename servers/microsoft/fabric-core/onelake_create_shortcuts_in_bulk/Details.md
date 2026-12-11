`createShortcutRequests`: the shortcuts to create, each shaped like `onelake_create_shortcut` `Details` (`name`, `path`, `target`).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcuts_in_bulk","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}},{"name":"Orders","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/orders"}}}]}}}
```

- Each request needs `name`, `path` (starting `Files` or `Tables`) and exactly one `target` kind.
- A request missing a required field refuses the whole call; a request that fails on the service (target path missing, name taken) fails alone in the result.
- An empty list is accepted and returns `{"value":[]}`.
- Microsoft lists an optional `transform` per request: not verified live.

Errors:
- `BadRequest`, `OneLakeBadWebRequest`: `... Required property 'target' not found in JSON. Path 'createShortcutRequests[1]' ...`.
- Per request in the `fabric/92` result: `RequestBodyValidationFailed` `Target path doesn't exist`.
