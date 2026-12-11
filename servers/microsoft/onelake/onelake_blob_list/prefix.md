Path prefix relative to the item root; every blob whose path starts with it is listed, at any depth.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_blob_list","arguments":{"prefix":"Files/raw/"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_blob_list","arguments":{"prefix":"Tables/sales/part-"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- A plain string match: `Files/raw` also returns the folder `Files/raw` itself and any `Files/raw2…`. End with `/` for the folder's contents only.
- Omitted: the reply holds only the item's own root entry, not its contents.
- No match returns `Blobs: []`, not an error.
