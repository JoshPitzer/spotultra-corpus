Most results to return: 1–50, default 5.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales","maxResults":20}}
```

- An integer: a string is refused by the gateway with `arguments_invalid` "must be integer,null".
- Error `InvalidArgument` (e.g. 0 or 51): "The 'maxResults' parameter must be between 1 and 50."
