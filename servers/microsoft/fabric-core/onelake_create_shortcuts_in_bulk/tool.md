Creates several shortcuts in one item as a long-running operation, each with its own result. For one shortcut use `onelake_create_shortcut`: it answers at once.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcuts_in_bulk","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}},{"name":"Orders","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/orders"}}}]}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the workspace of the item that gets the shortcuts. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse that gets the shortcuts. | `"<lakehouse id>"` |
| `ShortcutConflictPolicy` | Existing shortcuts with the same name and folder should be replaced. | `"CreateOrOverwrite"` |
| `Details` | Always: the shortcuts. | `{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only headers: `x-ms-operation-id`, `Location`, `Retry-After` | Started. No fabric-core tool follows it: read the state, then the result, with `spotultra/api-operations` (below). |
| `fabric/91` `response.data.status` `Succeeded` | The operation ran; it says nothing about each shortcut. Read `fabric/92`. |
| `fabric/92` result `value[]` | One record per request: `status` `Succeeded` with `result`, or `Failed` with `error.errorCode` and `message`. The result may be saved only to the reply's `download.path` file. |
| `OneLakeBadWebRequest` naming `createShortcutRequests[<n>]` | Nothing created: fix that request. |

```json
{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"fabric/91","input":{"path:operationId":"<x-ms-operation-id>"}}}
{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"fabric/92","input":{"path:operationId":"<x-ms-operation-id>"}}}
```
