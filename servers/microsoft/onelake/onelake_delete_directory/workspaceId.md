Ignored: the request always goes to `context.workspaceId`. Leave it out.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/2025","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- A different GUID or a name here changes nothing; the reply is still for `context`.
- To work in another workspace, change `context.workspaceId`.

Error `context_required` "The selected upstream requires UUID context values.": `context` is missing; `workspaceId` and `itemId` in `arguments` do not replace it.
