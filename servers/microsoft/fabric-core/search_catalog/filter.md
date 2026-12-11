Restricts results by `Type`, with `eq`, `ne`, `or` and parentheses. Type names are single-quoted.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"Sales","filter":"Type eq 'SemanticModel'"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"Sales","filter":"Type eq 'Report' or Type eq 'Lakehouse'"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"Finance","filter":"Type eq 'Workspace'"}}
```

- Item types as in `list_items` `Type`, plus `Ontology`, `EventSchemaSet` and `Workspace`. `DataAgent` entries also appear in results.
- Not allowed together with `continuationToken`.

Errors: `errorCode: TypeNotFound`, "The specified type 'X' was not found." (unknown type). `errorCode: InvalidFilter`, "The filter expression could not be parsed." (e.g. `Type = Lakehouse`).
