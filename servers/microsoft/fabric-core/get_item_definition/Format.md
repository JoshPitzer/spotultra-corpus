The definition format, where the item type offers more than one. Omit for the type's default.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<notebook id>","Format":"ipynb"}}
```

- Values are type-specific; `get_knowledge` lists them for Notebook (`ipynb`, `FabricGitSource`), Report (`PBIR`, `PBIR-Legacy`) and SemanticModel (`TMDL`, `TMSL`).

Error `errorCode: InvalidDefinitionFormat`, "Requested item definition format is invalid": not a format of this item type.
