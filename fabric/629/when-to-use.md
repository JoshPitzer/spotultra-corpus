---
plane: Fabric
spotultra_id: "629"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

## Use this when

- You need to confirm whether SQL auditing is currently turned on for a specific Fabric SQL endpoint.
- You're preparing for a compliance or security review and need to show the retention period configured on a SQL endpoint's audit logs.
- You want to see which categories of events (successful logins, failed logins, completed batches, and so on) are currently being captured for a SQL endpoint.
- You're checking whether a SQL endpoint's audit settings match an organizational security baseline before flagging it for remediation.
- You're building a governance or reporting tool that inventories the current audit posture of SQL endpoints across workspaces.
