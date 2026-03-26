# Roadmap

## MVP 第一阶段

目标：先把 `AI Growth Copy Studio` 跑通。

验证路径：

1. 创建项目
2. 运行 workflow
3. 审批 / 驳回步骤
4. 查看 approved context
5. 查看最终 deliverables

## 第一轮验证

手动创建 3 个项目：

- 你的产品官网文案
- 你的 waitlist 外联邮件
- 一个虚拟 SaaS 产品案例

观察：

- 流程是否稳定
- 交付是否可读
- 审批链是否顺畅

## 第二轮验证

找 3 个真实外部用户：

- 收产品资料
- 跑相同流程
- 记录修改意见和交付满意度

## 后续演进方向

当这些信号出现时，再考虑拆执行层：

- workflow 耗时明显变长
- 需要稳定重试和并发调度
- 需要更强后台作业能力
- 需要把 orchestration 独立复用

## 非 MVP 项

- 独立 Python worker
- 外部复杂队列
- 自动发布系统
- 重型多租户计费
