The GUID of the KQL database to query (item type `KQLDatabase`), not of its Eventhouse.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | take 10","maxRecords":10}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'KQLDatabase'"}` gives the KQL database as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- A workspace's KQL databases and their `queryServiceUri`: api-operations `fabric/392`.
- Errors:
  - `upstream_protocol_error` -32603 `Unknown server error: ArgumentException (<id>)`: the item is not a KQL database (an Eventhouse or Warehouse id gives this).
  - `upstream_protocol_error` -32601 `The requested resource could not be found` (`EntityNotFound`): no item has this id.
