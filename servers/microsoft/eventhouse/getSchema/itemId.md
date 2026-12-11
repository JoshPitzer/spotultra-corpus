The GUID of the KQL database (item type `KQLDatabase`), not of its Eventhouse.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"getSchema","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","referenceText":"total sales amount by region"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}` gives the KQL database as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- An Eventhouse id: `upstream_protocol_error` -32603 `Unknown server error: ArgumentException (<id>)`.
- No item with this id: `upstream_protocol_error` -32601 `EntityNotFound`.
- A database on a trial capacity or without tables: Microsoft refuses with `isError: true` (see the tool).
