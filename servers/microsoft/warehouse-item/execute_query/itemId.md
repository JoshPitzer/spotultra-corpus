The GUID of the item to query: a Warehouse, a Lakehouse, or a Lakehouse's SQL analytics endpoint.

```json
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"SELECT name FROM sys.tables"}}
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<lakehouse id>","query":"SELECT name FROM sys.tables"}}
{"mode":"call","server_id":"microsoft/warehouse-item","tool":"execute_query","context":{"workspaceId":"<workspace id>","itemId":"<warehouse id>"},"arguments":{"workspaceId":"<workspace id>","itemId":"<sql analytics endpoint id>","query":"SELECT name FROM sys.tables"}}
```

- Find it: `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Warehouse' or Type eq 'Lakehouse'"}` gives the Warehouse or Lakehouse as `value[].id`; its workspace is `value[].hierarchy.workspace.id`.
- A Lakehouse id and its SQL analytics endpoint id reach the same database, named after the lakehouse.
- Decides the target: `context.itemId` does not. A KQL database here fails even when `context` names a Warehouse.
- Errors:
  - `Error -32002: {"error":{"code":"DatamartNotFound",...}}`: the item is not a Warehouse or Lakehouse (e.g. a KQL database: use `executeQuery` of `microsoft/eventhouse`).
  - `upstream_protocol_error` -32601 `The requested resource could not be found` (`EntityNotFound`): no item has this id.
  - `upstream_http_error` 500, -32603 `The server was unable to complete your request due to an internal error`: the id is not a GUID.
