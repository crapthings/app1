# Prompts

## LLM 层要求

必须支持两类 provider：

- deterministic mock provider
- OpenAI-compatible provider

MVP 先保证 mock provider 可跑通全流程。

## 部门 prompt 结构

每个部门至少定义：

- role
- goal
- readable scopes
- writable scopes
- input artifact types
- output artifact types
- qa checklist

## Intake

输入：

- user form
- product description
- website URL
- extra notes

输出：

- `project_brief`

重点：

- 提炼目标
- 提炼受众
- 标出缺失信息
- 输出统一 brief 结构

## Research

输入：

- `project_brief`
- `approved_context`

输出：

- `research_report`
- `consensus_proposals`

重点：

- ICP
- 核心问题
- 差异化表达
- 高风险断言提醒

## Copy Strategy

输入：

- `research_report`
- `approved_context`

输出：

- `copy_package`

重点：

- landing page hero
- CTA options
- outreach emails
- social posts
- FAQ

## QA

输入：

- `copy_package`
- `project_brief`
- `approved_context`

输出：

- `qa_report`
- `delivery_package`

重点：

- 是否满足 brief
- 是否一致
- 是否有夸大承诺
- 是否可交付

## Prompt 设计原则

- 输出必须结构化
- 输出必须可校验
- 不要让 prompt 直接承担权限逻辑
- prompt 负责内容生成，权限和流程由应用层控制
