# Architecture

## 总体判断

MVP 采用 `Next.js` 单体全栈，而不是 `Next.js + FastAPI + worker`。

原因：

- 需求仍在快速变化
- 当前核心复杂度在领域模型，不在服务拆分
- 单仓单语言更适合低成本迭代

## 技术栈

- `Next.js 15`
- `JavaScript`
- `React`
- `Tailwind CSS v4`
- `HeroUI v3`
- `oRPC`
- `TanStack Query`
- `Better Auth`
- `Zod`
- `PostgreSQL`
- `Drizzle ORM`
- `Zustand`

## 语言约束

- 项目代码统一使用 `JavaScript`
- 默认文件后缀使用 `.js` 和 `.jsx`
- 不使用 `TypeScript`
- 数据输入输出和领域结构依赖 `Zod` 与明确的 schema 约束

## 分层

### `presentation`

- 页面
- 组件
- 表单
- timeline
- deliverables 展示
- inline Tailwind class styling

### `application`

- project creation
- workflow run
- approve / reject
- export deliverables

### `domain`

- entities
- state machine
- permission rules
- artifact validation

### `infrastructure`

- Drizzle repositories
- LLM providers
- storage adapter
- Notion adapter
- DB-backed job runner

## 建议目录

```text
src/
  app/
    (marketing)/
    (app)/
    (components)/
  components/
  lib/
    auth/
    db/
    orpc/
      routers/
      domain/
      application/
      infrastructure/
    llm/
    jobs/
    stores/
  modules/
    projects/
    workflow/
    context/
    deliverables/
    company-templates/
```

## 前端组织约束

- 样式只走 inline `Tailwind CSS` class
- 不额外引入 CSS-in-JS
- UI 框架统一使用 `HeroUI v3`
- 通用组件才进入全局 `components/`
- 业务组件尽量放在各自模块或页面附近，保持扁平
- 如果需要在 `app` 下组织纯组件文件，可用 `(components)` route group，避免生成真实路由

## UI 基础约束

- 组件库采用 `HeroUI v3`
- 样式基础为 `Tailwind CSS v4`
- `globals.css` 需先导入 `tailwindcss`，再导入 `@heroui/styles`
- 组件使用可以基于 `@heroui/react`
- 视觉定制仍尽量通过 Tailwind utility 完成

## app router 与 oRPC router 对齐

服务端 `oRPC` router 的目录尽量和前端 `app router` 的业务边界对齐。

这样做的好处：

- 前后端按同一业务切片组织
- 更容易定位某个页面对应的 server contract
- 更适合后续按模块拆分

建议思路：

- 前端页面路径按 `projects / context / deliverables / templates` 组织
- 服务端 router 也按同样领域组织
- 每个业务路由只套一层文件夹，内部保持扁平

例如：

```text
src/lib/orpc/routers/
  projects/
    index.js
    create.js
    list.js
    get-by-id.js
    timeline.js
  workflow/
    index.js
    run-project-workflow.js
    retry-step.js
    approve-step.js
    reject-step.js
  context/
    index.js
    get-approved-context.js
    approve-proposal.js
  deliverables/
    index.js
    get-delivery-package.js
    export-markdown.js
    export-notion.js
```

不要把所有 router 和 procedure 都堆进一个大文件里，也不要把目录套得太深。

## 工作流执行

MVP 内部执行方式：

- 用户触发 workflow
- 服务端创建 `workflow_run` 和 `workflow_step`
- job runner 拉取待执行步骤
- department executor 生成 artifact
- reviewer 决定 approve / reject

## 为什么不拆 worker

先不拆 `worker`，但要保留未来迁移边界：

- `src/lib/jobs`
- `src/lib/application`
- `src/lib/infrastructure`

后续如果任务变重，再把执行层迁移出去。

## 权限边界

- 身份由 `Better Auth` 处理
- 审批权限在应用层判断
- 部门权限和用户权限是两套规则

## 数据真相

- 核心业务真相在 `PostgreSQL`
- 前端服务端数据获取统一走 `oRPC + TanStack Query`
- 前端只持有交互态
- `Notion` 不是系统记录源
