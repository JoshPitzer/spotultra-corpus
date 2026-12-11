The new item: `displayName` and `type` (required), plus optional `description`, `folderId`, and one of `creationPayload` or `definition`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_item","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales Pipeline","type":"DataPipeline","description":"Loads sales"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_item","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Sales","type":"Lakehouse","folderId":"<folder id>","creationPayload":{"enableSchemas":true}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_item","arguments":{"WorkspaceId":"<workspace id>","Details":{"displayName":"Loader","type":"Notebook","definition":{"format":"ipynb","parts":[{"path":"notebook-content.ipynb","payload":"<base64 of the .ipynb JSON>","payloadType":"InlineBase64"}]}}}}
```

- `displayName`: unique among items of the same type in the workspace; items of different types may share a name. `/` is not allowed.
- `type`: exact case, from the schema's list. `DataAgent` and `Ontology` are not in it: create those with `spotultra/api-operations` (`fabric/184` data agent, `fabric/528` ontology).
- `description`: up to 256 characters.
- `folderId`: a `list_folders` `value[].id`; omit for the workspace root.
- `creationPayload`: type-specific settings, e.g. Lakehouse `{"enableSchemas":true}`.
- `definition`: `parts[]` of `{path, payload, payloadType:"InlineBase64"}`, payload base64-encoded; `format` is type-specific (Notebook `ipynb`). A `.platform` part is optional. A bad definition is not refused here: the long-running check reports `Failed`.
- A Lakehouse also creates its `SQLEndpoint` child item.
- `PaginatedReport`: the RDL part's `path` must be the exact `displayName` plus `.rdl`, spaces kept (`Blank paginated report.rdl`).

Errors:
- `errorCode: ItemDisplayNameAlreadyInUse`: an item of that type already has the name.
- `errorCode: InvalidInput`, "DisplayName is Invalid for ArtifactType": invalid character in `displayName`.
- `errorCode: RequestWithDefinitionAndCreationPayloadNotSupported`: send only one of `creationPayload` and `definition`.
- Gateway `arguments_invalid`, `rule: enum` at `/Details/type`: type not in the list; nothing was sent.
