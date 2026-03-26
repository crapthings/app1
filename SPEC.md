# AI Company OS Spec Index

这份文件现在只作为总览入口使用，详细内容已经拆分到 `AGENTS.md` 和 `docs/`。

## 文档入口

- [AGENTS.md](/Users/monsterstep/dev/app1/AGENTS.md): 给 Codex / agent 的执行约束、技术栈和实现边界
- [docs/product.md](/Users/monsterstep/dev/app1/docs/product.md): 产品定义、模板公司、MVP 范围
- [docs/architecture.md](/Users/monsterstep/dev/app1/docs/architecture.md): 技术架构、分层、状态流、权限边界
- [docs/domain-model.md](/Users/monsterstep/dev/app1/docs/domain-model.md): 领域对象、信息分层、artifact 结构
- [docs/api.md](/Users/monsterstep/dev/app1/docs/api.md): oRPC routers、procedure、中间件
- [docs/frontend.md](/Users/monsterstep/dev/app1/docs/frontend.md): 页面结构、Zustand 使用边界、UI 状态约定
- [docs/database.md](/Users/monsterstep/dev/app1/docs/database.md): 业务表和 Drizzle 建模方向
- [docs/prompts.md](/Users/monsterstep/dev/app1/docs/prompts.md): 部门职责、prompt 输入输出、mock LLM 约定
- [docs/roadmap.md](/Users/monsterstep/dev/app1/docs/roadmap.md): MVP 验证路径和后续演进

## 当前项目结论

- MVP 采用 `Next.js` 单体全栈
- 接口采用 `oRPC`
- 认证采用 `Better Auth`
- 客户端状态采用 `Zustand`
- 数据库采用 `PostgreSQL + Drizzle`
- 不在 MVP 阶段引入独立 `Python API / worker`

## 使用方式

如果后面要继续生成项目骨架，优先让 agent 阅读顺序如下：

1. `AGENTS.md`
2. `docs/product.md`
3. `docs/architecture.md`
4. `docs/domain-model.md`
5. `docs/api.md`

剩余文档按需要加载。
