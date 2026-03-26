# Domain Model

## 核心对象

必须包含：

- `CompanyTemplate`
- `Department`
- `Project`
- `ProjectSource`
- `HandoffArtifact`
- `ApprovedContext`
- `DepartmentMemory`
- `WorkflowRun`
- `WorkflowStep`

## 信息分层

### `project_source`

用户原始输入：

- 产品介绍
- 官网
- 目标受众
- 竞品
- 约束

### `department_private`

部门私有记忆：

- 草稿
- 内部总结
- 临时判断

### `approved_context`

共享纪要层：

- 已确认事实
- 已批准方向
- 统一约束
- 未解决问题

### `handoff_and_deliverables`

正式交接与最终交付：

- brief
- research report
- copy package
- qa report
- delivery package

## 项目级流程

```text
project_created
-> intake
-> research
-> strategy_copy
-> qa
-> delivery
-> completed
```

## 部门内部状态机

```text
receive -> validate -> execute -> self_check -> submit
```

不通过时：

```text
receive -> validate -> reject_back
```

## 权限规则

- 部门默认不能读取其他部门私有记忆
- 部门可读取项目原始资料
- 部门可读取共享纪要层
- 部门可读取发给自己的 handoff
- 只有指定角色可写 `approved_context`
- 只有 orchestrator 可推进项目阶段

## 用户角色

- `owner`
- `editor`
- `reviewer`
- `viewer`

其中：

- `reviewer` 可 approve / reject
- `owner` 和 `editor` 可创建项目与手动触发流程
- `viewer` 只读

## 模板公司部门

### Intake

- 输入：用户表单、产品资料、官网链接、补充说明
- 输出：`project_brief`

### Research

- 输入：`project_brief`、`approved_context`
- 输出：`research_report`

### Copy Strategy

- 输入：`research_report`、`approved_context`
- 输出：`copy_package`

### QA

- 输入：`copy_package`、`project_brief`、`approved_context`
- 输出：`qa_report`、`delivery_package`

## Delivery Package 结构

```json
{
  "project_summary": {},
  "icp_summary": {},
  "value_proposition": {},
  "landing_page": {
    "hero_headline": "",
    "hero_subheadline": "",
    "cta_options": [],
    "problem_section": "",
    "benefit_bullets": [],
    "faq": []
  },
  "outreach_emails": [
    {
      "subject": "",
      "body": ""
    }
  ],
  "social_posts": [],
  "objection_handling": [],
  "notes": []
}
```
