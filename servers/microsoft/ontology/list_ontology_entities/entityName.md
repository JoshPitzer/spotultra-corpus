Returns only the entity with this name (more than one if the name repeats across namespaces). Omit for all entities.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"list_ontology_entities","arguments":{"entityName":"Store"},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

- Matching ignores case.
- A default-namespace entity matches only its plain name: `default#Store` returns `values: []`.
- No match returns `values: []`, not an error.

Error `arguments_invalid` "must NOT have fewer than 1 characters": nothing was sent; omit `entityName` instead of sending `""`.
