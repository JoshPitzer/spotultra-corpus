JMESPath expressions, up to 5, over the full report metadata. The reply has one section per expression instead of the whole report.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>","queries":["ReportMetadata.Pages[].Title","SemanticModel"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"GetReportMetadata","arguments":{"reportObjectId":"<report id>","queries":["ReportMetadata.Pages[?Name=='<page name>'].Visuals[].Title | []"]}}
```

- Top-level keys: `Workspace`, `SemanticModel`, `ReportMetadata` (`Pages[]` with `Title`, `Name`, `Visuals[]`, `TextboxContents`; `ActivePageName`), `PromptInstructions`.
- Works on the first call; no earlier call without `queries` is needed.
- Omit for the whole report.
- A path that matches nothing returns `null`.
- A syntax error comes back in its section, the other queries still run: "Query evaluation failed. Error(1, 5): syntax, near ''."
- More than 5: the reply is only "Too many queries. Maximum is 5 per call, got 6."
