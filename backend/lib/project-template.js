import { DEFAULT_MODEL as RUNTIME_DEFAULT_MODEL } from '../context.js';

export const DEFAULT_MODEL = RUNTIME_DEFAULT_MODEL || '';

export function buildDefaultProjectDescription(name) {
  return `${name} 的持续工作空间，适合沉淀目标、任务、上下文和多轮会话。`;
}

export function buildSharedMemoryTemplate(name) {
  return `# ${name} - 项目工作台

## 一句话目标

- 用一句话写清这次想交付什么。

## 成功标准

- 列 2 到 4 条“做到什么算完成”。

## 当前范围

- 这轮要做什么
- 这轮暂时不做什么

## 关键背景

- 用户 / 场景
- 已知约束
- 外部依赖

## 工作约定

- 默认模型 / Agent 策略
- 目录结构或命名规则
- 重要链接或参考资料

## 下一步

- 先写 1 到 3 条最近要推进的动作。
`;
}
