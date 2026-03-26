# Database

## 数据库

- `PostgreSQL`
- `Drizzle ORM`

## 业务表

- `company_templates`
- `departments`
- `projects`
- `project_sources`
- `approved_contexts`
- `handoff_artifacts`
- `department_memories`
- `workflow_runs`
- `workflow_steps`
- `job_queue`
- `notion_sync_jobs`

## 认证相关表

按 `Better Auth` 适配器生成，至少预期有：

- `users`
- `sessions`
- `accounts`

如果后续启用组织能力，再加：

- `organizations`
- `memberships`

## 建模原则

- 主数据源是 `PostgreSQL`
- `handoff_artifacts` 需要版本化
- `approved_contexts` 需要版本字段
- `department_memories` 必须以 `project_id + department_id` 隔离
- `workflow_steps` 需要保留审批与重试信息
- `job_queue` 只服务于 MVP 内部执行，不假设外部队列基础设施

## JSON 字段建议

适合用 `jsonb` 的对象：

- artifact payload
- approved context facts
- approved context decisions
- workflow metadata
- raw user input
