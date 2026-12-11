Returns only items of this type.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","Type":"SemanticModel"}}
```

- One type per call, exact case, from the schema's list (e.g. `Report`, `SemanticModel`, `Lakehouse`, `Warehouse`, `Notebook`, `DataPipeline`, `SQLEndpoint`, `KQLDatabase`, `Eventhouse`, `Reflex`, `OperationsAgent`, `GraphModel`).
- `Ontology` and `DataAgent` are not in the list, though such items exist and appear unfiltered: omit `Type` and filter the reply, or use `search_catalog` `filter`.

Error: a value outside the list → gateway `arguments_invalid`, `rule: enum`, with `allowedValues`.
