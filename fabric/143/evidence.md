---
plane: Fabric
spotultra_id: "143"
operation_id: Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)
capability: apache-airflow-job/files/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 143 — Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/files.json` — the operation located by `"x-spotultra-spotultra-id": "143"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/files.json` (spec record)

"Creates or updates an Apache Airflow job file." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"The caller must have *read and write* permissions for the Apache Airflow job." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"Required Delegated Scopes: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"Files must be located within the `dags/` or `plugins/` folders." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"The maximum supported file size is 2 MB." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"Supported file types include binary files (sent as-is) and UTF-8 encoded text files such as Python, YAML, XML, JSON, and SQL." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"Set the `beta` query parameter to `true` to call this API." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].description`)
"Common error codes: Forbidden - The caller doesn't have permissions to call the API. InternalServerError - An unexpected error occurred." (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"]["put"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/files/create-or-update-apache-airflow-job-file(beta)

Supported Microsoft Entra identities: users, service principals and managed identities.
Request body: `fileContents` (binary string) holds the file's content; text files have to be UTF-8 encoded.
Success response: `200 OK` once the file has been uploaded.

## Binary request body

### Captured source

This operation consumes `application/octet-stream` and declares a binary request root —
`{"type":"string","format":"binary"}`. The source also carries an explicit, bounded declaration
of how that root may be carried: content type `application/octet-stream`, input encoding
`base64`, and a decoded maximum of 2,097,152 bytes: the
2 MB the spec record above states as the maximum supported file size, read as 2 × 1,024 × 1,024
bytes. The MCP owns Base64 decoding, bound
enforcement and dispatch.

### Boundary

The declaration asserts nothing about arbitrary binary roots, multipart bodies,
streamed uploads or binary responses, and nothing about `fabric/92`. A binary root without this
exact explicit declaration remains unsupported. The file bytes must arrive as canonical
standard padded RFC 4648 Base64 within the 2,097,152-byte decoded bound; raw text, the URL-safe
alphabet, missing padding, inserted whitespace, implicit UTF-8 conversion, guessed content, and
content above the bound are all refused.

## Value source

The path's `filePath` names the file this operation creates or updates. On 2026-12-17 (UTC), in a
development tenant, the value-source layer took it from the job's file list (Fabric 144), which is
empty for a new Apache Airflow job, so the operation could not create a first file. The ruling
`M-AIRFLOW-FILE-NEW` makes it a new name the caller chooses.
