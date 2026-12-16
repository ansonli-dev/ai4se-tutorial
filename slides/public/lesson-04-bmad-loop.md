# 第 04 课 · 用 BMad Loop 编排工单

对应第 31–33 页。先用 BMad Method 确认工单的目标、依赖和验收条件。Loop 读取就绪项，编排隔离执行、验证、按策略评审和提交。需求争议、合入政策及生产授权由各自的责任人处理。

## 选对安装路径

核对 [运行要求](https://github.com/bmad-code-org/bmad-loop#requirements)和[安装指南](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/setup-guide.md)。安装执行器和配置项目是两步。以下为上游 uv 安装命令，团队复用时应记录实际安装的版本。

```sh
uv tool install "bmad-loop[tui] @ git+https://github.com/bmad-code-org/bmad-loop.git"
```

- **Sprint 路径**　确认 Method 版本与 `bmad-build-auto` 的兼容性。项目内用 `bmad-loop init` 配套安装技能、钩子和策略。检查 `sprint-status.yaml` 中的就绪状态。
- **v7 工单树路径**　依下面的模块流程安装，在策略中选用 tickets。不要把 Sprint 看板当作工单树的输入。

## 预检、试排和运行

[BMad Loop](https://github.com/bmad-code-org/bmad-loop) 是含配套 Skill 的独立执行器，处于测试期。固定版本并检查适配的终端、工作区隔离、验证命令和重试预算。先完成 Method 项目配置。v7 的[工单树模式](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/tickets-guide.md)仍属实验功能，勿直接套用默认 Sprint 配置。

1. v7 项目按[配置指南](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/setup-guide.md)安装 Loop 模块。可在终端用 `npx skills add bmad-code-org/bmad-loop` 安装，再在会话中执行 `/bmad setup bmad-loop` 和 `/bmad-loop-setup`。使用工单树时在 `.bmad-loop/policy.toml` 的 `[stories]` 下配置 `source = "tickets"`。
2. 在终端逐条预检，确认会派发哪些工单。后一个命令只打印执行计划。

```sh
bmad-loop validate
bmad-loop run --dry-run
```

3. 授权实际写入和提交后，才运行 `bmad-loop run`。执行器委派 [bmad-build-auto](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md) 完成单次实施，运行项目验证，按策略决定是否另开会话评审，补丁产生后重新验证。
4. 用 `bmad-loop tui` 查阶段、轮次、日志和暂缓原因。发生严重规格冲突时，`bmad-loop resolve <run-id>` 连接 [bmad-loop-resolve](https://github.com/bmad-code-org/bmad-loop/blob/main/skills/bmad-loop-resolve/SKILL.md) 与人共同澄清。环境异常先修环境，耗尽预算的任务另列，均不能当作通过。

## 用同一张工单核对每次尝试

[官方执行顺序](https://github.com/bmad-code-org/bmad-loop#how-a-story-flows)中，执行器保存工单状态和轮次。开发和评审可以在不同的临时会话中运行。

| 阶段 | 检查什么 | 不满足时 |
| --- | --- | --- |
| DEV | 本轮的工单、有效规格、基线及工作区，实施由 `bmad-build-auto` 完成 | 缺少业务裁决就暂停 |
| VERIFY | 核对规格状态、基线、非空差异和看板，再跑 `[verify]` 命令 | 将失败输出交修复会话，预算耗尽就暂缓 |
| REVIEW | 看 `[review]` 策略是否要求新会话复核，再核对评审轮数上限 | 产生补丁后，对新候选重新执行 VERIFY |
| COMMIT | 执行器把本项结果合成一次提交。核对提交、检查结果和遗留事项 | 保留未决项，合入和发布按实际授权办理 |

## 区分暂停、暂缓和积压

- [暂停处置](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/escalations-guide.md)　环境探测失败先修环境，不消耗本次尝试。CRITICAL 暂停需要人澄清规格。非隔离工作区有残留改动时，先核对现场和回退策略。
- **暂缓**　实施重试预算耗尽，检查失败记录、负责人和恢复条件。后续工单已开始也不能把本项标记为通过。
- [BMad Loop 的积压处理](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/sweep-guide.md)由终端 `bmad-loop sweep` 启动。内部 `bmad-loop-sweep` 核实条目，符合条件的工作可能进入实施和提交。待决事项用 `bmad-loop decisions` 处理。不要把内部 Skill 当成只读查询。
