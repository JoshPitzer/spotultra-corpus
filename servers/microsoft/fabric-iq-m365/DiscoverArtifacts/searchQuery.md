Words to find in item names and descriptions.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales"}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"customer margin","artifactTypes":["Report"]}}
```

- Must not be empty: ask the person what to look for.
- Error `InvalidArgument`: "The 'searchQuery' parameter is required and cannot be null, empty, or whitespace. Provide a non-empty search term describing the artifacts to look for."
