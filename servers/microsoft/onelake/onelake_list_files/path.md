The folder to list, relative to the item root. Omit it for the top-level folders.

```json
{"server_id":"microsoft/onelake","tool":"onelake_list_files","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"server_id":"microsoft/onelake","tool":"onelake_list_files","arguments":{"path":"Files"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"server_id":"microsoft/onelake","tool":"onelake_list_files","arguments":{"path":"Tables/dbo"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Lakehouse top level: `Files`, `Tables` (plus system folders). Warehouse tables: `Tables/<schema>/<table>`. Lakehouse without schemas: `Tables/<table>`.
- A leading `/` is accepted.
- Never include the `<item id>/` prefix that `Name` shows.

Errors: "The requested path or resource was not found." (no such folder). "Operation failed. Please contact support if the issue persists." (path starts with the item id).
