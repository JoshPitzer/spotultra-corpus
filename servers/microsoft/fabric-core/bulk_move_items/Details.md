`items`: the item IDs to move (required). `targetFolderId`: the destination folder; omit to move to the workspace root.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"bulk_move_items","arguments":{"WorkspaceId":"<workspace id>","Details":{"items":["<item id>","<item id>"],"targetFolderId":"<folder id>"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"bulk_move_items","arguments":{"WorkspaceId":"<workspace id>","Details":{"items":["<item id>"]}}}
```

- List parents only: their dependent children move with them.
- An item already in the target folder is accepted and returned unchanged.

Errors:
- `errorCode: CannotMoveChildOnly`: a dependent child (e.g. `SQLEndpoint`) was listed; `relatedResource.resourceId` is its parent: move that.
- `errorCode: InvalidInput`, "Items cannot be null or empty.": `items` is empty.
- `errorCode: EntityNotFound`: an item ID is not in this workspace.
