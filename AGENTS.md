# AGENTS.md

## 目标

构建一个名为 `ai-company-os` 的 MVP，用于验证“AI 公司操作系统”产品模型是否成立。

第一家模板公司是 `AI Growth Copy Studio`。

## 必须遵守的技术栈

- `Next.js` 全栈单仓
- `JavaScript`
- `Tailwind CSS v4`
- `HeroUI v3`
- `oRPC`
- `TanStack Query`
- `Better Auth`
- `Zustand`
- `Zod`
- `PostgreSQL`
- `Drizzle ORM`

## 语言与代码风格约束

- 整个项目使用 `JavaScript`
- 不使用 `TypeScript`
- 代码风格采用 standard JavaScript 风格
- 文件默认使用 `.js` / `.jsx`
- 运行时校验通过 `Zod` 完成，不依赖编译时类型系统

## MVP 架构约束

- 不要创建独立的 `Python API` 或 `Python worker`
- 不要在 MVP 阶段把系统拆成多服务
- 所有服务端接口统一用 `oRPC procedures`
- `oRPC` router 目录结构应尽量对齐前端 `app router`
- `oRPC` router 采用“每个业务路由只套一层文件夹、内部尽量扁平”的组织方式
- 认证统一用 `Better Auth`
- 客户端状态统一用 `Zustand`
- 服务端真相数据必须以数据库为准
- 不要把核心业务真相长期放在前端 store 中

## 前端实现约束

- 样式只使用 inline 的 `Tailwind CSS` class
- 不引入额外的 CSS-in-JS 方案
- UI 组件框架统一使用 `HeroUI v3`
- 不再引入额外 UI 框架
- React 组件优先按业务归档
- 非通用组件尽量落在各自业务文件夹，保持扁平
- 需要在 `app` 目录下组织组件时，可以用 `(components)` 这类 route group，避免创建真实路由

## UI 依赖约束

- 安装 `@heroui/styles` 和 `@heroui/react`
- `globals.css` 中保持如下导入顺序：
  - `@import "tailwindcss";`
  - `@import "@heroui/styles";`
- 组件优先使用 `HeroUI v3` 的最新 API
- 样式定制仍以 inline Tailwind utility 为主

## 分层约束

代码必须清楚分层：

- `domain`: 实体、状态机、权限规则、schema
- `application`: use cases、workflow orchestration
- `infrastructure`: DB、LLM、Notion、storage、job runner
- `presentation`: 页面、组件、表单、timeline、deliverables

如果实现细节有歧义，优先选择最简单但不破坏这四层边界的做法。

## 认证与权限约束

- `Better Auth` 负责身份、session、基础成员关系
- 审批权限必须在应用层判断，不只依赖 auth 配置
- 用户角色至少包括：
  - `owner`
  - `editor`
  - `reviewer`
  - `viewer`

## 状态管理约束

- `Zustand` 只管理客户端交互态和临时状态
- `oRPC` 的前端数据获取统一通过 `TanStack Query`
- `project`、`artifact`、`approved_context`、`workflow` 真相必须由服务端返回
- 不要把客户端 store 设计成核心业务数据源

## 领域模型约束

必须包含这些对象：

- `CompanyTemplate`
- `Department`
- `Project`
- `ProjectSource`
- `HandoffArtifact`
- `ApprovedContext`
- `DepartmentMemory`
- `WorkflowRun`
- `WorkflowStep`

## 业务规则约束

- 部门不能读取其他部门私有记忆
- 共享协作只能通过：
  - `project source`
  - `approved context`
  - `handoff artifacts`
  - `final deliverables`
- `handoff artifacts` 必须版本化
- `approved context` 必须共享且可审计
- `QA` 可以驳回上游产物并附 review notes
- 只有 orchestrator 能推进项目阶段

## 执行层约束

- MVP 内允许在 `Next.js` 内实现 DB-backed job runner
- 执行层必须保留未来拆成独立 worker 的边界
- 不要让页面组件直接承担 workflow 编排逻辑

## 集成约束

- `Notion sync` 是可选能力，默认关闭
- 主数据源必须是 `PostgreSQL`
- LLM 层必须同时支持：
  - deterministic mock provider
  - OpenAI-compatible provider

## 输出要求

生成代码时至少覆盖：

- 项目创建
- workflow timeline
- approved context
- deliverables
- 审批 / 驳回流程
- 基础测试

## 文档读取顺序

实现前优先读取：

1. `docs/product.md`
2. `docs/architecture.md`
3. `docs/domain-model.md`
4. `docs/api.md`
5. `docs/frontend.md`
