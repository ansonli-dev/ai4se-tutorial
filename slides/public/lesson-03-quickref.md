# 第 03 课 · 安装与操作说明

[命令与 Skill 总表（CSV）](./lesson-03-skills.csv)与第 10 页共用同一份数据。查名称、来源和用途请用总表。以下保留安装、参数、权限、复验与故障排查细节。

**先核对项目 Harness，再选工具。** 沿用第二课的项目说明、授权范围和检查入口。换工作区后先核对实际加载的规则和基线，确认能从受检版本找到检查报告。命令按 2026 年 12 月核对。斜杠命令和 Skill 在 Agent 会话中调用，标有 sh 的代码块在终端运行。用实际值替换整个尖括号占位符。

## 1　写出可验收的规格 · 第 3–8 页

| 变更情况 | 从哪里开始 | 何时可以交接 |
| --- | --- | --- |
| 行为明确、范围小 | 直接在现有工单记录验收条件，查差异、跑检查 | 能从受检提交追到同一条行为和结果 |
| 规则有争议或跨团队 | 先澄清，再选一处维护规格，按依赖拆任务 | 责任人已确认范围，任务能逐条回查条款 |
| 已有行为回归 | 先控制线上影响，再复现、定位、修复和复测 | 原入口恢复，已补产品回归检查，并查明为何漏检 |

**写规格时回答四个问题。** 什么条件下发生什么行为？在哪里观察？哪些情况明确排除？谁批准了哪一版？每条验收条件保留稳定标识，注明最早能观察到它的检查。需要人工验收时，写明复核人、观察位置和留存的证据。

**从规格到实施计划。** 跨模块改动要写清职责、接口和依赖。涉及重试或恢复时，用时序图或状态图说明先后顺序与恢复条件。记录关键取舍和风险，按可独立核验的结果分批。每批写明前置依赖、规格版本、基线和复跑入口。实施路径改变就更新计划，预期行为改变则请规格责任人重新确认。

## 2　终端 Agent 与 Skill · 第 9–12 页

### 判断技能来源与生效范围

先在当前版本查实际入口。随客户端提供的技能在表中称为内置 Skill。`Claude`、`Codex`、`omp` 分别指 Claude Code、Codex CLI、Oh My Pi。Skill 的名字与调用语法分开读。外部插件可能带命令、角色、脚本和多项 Skill。操作手册也可能由某项 Skill 在内部选用。

