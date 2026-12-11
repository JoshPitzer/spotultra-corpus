Returns only rules that reference at least one of these entities. Omit for all rules.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"list_ontology_rules","arguments":{"entityNames":["Store"]},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
{"mode":"call","server_id":"microsoft/ontology","tool":"list_ontology_rules","arguments":{"entityNames":["Store","plant#Technician"]},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

- 1–100 non-empty names; matching ignores case.
- Entities outside the default namespace: `<namespace>#<entity>`.
- Only a rule's `referencedEntities` count: a rule that reaches the entity only through a referenced relationship is not returned.

Error `arguments_invalid` "must NOT have fewer than 1 items": nothing was sent; omit `entityNames` instead of sending `[]`.
