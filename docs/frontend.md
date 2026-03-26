# Frontend

## 页面

最少包含：

- `/`
- `/projects/new`
- `/projects/[id]`
- `/projects/[id]/context`
- `/projects/[id]/deliverables`
- `/projects/[id]/timeline`

## 样式约束

- 样式只使用 inline `Tailwind CSS` class
- 基础样式体系为 `Tailwind CSS v4`
- UI 组件框架为 `HeroUI v3`
- `globals.css` 导入顺序必须是：
  - `@import "tailwindcss";`
  - `@import "@heroui/styles";`
- 不额外引入 CSS Modules、styled-components、emotion 等样式方案
- 非必要不抽离独立样式文件

## React 组件组织

- 通用组件才放到全局 `components/`
- 业务组件优先落在对应业务文件夹
- 非必要保持扁平，不做过深目录
- 页面私有组件可直接放在对应页面附近
- 如果希望在 `app` 目录下组织组件而不产生真实路由，可使用 `(components)` 这类 route group

## HeroUI 使用原则

- 优先使用 `@heroui/react` 提供的基础组件
- 交互和外观定制优先通过 props 与 inline Tailwind class 完成
- 不要围绕 HeroUI 再包一层大型设计系统，先保持组件使用直接、可读

## 页面职责

### 首页

- 产品说明
- 模板公司介绍
- CTA 到创建项目

### 创建项目页

- 输入产品名
- 官网
- 一句话介绍
- 目标用户
- 竞品
- 期望交付

### 项目总览

- 项目状态
- 当前 workflow 阶段
- 最近 artifacts
- 下一步操作

### Context 页面

- approved facts
- approved decisions
- constraints
- open questions

### Deliverables 页面

- 最终结构化交付物
- markdown / notion 导出入口

### Timeline 页面

- workflow steps
- approver actions
- retry / reject / approve 历史

## Zustand 使用边界

`Zustand` 只负责客户端状态：

- timeline 筛选状态
- UI 面板开关
- 本地查看偏好
- 表单草稿

不要用 `Zustand` 持有长期服务端真相：

- `project`
- `approved_context`
- `handoff_artifacts`
- `workflow_run`
- `delivery_package`

这些数据应由服务端 procedure 获取并刷新。

## 数据获取约束

- 前端通过 `oRPC + TanStack Query` 获取和更新服务端数据
- `TanStack Query` 负责 query、mutation、cache、invalidation
- `Zustand` 不负责持有长期 server state
- 需要乐观更新时，优先基于 `TanStack Query` mutation 生命周期实现

## 前端模块建议

- `modules/projects`
- `modules/workflow`
- `modules/context`
- `modules/deliverables`
- `modules/company-templates`

每个模块尽量同时包含：

- server-facing queries/actions
- UI 组件
- feature-local schemas
- feature-local stores（如果确实需要）