在 [Claude Code](https://code.claude.com/docs/en/commands) 的本地终端，`/skills` 不列[随附技能](https://code.claude.com/docs/en/skills#bundled-skills)。[Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) 用 `$` 点名[系统或项目技能](https://developers.openai.com/codex/skills/)。[OpenCode](https://opencode.ai/docs/cli/tui) 可用[自定义命令](https://opencode.ai/docs/commands/)覆盖同名入口。[Oh My Pi](https://omp.sh/docs/slash) 的 [`/skills installed`](https://omp.sh/docs/skills) 只列通过注册表安装的项。

已有项目说明时先核对内容。分叉对话不隔离文件。压缩、恢复或接手后用当前工作区、工单和原始输出复核摘要。

先在宿主内进入计划模式，查范围、约束和验证入口。审批范围明确且有独立的检查方式后，再进入执行模式，用 `/goal <目标>` 持续推进。设定目标不会扩大执行权限。

[Codex](https://developers.openai.com/codex/cli/slash-commands/) 用 `/goal pause` 暂停、`/goal resume` 接续、`/goal clear` 清除。用 [`/review`](https://github.com/openai/codex/blob/main/codex-rs/tui/src/chatwidget/review_popups.rs) 先选工作区、指定提交或比较基线。[OpenCode 的 Plan](https://opencode.ai/docs/agents/) 适合只读规划，执行前切回 Build。先确认[服务端支持目标](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/goal.ts)，它的 [`/review`](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command/review.txt) 默认查未提交改动。

### Claude Code 的目标与执行范围

Claude Code 找不到 [`/goal`](https://code.claude.com/docs/en/goal) 时，先查工作区信任状态。禁用全部钩子（`disableAllHooks`）或仅允许托管钩子（`allowManagedHooksOnly`）时无法使用。评估器只根据会话证据判断。遇到暂时故障可能重试或暂停，发消息可继续。目标达成、判定不可达或发生须人处理的错误都可能清除目标。先查原因，再核对输出。

Claude 随附的 [`/batch`](https://code.claude.com/docs/en/commands) 通常在 Git 仓库中使用。仓库外需要 Claude Code 2.1.281 或更高版本和可创建工作区的 `WorktreeCreate` 钩子。核对依赖并批准拆分计划后，可在独立工作区并行修改、测试并开 PR。`/tasks` 可管理后台任务。[`/run`](https://code.claude.com/docs/en/skills#run-and-verify-your-app) 可启动并操作应用。复杂启动流程可用 `/run-skill-generator` 记录，它会生成并提交项目技能，先核对写入与提交授权。

Claude 的 `/loop` 在打开的会话中重复执行提示。若只需查询状态，要写清只读范围、间隔与停止条件。

### Claude Code 的同名技能和评审范围

- **确认入口。** Claude Code 本地终端里，个人或项目目录下的 `code-review` [优先于随附技能](https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name)。若装入 Matt 的同名技能，`/code-review` 会调用它。别名 `/review` 未被占用时仍可调用随附版。若用 [Matt 的插件](https://github.com/mattpocock/skills/blob/main/.claude-plugin/plugin.json)，可用 `/mattpocock-skills:code-review` 点名。
- **固定受审版本。** Claude [随附评审](https://code.claude.com/docs/en/code-review-local)默认检查当前分支相对 `origin` 默认分支新增的提交和已跟踪文件的未提交改动。使用 Graphite 或 git-town 的堆叠分支时，2.1.347 起对比父分支。需要固定范围可传 `<base>...HEAD`，另查未跟踪文件。只收集意见时避免 `--fix` 和 `/simplify`，两者都能改代码。
- **复查工作区。** [`/verify`](https://code.claude.com/docs/en/skills#run-and-verify-your-app) 运行应用时可能写入 `.claude/skills/verify/SKILL.md`。仓库根目录的这项技能会覆盖随附版本，调用前查来源，运行后复查差异。

### 用 Oh My Pi 区分目标与重复执行

在[计划模式](https://omp.sh/docs/plan)中输入一次 `/plan` 只会暂停计划。若仍显示 `Plan paused`，再输入一次不带参数的 `/plan` 才完全退出。

[`/goal`](https://omp.sh/docs/goal) 默认没有令牌上限。`/goal budget <N>` 设置含已用量的总预算，耗尽后检查未完成项。`/goal set <目标>` 替换活跃目标时会清零计数、移除预算上限。

`/goal pause` 保留目标和用量。先核对已做的改动，再用 `/goal resume` 继续，或用 `/goal drop` 确认移除。暂停期间要换目标，先移除旧目标。

`/loop <次数> <重复指令>` 的次数从首轮之后算起。执行中按 `Escape` 只中断本轮，两轮之间按则暂停并清除原指令。循环开启时再输入 `/loop` 可完全关闭。

先单独跑检查，确认退出码的含义。`/loop --until '<检查命令>' <重复指令>` 在退出码为 0 时停止、为 1 时继续，`--while` 相反。其他退出码和超时会停止并报告检查异常。

[omp](https://omp.sh/docs/review) 用 `/review` 查新增缺陷，`/annotate` 把人工批注交回，`/plan-review` 针对计划。

[omp](https://omp.sh/docs/slash) 的 `/git` 可查看、暂存或提交。`/commit` 提交这次会话和子代理的改动。调用 [`/green`](https://omp.sh/docs/review) 前先核对授权。它会修复 CI 并推送。当前提交有标签时，还会将标签移到新提交并推送。

## 3　拆任务、排障与复验 · 第 13–16 页

### Matt Pocock Skills · 从讨论到工单与复验

按 [Matt Pocock 的安装说明](https://github.com/mattpocock/skills)选择插件或可编辑文件，同一宿主只装一种。以下用 Skills CLI 安装可编辑文件，选择目标宿主、`setup-matt-pocock-skills` 和所需技能。

```sh
npx skills@latest add mattpocock/skills
```

1. 在仓库中运行 `setup-matt-pocock-skills`，确认工单系统、标签和文档位置。实际调用前缀以宿主菜单为准。
2. 用 [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) 先查代码能回答的问题，再逐项确认决策。核对术语表与架构决策记录的差异。
3. 确认内容、目标位置和写入授权后，用 [to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md) 整理讨论并发布到已配置的工单系统。只需草稿时先不调用。

- 先确认写入位置和发单权限，再从父工单或已确认的规格调用 [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)。每项任务贯穿实现和验证，标明阻塞它的工单。并行前另查共享文件、状态和接口。
- 使用 [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) 时，先和负责人确认用哪个公开接口测试。一次只选一条行为，确认测试因目标行为缺失而失败，再做最小改动，通过后重构并复跑。记录修改前后的同一断言。
- Matt Pocock 的 [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) 按约定的接口实现并测试，提交到当前分支后再评审，修复另行提交。处理整张依赖图前，核对打开 PR、合并分支和关闭工单的授权。[implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) 为每张就绪工单分配独立分支与工作区，汇合后全量复核。

### pstack · 从查明影响到独立复现

[Cursor 插件](https://github.com/cursor/plugins/tree/main/pstack)可通过 `/add-plugin pstack` 安装。运行 `/setup-pstack` 配置可用模型和预算。下列入口适用于 Cursor。若在 Claude Code 安装同一插件，按[适配说明](https://github.com/cursor/plugins/blob/main/pstack/docs/harness/claude-code.md)加上插件名，如 `/pstack:poteto-mode`。依赖 Cursor 专有功能的步骤会跳过并注明原因。

在 Cursor 的 Agents 窗口或 CLI 从菜单选中 `/poteto-mode`，按回车只对本条消息生效。要[跨轮使用](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)，选 `Use as Mode`，或按 `Option+Enter`（Mac）、`Alt+Enter`（Windows）。核对输入框里的模式标记，完成后退出模式。

- [`/how`](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md) 查当前调用链。[`/why`](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md) 只从获准访问的提交、工单和文档回查设计依据，区分已有决策与推断。
- [`/blast-radius`](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) 找差异之外的依赖方，用运行结果验证兼容性假设。[`/architect`](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md) 先从调用方核对接口、类型和模块边界。
- pstack 的[缺陷修复流程](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/bug-fix.md)从原入口复现。根因明确且有快速本地测试时用 `/tdd`。同题比较多个解法用 [`/arena`](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md)，多份工作汇总用 [`/swarm`](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md)。

以下两项都是 pstack 的 `poteto-mode` 按需调用的操作手册，不能直接当成宿主命令。

- [babysit](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md)　`check` 查一次状态，`threads-only` 只处理评审讨论，`drive` 推进到可合入。先看冲突，再看讨论和 CI。
- [shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md)　每个 PR 交给独立的 Cursor 云端 Agent 验证。只合入从底层起连续通过的部分。流程可能改目标分支、变基并以 `--force-with-lease` 推送，先核对仓库保护规则、远端授权和补丁是否仍与验证时一致。

## 4　选择规格与开发工作流 · 第 17–21 页

先定交付后是否继续维护规格，以及规格与实现不一致时由谁裁定。规格、计划与任务要对齐时看 Spec Kit，维护现行规格的增量时看 OpenSpec。分步实施与交接可查 Superpowers，跨角色拆工单可查 BMad。

### GitHub Spec Kit

已有 uv 时，可按[快速开始](https://github.github.com/spec-kit/quickstart.html)安装。先保存可回退的工作区基线，再按[已有项目指南](https://github.github.com/spec-kit/how-to/existing-projects.html)核对当前目录和可能被覆盖的文件。

```sh
uv tool install specify-cli
specify init --here
```

初始化时选目标宿主，也可在第二条命令末尾加 `--integration claude` 或 `--integration codex`。[流程文档](https://github.github.com/spec-kit/reference/agentic-sdd.html)中的点号是通用记法。下表按 [Claude Code](https://github.github.com/spec-kit/integrations/claude.html) 列出入口，[Codex](https://github.github.com/spec-kit/integrations/codex.html) 改用 `$speckit-specify` 等。每步先审产物再继续。

| 命令 | 对照的产物与决定 |
| --- | --- |
| `/speckit-constitution` | 先记录适用于项目的工程原则 |
| `/speckit-specify` | 核对 spec.md 的行为、范围和验收条件。存在歧义时用 `/speckit-clarify` 写回结论 |
| `/speckit-plan` | 核对 plan.md 的接口和技术约束。用 `/speckit-checklist` 查需求是否清晰完整 |
| `/speckit-tasks` | 从 tasks.md 回查条款。按需用 `/speckit-analyze` 查规格、计划、任务之间的冲突 |
| `/speckit-implement` | 授权后按依赖实施并运行检查。用 `/speckit-converge` 把未完成项追加到任务中 |

### OpenSpec 2.x

用 npm 时按[项目说明](https://github.com/Fission-AI/OpenSpec)确认 Node.js 版本至少为 22.20.0。第一条命令全局安装 CLI。第二条在项目根目录执行，选择目标宿主。[2.1 起](https://openspec.dev/docs/upgrade-2-1)新项目默认将技能装到用户目录。若要把技能保留在仓库里，第二条改用 [`openspec init --scope project`](https://openspec.dev/docs/setup)。

```sh
npm install -g @fission-ai/openspec@latest
openspec init
```

下列流程按 [Claude Code 的入口](https://openspec.dev/docs/supported-tools)书写，Codex 改用 `$openspec-propose` 等。[2.2 起](https://github.com/Fission-AI/OpenSpec/blob/main/CHANGELOG.md#220)，更新技能后还可按[快速开始](https://openspec.dev/docs/quickstart)用 `/openspec`（Codex 用 `$openspec`）让它选择流程。已有 1.x 项目先看[命令迁移表](https://openspec.dev/docs/upgrade-to-2)。

- `/openspec-explore` 查当前规格和实际实现，标出必须保留的行为。
- `/openspec-propose` 在 `openspec/changes/` 生成提案、增量要求、任务和必要的设计。逐项审新增、修改和删除的要求。
- `/openspec-update-change` 逐份展示对现有计划产物的修改，确认后写回。只改提案和相关文档，实施另行调用。
- `/openspec-apply-change` 按任务实施，保留每项对应的检查结果。
- 默认未装 [`/openspec-verify-change`](https://openspec.dev/docs/skills)。如需核对实现与计划，在终端用 [`openspec config profile`](https://openspec.dev/docs/profiles) 勾选 `verify`，确认应用到当前项目或在项目中运行 `openspec update`。验证后仍需实际跑测试。
- 验收后用 [`/openspec-archive-change`](https://github.com/Fission-AI/OpenSpec/blob/main/skills/openspec-archive-change/SKILL.md)。有增量时确认是否同步。选择同步会先合入现行规格，校验通过后再归档。跳过同步可能漏掉新条款。若只想同步，变更仍在进行时可用 `/openspec-sync-specs`。归档后核对 `openspec/specs/` 和 `openspec/changes/archive/` 两处差异。

### Superpowers

按[上游安装说明](https://github.com/obra/superpowers)选择宿主。Claude Code 可用 `/plugin install superpowers@claude-plugins-official`。启用后，显式调用要带[插件名](https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name)，如 `/superpowers:brainstorming`。自动触发时核对当前步骤。

1. [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) 澄清目标，比较方案，把批准的取舍写入设计。
2. [writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) 读取设计，把每个任务落到文件、断言、验证命令和预期输出。每一项都能单独验收。
3. [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md) 在允许创建工作区时隔离改动。先跑基线，原有失败单独登记。

Superpowers 的 [executing-plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md) 在同一会话依次实施，最后独立复核全分支，无法委派时须标明自审。[subagent-driven-development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) 为每项任务创建新上下文，逐项审规格和代码质量，再整体复核。两条路径都要求任务大体独立，紧密耦合时先调整计划。用 [test-driven-development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md) 确认失败后再做最小实现。

Superpowers 的 [verification-before-completion](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) 要求核对本次验证的命令、完整输出和退出码。再用 [finishing-a-development-branch](https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md) 核对测试及分支处置，得到授权后才合入、发布 PR 或清理工作区。

### BMad Method v7

按[安装指南](https://docs.bmad-method.org/start/install-bmad/)用 Skills CLI 安装 core-tools 和 method 前，确认有 Node.js 22 或更高版本、npm、Git 和 uv。在终端执行下面两行，选择目标宿主并审查新增文件。

```sh
npx skills add bmad-code-org/BMAD-METHOD/skills/core-tools --skill '*'
npx skills add bmad-code-org/BMAD-METHOD/skills/method --skill '*'
```

安装后在项目会话中用 `bmad setup` 初始化，`bmad status` 核对模块和版本。按上面方式安装时，Claude Code 可输入 `/bmad setup`，Codex 输入 `$bmad setup`。若改用 Claude Code 插件安装，入口是 `/bmad-core-tools:bmad setup`。

名称以 `bmad-agent-` 开头的入口会加载角色，再向它说明要处理的问题。已经明确要执行哪项工作时，可直接调用对应的任务或工作流。

| [角色或工作流](https://docs.bmad-method.org/reference/skills-and-agents/) | 适用情况与交付物 |
| --- | --- |
| `bmad-project-context` | 接手存量仓库时把工程惯例、检查入口和已知陷阱记录在 AGENTS.md |
| `bmad-agent-pm`、`bmad-agent-architect` | 产品经理明确目标与排除项。架构师核对接口、约束、迁移与恢复决定 |
| `bmad-agent-po` | 按依赖拆分工单，确认条款、验收条件和就绪状态 |
| [`bmad-build`](https://docs.bmad-method.org/build/build-a-change/) | 交互实施一项变更，检查通过后会创建本地提交。调用前确认分支和提交权限，推送与提 PR 另行授权 |
| `bmad-qa-generate-e2e-tests`、`bmad-walkthrough` | 对已有行为补 API 或端到端检查，分段引导责任人审阅差异 |

跨工单调度见第四课第 31–33 页和[编排速查表](./lesson-04-bmad-loop.md)。

## 5　从发现缺陷到验收 · 第 22–28 页

### 提交前先看完整范围

将 `<base>` 替换为更新过的目标分支引用。

```sh
git status --short -uall
git diff
git diff --cached
git diff <base>...HEAD
```

依次查[工作区状态](https://git-scm.com/docs/git-status)、未暂存差异、已暂存差异和从共同祖先到当前提交的[分支差异](https://git-scm.com/docs/git-diff)。`-uall` 展开未跟踪目录。普通 diff 不含未跟踪文件的内容，要单独核对准备提交的新文件。

按项目说明执行测试、构建和 lint。对已配置 [Playwright](https://playwright.dev/docs/trace-viewer) 的项目，可在获准的环境中录制测试轨迹。每轮测试开始时会清空 [`outputDir`](https://playwright.dev/docs/api/class-testconfig#test-config-output-dir)（默认是 `package.json` 所在目录下的 `test-results/`）。先把要保留的旧轨迹另存到授权位置。

```sh
npx playwright test --trace on
npx playwright show-trace "<trace.zip的实际路径>"
```

在输出目录下找到本次失败用例的 `trace.zip`，打开后核对动作、快照和请求。修复后重跑同一测试，核对新结果。

### 按风险选择评审方法

先固定基线、候选版本和验收条件。约定是否允许修改、可执行的命令、时间和轮次预算。按问题选择评审方法。独立评审者先各自读同一份差异，按分工查证，汇总前不交换推断。核对意图时还要提供原工单或获批计划。

| 要解决的问题 | 工具与做法 | 判定依据 |
| --- | --- | --- |
| 规范和业务要求是否都满足 | Matt Pocock 的 [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) 分别交给两个独立评审者 | 一路按仓库规则查违规，代码坏味道另作建议。另一路查原工单或规格，确认无规格时标记未审 |
| 是否遗漏边界或测试盲区 | [bmad-code-review](https://docs.bmad-method.org/build/review-a-change/) 用 `quick` 快查，`thorough` 深查 | 深查让四位评审者独立看差异、边界、验证缺口和意图。交互时由人选补丁，非交互时默认应用明确修复。只需报告时要求 `no-code` |
| 能否证明真实失败 | pstack 的 [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) 在独立工作区尝试反例 | 每项带命令、实测和预期。换人复跑后按根因合并，单独记未覆盖项。该 Skill 不应用修复 |
| 收到有争议的意见 | Superpowers 的 [requesting-code-review](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) 发起独立复核，[receiving-code-review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md) 逐项核实 | 能证明的先修再测，有反证则说明，涉及产品选择的交责任人 |

### 让评审意见可复核

| 决定 | 需要的证据 |
| --- | --- |
| 值得报告吗 | 文件和行号、触发条件、实际与预期的差异、影响范围、是否由本次提交引入 |
| 能复核吗 | 给新会话提供规格版本、基线、候选差异、复现命令和原始输出。复跑结果不一致时，先核对受检版本、环境和断言 |
| 如何关闭 | 确认缺陷后附修复提交与复测结果。误报留下反证。既有问题注明归属与跟踪位置 |
| 何时改变方法 | 同类问题反复出现时查所有受影响位置。机械规则交给 lint，领域判断加入评审指引，再用历史改动验证 |

### 多轮评审怎样结束

1. 首轮审完整差异。每项记录触发条件、受影响行为、证据、处理人和关闭条件。BMad 把明确修法、既有缺陷和待定决策分开。当前变更新引入的问题不能按既有问题暂缓。
2. 后续轮次对照上次候选和新提交，重跑原反例，检查同根因的其他位置。已关闭项有新证据才重开。
3. 基线、规格或影响范围变化时，标出失效结论，重审相关部分。在合入候选上重跑必需检查。
4. 阻塞项关闭且验证充分才交审批。无进展、相互抵消或预算耗尽时，保留未决项并升级处理。没有反例不能证明所有路径都正确。

[Claude Code 团队的评审实践](https://claude.dev/blog/solving-code-review-at-anthropic/)把必需 CI、代码评审、安全评审、风险审批和合入队列分开。三轮后回看方案是该团队的做法。采用 [Claude Code 托管评审](https://code.claude.com/docs/en/code-review) 时，先在基线或默认分支维护 REVIEW.md，写清重点路径、重要缺陷和忽略项。另查分支规则是否要求相应检查通过。

## 6　从合入到线上反馈 · 第 29–37 页

### 核对 PR、合入候选和部署版本

已登录 GitHub CLI 且当前分支已关联 PR 时，先看[受审提交](https://cli.github.com/manual/gh_pr_view)和[必需检查](https://cli.github.com/manual/gh_pr_checks)。若 GitHub Actions 失败，再用对应的运行编号查[失败日志](https://cli.github.com/manual/gh_run_view)。

```sh
gh pr view --json baseRefOid,headRefOid,reviewDecision
gh pr checks --required --watch
gh pr checks --required --json name,state,link
```

评审状态为空或没有必需项时，先回查仓库规则。检查的 `link` 若指向 GitHub Actions，取 `/actions/runs/` 后的运行 ID 填入 `<run-id>`，勿填 PR 号或作业 ID。如有重跑，用 `--attempt <次数>` 指定同一次尝试。外部 CI 按链接回原平台核对。

```sh
gh run view <run-id> --log-failed
```

核对受检提交时，把 `--log-failed` 换成 `--log`，查完整日志里的检出记录。对打开且可合并的 PR，[`pull_request` 工作流](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request)中的 `actions/checkout` 默认检出临时合并提交。若实际检出版本不明，先补证。合入队列产生新组合提交后，另查该提交的结果。将构建产物摘要关联到获批的发布记录，核对目标环境与授权人。

合入审批、环境保护和目标资源授权分别核对。使用 OIDC 时，云端还要验证身份令牌与角色信任关系。

如目标是 Kubernetes，用[当前上下文](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/)和[当前配置](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_view/)核对集群地址。按获批发布记录填入 Deployment 名称和命名空间，读取 [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) 的 `metadata.uid`、修订注解 `deployment.kubernetes.io/revision` 和 `spec.selector`。

```sh
kubectl config current-context
kubectl config view --minify
kubectl get deployment/<name> -n <ns> -o yaml
```

确认修订与发布记录一致后，用正整数填入 `<n>` 来[跟踪指定修订](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/)。填 0 会跟踪最新修订。若已被替代，停下核对发布决定。把 `spec.selector` 的全部条件按[标签选择器语法](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/)用逗号连接，填入 `<selector>`。

```sh
kubectl rollout status deployment/<name> -n <ns> --revision=<n>
kubectl get rs,pods -n <ns> -l '<selector>' -o yaml
```

筛出修订注解与 `<n>` 匹配的副本集。按 [`metadata.ownerReferences`](https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/) 中的 UID 确认副本集属于目标 Deployment、Pod 属于该副本集。将本批各 [Pod](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/) 的名称依次填入 `<pod>`，按容器名核对 `status.containerStatuses` 中的 `imageID`。

```sh
kubectl get pod <pod> -n <ns> -o yaml
```

若运行时标识和构建记录不能直接对应，先核对平台和镜像摘要的映射。确认制品后做冒烟检查，验证基本可用性。无法确认或冒烟失败就暂停开放。通过后按授权开放首批。先查停止条件，再按约定的窗口、对照组、样本量和放量标准决定能否扩大范围。暂停放量、回退制品和处置已写入的数据分别核对授权。

### 线上调查与反馈

异常达到预设条件后，记录窗口、受影响版本与授权范围。先控制影响。对每个故障假设写出预期现象和能推翻它的观察结果，再查运行记录或受控复验。只读调查在证据充分、超时或权限不足时退出，交代已确认的事实、待查项和停止原因。改变生产状态另需授权。

用 [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) 固定复现入口。把可执行脚本放在工作区外。先在已知正常和异常版本上试跑，确认能稳定区分且区间内变化方向明确，再在独立、干净的工作区做 [Git 二分](https://git-scm.com/docs/git-bisect)。

可约定正常返回 0、目标异常返回 1、当前修订不可测返回 125。脚本自身遇到命令缺失或权限错误时，返回 128 中止自动二分。直接传回 127 或 126 可能导致误判。

```sh
git bisect start <异常提交> <正常提交>
git bisect run "<检查脚本绝对路径>"
```

若跳过了临界提交，保留整个候选集合。记录候选或中止原因后，用 `git bisect reset` 退出。复查候选和相邻版本，确认触发机制。

- **实现偏差**　改实现并保留能从原入口复现的回归检查。
- **环境偏差**　核对目标环境与获批配置，按授权校正后复跑原检查。
- **评审漏检**　取出当时的改动，让专家标注缺陷，再隐藏答案回放。同步跟踪漏报、误报、回退和事故。[Anthropic 评测流程](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
- **规格偏差**　由责任人更新有效版本，重新判断哪些计划、检查和发布决定仍适用。

### 宿主排查与技能更新

Claude 随附的 `/doctor` 检查安装、配置和扩展，修改前先看诊断。`/debug` 读取会话调试日志，临时开启时从当时开始捕获。`/rewind` 恢复支持的会话或文件检查点，无法撤销已发生的线上部署。Codex 的 `$skill-creator` 可创建或修订技能。pstack 的 [eval 手册](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/eval.md)用于比较技能或提示改动。先固定判定条件，能自动验证的先执行，其余按匿名输出比较。

### 把复盘结论写回工作流

从工单的就绪时间和接手时间算出交接等待时长，另记澄清和返工的原因。对比改进前后时，固定起止点、任务范围和验收口径，同时看交付时间、发布失败率和恢复时间。

- Matt Pocock 的 [retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) 从会话提出项目入口和检查改进。pstack 的 [reflect](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md) 把可复用经验指向已有 Skill。确认目标目录并获批后修改副本，保留插件缓存原件。
- [bmad-retrospective](https://docs.bmad-method.org/reference/skills-and-agents/) 核对整个 Epic 的交付证据。目标未达则重排工作，不能只按工单关闭数量验收。

## 交付与接手 · 第 38–40 页

| 阶段 | 交接时核对什么 | 何时停下或退回 |
| --- | --- | --- |
| 规格与任务 | 从条款标识和版本找到实施任务与验收方法 | 预期有歧义时请责任人澄清，暂缓受影响的任务 |
| 实现与复验 | 在新提交上复跑原反例，复查新差异和受影响的行为 | 仍能复现就返修，无法验证则记录原因和待查范围 |
| 发布与维护 | 对照受检提交和运行制品，从实际入口核对行为，再比较灰度与对照结果 | 观察不足时不扩大范围，触发停止条件时按授权暂停或回退 |

**交给下一次执行**　把规格版本与条款标识、受检提交和实际制品、复跑入口与结果写回同一工单。列出未验证范围、待决事项和确认人，标明接手人、授权范围和恢复条件。第四课第 17–18 页区分恢复会话与重新派工。
