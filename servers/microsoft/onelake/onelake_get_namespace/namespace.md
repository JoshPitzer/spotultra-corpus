The schema whose tables to list, from `onelake_list_namespaces`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_namespace","arguments":{"namespace":"dbo"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- A lakehouse without schemas lists its tables under `dbo`.

Error "Namespace '<name>' not found.": no such schema in the item.
