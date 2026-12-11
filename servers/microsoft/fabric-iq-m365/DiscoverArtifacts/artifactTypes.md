Limits results to item types: `SemanticModel`, `Report`, `Ontology`.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales","artifactTypes":["SemanticModel"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales","artifactTypes":["SemanticModel","Report"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales","artifactTypes":[]}}
```

- Omitted or `[]`: every type.
- Case does not matter.
- `Ontology` is accepted, though Microsoft's description lists only `SemanticModel` and `Report`.
- Error `InvalidArgument`: "One or more 'artifactTypes' values are invalid. Supported types are: SemanticModel, Report, Ontology."
