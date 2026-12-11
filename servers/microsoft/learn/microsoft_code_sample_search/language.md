Returns only snippets in one language: `csharp`, `javascript`, `typescript`, `python`, `powershell`, `azurecli`, `al`, `sql`, `java`, `kusto`, `cpp`, `go`, `rust`, `ruby`, `php`.

```json
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_code_sample_search","arguments":{"query":"semantic link read_table Fabric notebook","language":"python"}}
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_code_sample_search","arguments":{"query":"list storage accounts","language":"azurecli"}}
```

- Omit for every language.
- A value not in the list (e.g. `dax`) is accepted but does not filter: results mixed `dax`, `sql` and `python`.
