# 第 03 课 · 规格驱动开发操作速查

**先选路径，再选工具。** 入口和命令按 2026 年 12 月核对。斜杠命令和 Skill 在 Agent 会话中调用，标有 sh 的代码块在终端运行。用实际值替换整个尖括号占位符，逐条确认命令的适用条件。

| 变更情况 | 从哪里开始 | 何时可以交接 |
| --- | --- | --- |
| 行为明确、范围小 | 直接在现有工单记录验收条件，查差异、跑检查 | 能从受检提交追到同一条行为和结果 |
| 规则有争议或跨团队 | 先澄清，再选一处维护规格，按依赖拆任务 | 责任人已确认范围，任务能逐条回查条款 |
| 已有行为回归 | 先控制线上影响，再复现、定位、修复和复测 | 原入口恢复，已补产品回归检查，并查明为何漏检 |

## 1　计划 · 第 4–12 页

先在宿主内进入计划模式，查范围、约束和验证入口。审批范围明确且有独立的检查方式后，再进入执行模式，用 `/goal <目标>` 持续推进。

| 宿主 | 计划入口 | 管理目标 | 检查改动 |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/commands) | `/plan` | [`/goal` 查看，`/goal clear` 清除](https://code.claude.com/docs/en/goal) | `/diff`、`/code-review`、`/security-review` |
| [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) | `/plan` | `/goal` 查看，`/goal pause` 暂停，`/goal resume` 恢复，`/goal clear` 清除 | `/review` 选择工作区或基线分支 |
| [OpenCode](https://opencode.ai/docs/cli/tui) | `/agents` 选 [Plan](https://opencode.ai/docs/agents/)，执行时切回 Build | [`/goal pause` 暂停，`/goal resume` 恢复，`/goal clear` 清除](https://github.com/anomalyco/opencode/blob/dev/packages/tui/src/feature-plugins/prompt/goal.tsx) | [`/review`](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command.ts) 默认审未提交改动 |
| [Oh My Pi](https://omp.sh/docs/best-practices) | `/plan`，先退出再启用目标 | [`/goal show` 查看，`/goal pause` 暂停，`/goal resume` 恢复，`/goal drop` 移除](https://omp.sh/docs/goal) | `/git` 查看差异，`/review` 审本地或 PR |

### 在 CLI 里查命令、模式和随附技能

先在当前版本查实际入口。随客户端提供的技能在表中称为内置 Skill。`Claude`、`Codex`、`omp` 分别指 Claude Code、Codex CLI、Oh My Pi。Skill 的名字与调用语法分开读。外部插件可能带命令、角色、脚本和多项 Skill。操作手册也可能由某项 Skill 在内部选用。

| 宿主 | 项目与权限 | 会话与执行 | 查找和调用 Skill |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/commands) | `/init` 起草 CLAUDE.md，`/memory` 查现行约定，`/permissions` 调整审批规则 | `/context` 查占用，`/compact` 摘要，`/branch` 分出对话，`/resume` 恢复，`/tasks` 看后台任务 | `/skills` 按来源筛选，查[随附技能](https://code.claude.com/docs/en/skills#bundled-skills)和命令表中的 Skill 标记 |
| [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) | `/init` 起草 AGENTS.md，`/permissions` 核对读写和审批范围 | `/compact` 压缩，`/fork` 分出对话，`/resume` 恢复，`/agents` 切换会话，`/subagents` 查看子线程 | `/skills` 浏览可用项，用 `$` 点名。`$skill-installer`、`$skill-creator` 属于[系统技能](https://developers.openai.com/codex/skills/) |
| [OpenCode](https://opencode.ai/docs/cli/tui) | `/init` 引导配置 AGENTS.md。`/agents` 切换 [Plan 与 Build](https://opencode.ai/docs/agents/)。Explore 只读搜索 | `/sessions` 选会话，`/new` 新建，`/undo` 撤销上一轮消息及相关改动，`/redo` 恢复 | [skill 工具](https://opencode.ai/docs/skills/)按需载入 SKILL.md。[自定义命令](https://opencode.ai/docs/commands/)可覆盖内置命令 |
| [Oh My Pi](https://omp.sh/docs/slash) | `/init` 起草 AGENTS.md，`/extensions` 查已加载内容与来源 | `/jobs` 查后台，`/tree` 切会话分支，`/fork` 复制会话，`/handoff` 生成交接摘要并压缩 | [`/skill:<name>`](https://omp.sh/docs/skills) 显式选技能。`/skills installed` 查注册表安装项，`/skills learned` 查自主学习项 |

已有项目说明时先核对内容。分叉对话不隔离文件。压缩、恢复或接手后用当前工作区、工单和原始输出复核摘要。同名指令可能来自不同插件。Claude Code 也可能清除目标，原因包括判定不可达或运行失败。结束后核对原因、输出和未完成项。

### 同一个开发步骤，入口怎样搭配

| 对照页 | CLI 命令与内置 Skill | 外部选择 | 产物与停止条件 |
| --- | --- | --- | --- |
| 计划 · 12 | `/plan` 给出待决问题，Explore 查当前行为 | pstack 的 `how`、`why`，Matt 的 `grill-with-docs` | 能查证的先列依据，争议交确认人 |
| 设计 · 24 | omp 在计划模式用 `/plan-review` 重开计划 | Superpowers 的 `writing-plans` 或 Spec Kit 的 `/speckit.plan` | 查条款、接口和验证入口。缺项回到规格或计划 |
| 构建 · 32 | Claude 随附 `/batch` 拆同类改动，`/run` 运行应用 | Matt 的 `implement-spec` 查依赖图，`tdd` 逐条实现 | 只并行独立工作，授权后才能写入或开 PR |
| 评审 · 41 | `/diff` 查改动，Claude 随附 `/code-review` 查缺陷、`/verify` 看运行结果 | Matt 的 `code-review`、BMad 的 `bmad-code-review` 或 pstack 的 `interrogate` | 对同一版候选复现。修复后复测并重审新差异 |
| 部署 · 56 | omp `/git` 查暂存区，`/green` 可修复 CI 并推送 | pstack 的 `poteto-mode` 可跟进或合入 PR | 推送后更新受审版本。线上发布需环境授权 |
| 维护 · 68 | Claude 随附 `/debug` 查会话，Codex 随附 `$skill-creator` 更新技能 | Matt 的 `diagnosing-bugs` 复现，pstack 的 `reflect` 回顾流程 | 区分产品故障与宿主异常，固定回归检查 |

第 25、52、75 页分别画出规格到任务、实现到复验、发布到维护的调用顺序。跨工单调度见第四课第 31–33 页和[编排速查表](./lesson-04-bmad-loop.md)。

### 六套外部工具怎样分工

按项目选择一条主流程，其余 Skill 按需补位。宿主提供会话和工具，插件、项目脚手架或技能包提供具体流程。在 [OpenCode](https://opencode.ai/docs/skills/) 中，检查 `.opencode/skills/<目录>/SKILL.md` 的用途及相邻脚本。先确认能否写文件、运行检查、发布工单或提交代码。

| 工具 | 何时引入 | 重点查阅页 |
| --- | --- | --- |
| GitHub Spec Kit | 规格、计划和任务之间容易漏项 | 13、17 |
| OpenSpec | 团队需要长期维护现行行为与改动历史 | 18、72 |
| Superpowers | 从获批设计出发，分步实施和验证 | 23、31、47、51 |
| BMad Method | 产品、架构、工单和评审需要明确分工 | 19–20、43、70 |
| Matt Pocock Skills | 追问需求、按行为拆工单、独立复核和复盘 | 10、28–29、36、42、64、70 |
| pstack | 查改动影响、复现缺陷、对抗评审、跟进 PR 和复盘 | 11、35、44、56、68、70 |

### 需要把讨论整理为工单时

确认信任来源后，按 [Matt Pocock 的安装说明](https://github.com/mattpocock/skills)选择宿主和所需 Skill。

```sh
npx skills@latest add mattpocock/skills
```

1. 在仓库中运行 `setup-matt-pocock-skills`，确认工单系统、标签和文档位置。实际调用前缀以宿主菜单为准。
2. 用 [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) 先查代码能回答的问题，再逐项确认决策。核对术语表与架构决策记录的差异。
3. [to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md) 会整理讨论并发布到已配置的工单系统。先确认内容、目标位置和写入授权。若仅需草稿，保留本地记录即可。

### 接手既有项目时用 pstack 查影响

[Cursor 插件](https://github.com/cursor/plugins/tree/main/pstack)可通过 `/add-plugin pstack` 安装。`/setup-pstack` 配置可用模型和预算，`/poteto-mode` 按任务选择流程。下列入口适用于 Cursor。与其他终端协作时，交接同一份规格、基线和候选差异。

- [`/how`](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md) 查当前调用链。[`/why`](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md) 回查设计依据，区分能找到的决策与推断。
- [`/blast-radius`](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) 找差异之外的依赖方，用运行结果验证兼容性假设。[`/architect`](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md) 先从调用方核对接口、类型和模块边界。

## 2　设计 · 第 13–25 页

**规格至少能回答四个问题**。什么条件下发生什么行为？在哪里观察？哪些情况明确排除？谁批准了哪一版？每个验收条件保留稳定标识。下面四条路径按项目选用。

### GitHub Spec Kit

已有 uv 时，可按[快速开始](https://github.github.com/spec-kit/quickstart.html)安装。先保存可回退的工作区基线，再按[已有项目指南](https://github.github.com/spec-kit/how-to/existing-projects.html)核对当前目录和可能被覆盖的文件。

```sh
uv tool install specify-cli
specify init --here
```

下表采用[官方流程文档](https://github.github.com/spec-kit/reference/agentic-sdd.html)的记法。Codex 对应 `$speckit-specify`，其他宿主以已安装的 Skill 名为准。一次调用一步，先审产物再继续。

| 命令 | 对照的产物与决定 |
| --- | --- |
| `/speckit.constitution` | 先记录适用于项目的工程原则 |
| `/speckit.specify` | 核对 spec.md 的行为、范围和验收条件。存在歧义时用 `/speckit.clarify` 写回结论 |
| `/speckit.plan` | 核对 plan.md 的接口和技术约束。用 `/speckit.checklist` 查需求是否清晰完整 |
| `/speckit.tasks` | 从 tasks.md 回查条款。按需用 `/speckit.analyze` 查规格、计划、任务之间的冲突 |
| `/speckit.implement` | 授权后按依赖实施并运行检查。用 `/speckit.converge` 把未完成项追加到任务中 |

### OpenSpec 2.x

按[项目说明](https://github.com/Fission-AI/OpenSpec)核对 Node.js 版本和安装方式。使用 npm 时，第一条命令会全局安装 CLI，第二条在项目中生成配置。

```sh
npm install -g @fission-ai/openspec@latest
openspec init
```

按[快速开始](https://openspec.dev/docs/quickstart)在 Claude Code 中调用下列 Skill。Codex 以 `$` 开头。已有 1.x 项目先看[命令迁移表](https://openspec.dev/docs/upgrade-to-2)。

- `/openspec-explore` 查当前规格和实际实现，标出必须保留的行为。
- `/openspec-propose` 在 `openspec/changes/` 生成提案、增量要求、任务和必要的设计。逐项审新增、修改和删除的要求。
- `/openspec-update-change` 根据已确认的新决定修订计划产物，再查关联条款和任务。
- `/openspec-apply-change` 按任务实施，保留每项对应的检查结果。
- 按[技能参考](https://openspec.dev/docs/skills)确认当前安装项。可选的 `/openspec-verify-change` 检查实现与计划的一致性，仍需实际运行测试。
- 验收后用 `/openspec-archive-change`。如有增量先核对同步决定，必要时由 `/openspec-sync-specs` 合入现行要求。检查 `openspec/specs/` 和 `openspec/changes/archive/` 两处差异。

### Superpowers

按[上游安装说明](https://github.com/obra/superpowers)选择宿主。Claude Code 可用 `/plugin install superpowers@claude-plugins-official`。先核对已启用的技能，再确认自动触发的是哪一步。

1. [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) 澄清目标，比较方案，把批准的取舍写入设计。
2. [writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) 读取设计，把每个任务落到文件、断言、验证命令和预期输出。每一项都能单独验收。
3. [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md) 在允许创建工作区时隔离改动。先跑基线，原有失败单独登记。

### BMad Method v7

按[安装指南](https://docs.bmad-method.org/start/install-bmad/)安装 core-tools 和 method，确认 uv 可用。若使用 Skills CLI，在终端按需执行下面两行，选择目标宿主并审查新增文件。完成安装后，在会话中执行 `bmad setup`，用 `bmad status` 核对当前项目和模块。

```sh
npx skills add bmad-code-org/BMAD-METHOD/skills/core-tools --skill '*'
npx skills add bmad-code-org/BMAD-METHOD/skills/method --skill '*'
```

| [角色或工作流](https://docs.bmad-method.org/reference/skills-and-agents/) | 适用情况与交付物 |
| --- | --- |
| `bmad-project-context` | 接手存量仓库时把工程惯例、检查入口和已知陷阱记录在 AGENTS.md |
| `bmad-agent-pm`、`bmad-agent-architect` | 产品经理明确目标与排除项。架构师核对接口、约束、迁移与恢复决定 |
| `bmad-agent-po` | 按依赖拆分工单，确认条款、验收条件和就绪状态 |
| `bmad-build` | 交互实施一项清楚的变更。小改动可直接走这一步 |
| `bmad-qa-generate-e2e-tests`、`bmad-walkthrough` | 对已有行为补 API 或端到端检查，分段引导责任人审阅差异 |

## 3　构建 · 第 26–36 页

- 从父工单或已确认的规格调用 [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)。每项任务贯穿实现和验证，标明阻塞它的工单。发布前确认写入位置。并行前另查共享文件、状态和接口。
- 使用 [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) 时，一次只选一条行为。先确认测试因目标行为缺失而失败，再做最小改动，通过后重构并复跑。记录修改前后的同一断言。
- Matt Pocock 的 [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) 适合执行选定的规格或工单。[implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) 读取整张依赖图，每张就绪工单用独立分支与工作区。汇合后全量复核。它可能打开 PR、合并分支和关闭工单，先核对授权。
- Superpowers 的 [executing-plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md) 在同一会话依次实施，最后复核全分支。[subagent-driven-development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) 为每项任务创建新上下文，逐项审规格和代码质量，再整体复核。两条路径都可用 `test-driven-development` 先证实失败，再做最小实现。
- pstack 的[缺陷修复流程](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/bug-fix.md)从原入口复现。根因明确且有快速本地测试时用 `/tdd`。同题比较多个解法用 [`/arena`](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md)，多份工作汇总用 [`/swarm`](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md)。

### 同类改动与依赖图

Claude 随附的 [`/batch`](https://code.claude.com/docs/en/commands) 先提出拆分计划，批准后可在独立工作区并行修改、运行测试并打开 PR。涉及前置依赖时先检查任务图。`/tasks` 只报告后台工作。Claude 随附的 `/run` 可启动并操作应用。项目启动方式特殊时，`/run-skill-generator` 会为 `/run` 和 `/verify` 写一项项目技能，先审查生成的脚本和权限。

### 用 Oh My Pi 区分目标与重复执行

[目标和循环](https://omp.sh/docs/goal)的停止依据不同。`/goal budget <N>` 指定目标总令牌预算，耗尽只说明预算用完。`/loop --until '<检查命令>' <重复指令>` 在退出码为 0 时停止、为 1 时继续，`--while` 相反。其他退出码和超时会停止并报告检查异常。先单独跑检查确认其退出码语义。

## 4　测试、评审与验收 · 第 37–52 页

### 提交前先看完整范围

```sh
git status --short
git diff
git diff --cached
git diff <base>...HEAD
```

依次查[工作区状态](https://git-scm.com/docs/git-status)、未暂存差异、已暂存差异和从共同祖先到当前提交的[分支差异](https://git-scm.com/docs/git-diff)。普通 diff 不含未跟踪文件。用更新过的目标分支引用替换 `<base>`。

按项目说明执行测试、构建和 lint。对已配置 [Playwright](https://playwright.dev/docs/trace-viewer) 的项目，可在允许记录轨迹的环境中重放失败过程。打开对应轨迹，先查失败动作和快照，再查实际发出的请求。

```sh
npx playwright test --trace on
npx playwright show-trace <trace.zip的实际路径>
```

### 看清同名评审的实际动作

Claude 随附的 `/code-review` 默认查当前差异，`/review` 是别名。加 `--fix` 可应用修复，`/simplify` 也会改代码。需要固定受审版本时只收集意见。另用 `/verify` 观察运行效果。Matt 的同名技能按下表分路查漏。[omp](https://omp.sh/docs/review) 用 `/review` 查新增缺陷，`/annotate` 把人工批注交回，`/plan-review` 针对计划。

### 按风险选择评审方法

先固定基线、候选版本和验收条件。规定只读或可修复、允许执行的命令、时间和轮次预算。选择能回答当前问题的方法，避免把几套流程无条件叠加。

| 要解决的问题 | 工具与做法 | 判定依据 |
| --- | --- | --- |
| 规范和业务要求是否都满足 | Matt Pocock 的 [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) 分别交给两个独立评审者 | 一路查仓库规则，一路查原工单或规格。没有规格时明确标记未审 |
| 是否遗漏边界或测试盲区 | [bmad-code-review](https://docs.bmad-method.org/build/review-a-change/) 用 `quick` 快查，`thorough` 深查 | 深查让四位评审者独立看差异、边界、验证缺口和意图。只需要报告时要求 `no-code`，自动模式可能应用明确修复 |
| 能否证明真实失败 | pstack 的 [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) 在独立工作区尝试反例 | 每项带命令、实测和预期。换人复跑后按根因合并，单独记未覆盖项。该 Skill 不应用修复 |
| 收到有争议的意见 | Superpowers 的 [requesting-code-review](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) 发起独立复核，[receiving-code-review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md) 逐项核实 | 能证明的先修再测，有反证则说明，涉及产品选择的交责任人 |

### 多轮评审怎样结束

1. 首轮审完整差异。每项记录触发条件、受影响行为、证据、处理人和关闭条件。BMad 把明确修法、既有缺陷和待定决策分开。当前变更新引入的问题不能按既有问题暂缓。
2. 后续轮次对照上次候选和新提交，重跑原反例，检查同根因的其他位置。已关闭项有新证据才重开。
3. 基线、规格或影响范围变化时，标出失效结论，重审相关部分。在合入候选上重跑必需检查。
4. 阻塞项关闭且验证充分才交审批。无进展、相互抵消或预算耗尽时，保留未决项并升级处理。没有反例不能证明所有路径都正确。

### 让评审意见可复核

| 决定 | 需要的证据 |
| --- | --- |
| 值得报告吗 | 文件和行号、触发条件、实际与预期的差异、影响范围、是否由本次提交引入 |
| 能复核吗 | 在新会话提供规格和差异。pstack 的 [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) 会复跑命令，只报告有运行证据的问题 |
| 如何关闭 | 确认缺陷后附修复提交与复测结果。误报留下反证。既有问题注明归属与跟踪位置 |
| 何时改变方法 | 同类问题反复出现时查所有受影响位置。机械规则交给 lint，领域判断加入评审指引，再用历史改动验证 |

[Claude Code 团队的评审实践](https://claude.dev/blog/solving-code-review-at-anthropic/)把必需 CI、代码评审、安全评审、风险审批和合入队列分开。三轮后回看方案是该团队的做法。采用 [Claude Code 托管评审](https://code.claude.com/docs/en/code-review) 时，先在基线或默认分支维护 REVIEW.md，写清重点路径、重要缺陷和忽略项。另查分支规则是否要求相应检查通过。

## 5　部署 · 第 53–61 页

Superpowers 的 [verification-before-completion](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) 要求核对本次验证的命令、完整输出和退出码。再用 [finishing-a-development-branch](https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md) 核对测试及分支处置，得到授权后才合入、发布 PR 或清理工作区。

### 只查状态还是推动合入

[omp](https://omp.sh/docs/slash) 的 `/git` 可查看、暂存或提交。`/commit` 提交这次会话和子代理的改动。`/green` 会尝试修复并推送。Claude 随附 `/loop` 重复执行提示，查询任务要限定只读范围和停止时间。

pstack 的 `poteto-mode` 包含两份操作手册，名称不能直接当成宿主命令。

- [babysit](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md)　`check` 查一次状态，`threads-only` 只处理评审讨论，`drive` 推进到可合入。先看冲突，再看讨论和 CI。
- [shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md)　需要独立验证能力和远端写权限。按依赖从底层开始，仅合入连续通过验证的部分。仍需核对仓库保护规则和部署授权。

已登录 GitHub CLI 且当前分支已关联 PR 时，先看[受审提交](https://cli.github.com/manual/gh_pr_view)和[必需检查](https://cli.github.com/manual/gh_pr_checks)。若 GitHub Actions 失败，再用对应的运行编号查[失败日志](https://cli.github.com/manual/gh_run_view)。

```sh
gh pr view --json baseRefOid,headRefOid,reviewDecision
gh pr checks --required --watch
gh run view <run-id> --log-failed
```

合入队列产生新组合提交后，另查该提交的结果。将构建产物摘要关联到获批的发布记录，核对目标环境与授权人。

如目标是 Kubernetes，先核对[当前上下文](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/)，再核对命名空间和[指定修订](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/)。选取该修订的实际 [Pod](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/)，逐容器查 status.containerStatuses 中的 imageID。

```sh
kubectl config current-context
kubectl rollout status deployment/<name> -n <ns> --revision=<n>
kubectl get pod <pod> -n <ns> -o yaml
```

若运行时标识和构建记录不能直接对应，先核对平台和镜像摘要的映射。确认制品后做冒烟检查。扩大开放范围前，按事先约定的窗口、对照组、样本量和停止条件复核结果。

## 6　维护 · 第 62–75 页

先控制影响，用 [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) 固定复现入口。只有当已知正常与异常版本且症状能稳定区分时，才在独立、干净的工作区做 [Git 二分](https://git-scm.com/docs/git-bisect)。

```sh
git bisect start <异常提交> <正常提交>
git bisect run <检查脚本路径>
```

可约定脚本正常返回 0、异常返回 1、无法判断返回 125。若跳过了临界提交，保留整个候选集合。记录结果后用 `git bisect reset` 退出。复查相邻版本，确认触发机制。

- **实现偏差**　改实现并保留能从原入口复现的回归检查。
- **评审漏检**　取出当时的改动，让专家标注缺陷，再隐藏答案回放。同步跟踪漏报、误报、回退和事故。[Anthropic 评测流程](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
- **规格偏差**　由责任人更新有效版本，重新判断哪些计划、检查和发布决定仍适用。

### 宿主排查与技能更新

Claude 随附的 `/doctor` 检查安装、配置和扩展，修改前先看诊断。`/debug` 读取会话调试日志，临时开启时从当时开始捕获。`/rewind` 恢复支持的会话或文件检查点，无法撤销已发生的线上部署。Codex 的 `$skill-creator` 可创建或修订技能。pstack 的 [eval 手册](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/eval.md)用于比较技能或提示改动。先固定判定条件，能自动验证的先执行，其余按匿名输出比较。

### 把复盘结论写回工作流

- Matt Pocock 的 [retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) 从会话提出项目入口和检查改进。pstack 的 [reflect](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md) 把可复用经验指向已有 Skill，确认后再改。
- [bmad-retrospective](https://docs.bmad-method.org/reference/skills-and-agents/) 核对整个 Epic 的交付证据。目标未达则重排工作，不能只按工单关闭数量验收。

**交接时一并保留**　规格版本与条款标识、受检提交和实际制品、复跑入口与结果、未验证范围、待决事项和确认人。
