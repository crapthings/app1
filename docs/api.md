# API

## API 风格

MVP 不使用 REST，统一使用 `oRPC procedures`。

原因：

- 前后端共享 contract 更自然
- 更适合 action-oriented 的业务接口
- 比手写 DTO 更稳

## 前端调用方式

前端消费 `oRPC` 时，统一通过 `TanStack Query` 组织：

- query 负责读取 server state
- mutation 负责创建、审批、驳回、导出等动作
- query invalidation 负责刷新相关视图

不要手写分散的 fetch 逻辑，也不要把 server state 长期塞进 `Zustand`。

## 目录组织原则

`oRPC` 服务端 router 目录应尽量对应前端 `app router` 的业务结构。

目标不是和 URL 机械一一映射，而是保证同一业务切片的页面、procedure、schema 能在相近位置维护。

## 推荐结构

```text
src/lib/orpc/routers/
  projects/
    index.js
    create-project.js
    list-projects.js
    get-project-by-id.js
    get-project-timeline.js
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
  templates/
    index.js
    list-templates.js
    get-template-by-key.js
```

约束：

- 每个 router 目录保留一个 `index.js` 负责聚合导出
- 每个业务 router 只套一层文件夹
- 目录内尽量扁平，不默认继续下钻 `procedures / schemas / middleware`
- schema 和 middleware 只在确实需要时拆成同级文件
- 不要把整个后端 contract 写在一个文件里
- 不要把数据库实现直接混进 router 文件

## Routers

### `projectsRouter`

- `create`
- `list`
- `getById`
- `getTimeline`

### `workflowRouter`

- `runProjectWorkflow`
- `retryStep`
- `approveStep`
- `rejectStep`

### `contextRouter`

- `getApprovedContext`
- `approveProposal`

### `deliverablesRouter`

- `getDeliveryPackage`
- `exportMarkdown`
- `exportNotion`

### `templatesRouter`

- `listTemplates`
- `getTemplateByKey`

## Procedure Middleware

至少包含：

- session 校验
- role 校验
- project access 校验
- 审批权限校验
- input / output schema 校验

## 输入输出策略

- 所有 procedure 用 `Zod` 定义输入输出
- server 端返回结构化领域对象或 view models
- 不暴露未经整理的数据库行结构给 UI
- 不依赖 `TypeScript` 类型系统做 contract 约束

## 建议模块映射

- `projectsRouter` 对应项目创建和总览
- `workflowRouter` 对应时间线与审批动作
- `contextRouter` 对应共享纪要页面
- `deliverablesRouter` 对应交付导出和查看
- `templatesRouter` 对应模板公司配置读取
