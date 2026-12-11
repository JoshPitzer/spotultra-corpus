`true` applies `metadata.displayName` and `metadata.description` from a `.platform` part to the item.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","UpdateMetadata":true,"Details":{"definition":{"parts":[{"path":"pipeline-content.json","payload":"<base64>","payloadType":"InlineBase64"},{"path":".platform","payload":"<base64 .platform JSON>","payloadType":"InlineBase64"}]}}}}
```

- Omitted or `false`: a `.platform` part is accepted but its name and description are ignored, with no warning.
- Take the `.platform` part from `get_item_definition` and change only `metadata`.
