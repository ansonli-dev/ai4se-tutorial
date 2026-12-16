# 五课自绘图逐页核查

2026 年 12 月 16 日，从五课 229 页中找出修订前使用课程自绘图的 76 页，包括正文 52 页、封面和章节页 24 页。下表按放映页码统计，一页并排两张原图仍算一页。点击页码查看课件源码，点击图件查看放映用的完整文件。作者与许可见[来源清单](../NOTICE.md)。

| 处理方式 | 页数 | 判断依据 |
| --- | ---: | --- |
| 发布方原图 | 57 | 原图已画出要讲的关键关系。保留作者给出的示例、界面、编号、图例和数据。 |
| 原文截图 | 13 | 原始证据在网页的代码块、表格、界面、内嵌图或论文原表中。保留相关内容和读图所需的上下文。 |
| 官方图源 | 1 | 按 MCP 官方提供的 Mermaid 图源排版，保留参与方、消息方向和可选分支。 |
| 对照表与交互表 | 3 | 需要逐项对照责任和条件，或回到多节课程查证。同一主题在一页内读完。 |
| 重新自绘 | 2 | 资料没有覆盖本页需要同时比较的关系。图中单列统计口径和适用范围。 |

## 两张自绘图的依据

- [第二课第 61 页](../slides/public/figures/lesson-02-sources/61-cost-scope.svg)沿用同一观察截止点。沿行看一项工作到哪一步，沿列核对哪些项目进入完整用时、完成项数和成本。斜纹表示截至观察日仍未达到可合并条件。线长只示意进程，未填入虚构的测量值。
- [第五课第 11 页](../slides/public/figures/lesson-05-sources/portable-history.svg)上下对齐工作台记录和新会话输入。蓝色标出优先选入的历史，虚线标出可回查的消息，紫色单列新提示。下方列明不会复制的状态，图中预算仅适用于 T3 Code。

两图参考 [Anthropic 的事件收件箱](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives)按行追踪状态的画法，以及 [OpenAI 的会话裁剪与摘要图](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory)对齐处理前后内容的画法。具体判断依据见下表。

## 12 月 17 日补充的开发流程图

第三课新增的[三张流程图](../slides/components/LifecyclePath.vue)单独记录。各工具文档分别说明自己的操作，工具间如何交接、遇到什么结果要回到哪一步，由课程补充。图中从左向右读操作和产物，紫色箭头标出返工路径。

| 放映页 | 资料依据 | 图中要追踪的决定 |
| --- | --- | --- |
| [03·25](../slides/lesson-03.md#L695) | [Claude Code](https://code.claude.com/docs/en/commands) 和 [Spec Kit](https://github.github.com/spec-kit/reference/agentic-sdd.html) | 分析出歧义后，先澄清规格，再重排受影响的任务。 |
| [03·52](../slides/lesson-03.md#L1490) | [Matt Pocock 的 tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)、[Claude Code](https://code.claude.com/docs/en/commands) 和 [pstack 的 interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) | 独立复核找到反例后，补失败测试，再检查修复后的新差异。 |
| [03·75](../slides/lesson-03.md#L2102) | [Oh My Pi](https://omp.sh/docs/review)、[pstack 的 babysit 手册](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md) 和 [Kubernetes Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) | 发布触及停止条件后先控制影响，再定位原因并重新评审修复。 |

第四课用 BMad Loop 的[看板](../slides/public/figures/spec/bmad-loop-dashboard.png)、[工单流程原文截图](../slides/public/figures/spec/bmad-loop-stages.png)和[待决事项界面](../slides/public/figures/spec/bmad-loop-decision.png)说明同一执行器的不同阶段。两张终端图均在原图旁放大了要读的字段。

## 12 月 16 日逐页记录

先核原文能否直接回答本页问题，再对照放映画面、替代文本、图外提示和讲者备注。复查时从课件反查来源，区分图上可见的事实与课程补充的操作要求。正常放映时，读图所需的关键字段、数字和状态直接出现在主图、同屏特写或中文提示中。

### 01 · LLM 与单个 Agent 的运行原理（14 页）

| 页码 | 图件或形式 | 原文与依据 | 选用理由与讲解范围 |
| --- | --- | --- | --- |
| [01·01](../slides/lesson-01.md#L1) | [原图](../slides/public/figures/chapters/openai-codex-loop.svg) | [OpenAI · Unrolling the Codex agent loop](https://openai.com/index/unrolling-the-codex-agent-loop/#the-agent-loop) | 白底矢量原图，两个出口与回路清晰。模型提出请求和应用核验授权的分工由封面文案补充。 |
| [01·03](../slides/lesson-01.md#L52) | [原图](../slides/public/figures/chapters/openai-function-calling.png) | [OpenAI · Function calling](https://developers.openai.com/api/docs/guides/function-calling#the-tool-calling-flow) | 五步编号直接区分模型请求和应用执行，保留天气查询和输出。左侧第 3 步由应用执行函数。 |
| [01·04](../slides/lesson-01.md#L72) | [原图](../slides/public/figures/lesson-01-sources/hf-greedy-search.png) | [Patrick von Platen / Hugging Face · 贪心解码](https://huggingface.co/blog/how-to-generate#greedy-search) | OpenAI 说明词元切分，Hugging Face 的概率树还能沿红线核对每次追加后如何重新选择。 |
| [01·08](../slides/lesson-01.md#L171) | [原图](../slides/public/figures/chapters/openai-context-window.png) | [OpenAI · Conversation state](https://developers.openai.com/api/docs/guides/conversation-state#managing-context-for-text-generation) | 三列原图把历史带入和窗口上限放在一起，剪刀线直接定位边界。 |
| [01·14](../slides/lesson-01.md#L313) | [原图](../slides/public/figures/chapters/openai-agent-memory.jpg) | [OpenAI Cookbook · Session Memory](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory#why-context-management-matters) | 原图用同一问题对比有无记忆，保留完整对话。图外提示看 OFF 与 ON 两列末句，后页再说明存储与检索。 |
| [01·21](../slides/lesson-01.md#L478) | [原图](../slides/public/figures/chapters/langchain-agent-model-harness.svg) | [LangChain · Agents](https://docs.langchain.com/oss/python/langchain/agents#core-components) | 与深色扉页相容的原始矢量图。六种能力环绕模型，正文再展开执行环境和权限。 |
| [01·31](../slides/lesson-01.md#L724) | [官方图源](../slides/public/figures/lesson-01-sources/mcp-tools-message-flow.svg) | [MCP · 工具消息流（2026-07-28）](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#message-flow) | 协议架构图说明连接，工具规范另有原生时序图。按原文完整排版，保留发现、选择、调用和可选订阅。 |
| [01·33](../slides/lesson-01.md#L770) | [原图](../slides/public/figures/chapters/langgraph-static-interrupt.png) | [LangGraph · Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts#using-langsmith-studio) | 真实界面同时显示开始、暂停位置和结束节点。恢复条件由课程另述，右侧面板边界为原图原貌。 |
| [01·34](../slides/lesson-01.md#L790) | [原图1](../slides/public/figures/lesson-01-sources/anthropic-auto-approval.png) · [原图2](../slides/public/figures/lesson-01-sources/anthropic-interruptions.png) | [Anthropic · Claude Code 自动批准与中断](https://www.anthropic.com/research/measuring-agent-autonomy#experienced-users-in-claude-code-auto-approve-more-frequently-but-interrupt-more-often) | 原引文讨论自主性。研究中的两张曲线显示自动批准和人工干预可同时上升，标明两种分母。启动机制和后台条件由课程补充。 |
| [01·35](../slides/lesson-01.md#L815) | [原图](../slides/public/figures/lesson-01-sources/aws-retry-catch.png) | [AWS Step Functions · 错误与回退](https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-handling-error-conditions.html) | 错误处理总则给出筛选与上限，配套教程的控制台原图能同时追查重试记录和实际进入的回退分支。 |
| [01·38](../slides/lesson-01.md#L890) | [原图](../slides/public/figures/lesson-01-sources/anthropic-claude-code-data-flow.svg) | [Anthropic · Claude Code 本地数据流](https://code.claude.com/docs/en/data-usage#local-claude-code-data-flow-and-dependencies) | OpenAI 追踪说明哪些字段可能写入记录。Claude Code 官方图直接把必需请求和可选上报分开，额外留存点在图外说明。 |
| [01·40](../slides/lesson-01.md#L941) | [原图](../slides/public/figures/lesson-01-sources/openai-codex-goal-lifecycle.png) | [OpenAI Cookbook · Codex 目标生命周期，图 3](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex#how-goals-are-designed-in-codex) | SDK 文档给出单次循环出口。Cookbook 图 3 区分完成、暂停、预算受限与清除。对预算框内有歧义的标注，按原文单独说明。 |
| [01·41](../slides/lesson-01.md#L966) | [原图](../slides/public/figures/chapters/openai-goals-evidence-loop.png) | [OpenAI Cookbook · Using Goals in Codex，图 1](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex) | 上下两排分别展示已有答复和证据达标，底部回路突出复核与改进。 |
| [01·48](../slides/lesson-01.md#L1131) | [原图](../slides/public/figures/lesson-01-sources/anthropic-quality-layers.png) | [Anthropic · 多层质量检查](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents) | 课程小结没有单独引文。回查本节所引 Anthropic 评测文章，用其三层图解释自动检查、人工审阅和线上证据各能发现什么。 |

### 02 · Agent 与项目 Harness（29 页）

| 页码 | 图件或形式 | 原文与依据 | 选用理由与讲解范围 |
| --- | --- | --- | --- |
| [02·01](../slides/lesson-02.md#L1) | [原图](../slides/public/figures/chapters/jain-behavioral-harness.png) | [Naresh Jain · Behavioral harness](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheInnerLoopBehavioralHarness) | 插件、测试、服务与模拟依赖构成可复验的项目环境。另一张候选 DevTools 图用于第四课第 9 页。 |
| [02·03](../slides/lesson-02.md#L53) | [原图](../slides/public/figures/chapters/gitlab-pipeline-stages.png) | [GitLab · Pipeline stages](https://docs.gitlab.com/ci/pipelines/#group-jobs-by-stage-or-needs-configuration) | 提供从构建、测试到部署的主线。绿色状态属于作业，业务预期和制品版本仍须另核。原图 CC BY-SA 4.0。 |
| [02·04](../slides/lesson-02.md#L73) | [原图](../slides/public/figures/lesson-02-sources/cucumber-example-map.png) | [Matt Wynne · Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/#how-it-works) | 蓝卡与绿卡保留规则和行为的对应关系，粉卡隔开尚待确认的问题。 |
| [02·05](../slides/lesson-02.md#L98) | [原文截图](../slides/public/figures/lesson-02-sources/cucumber-gherkin-steps.png) | [Cucumber · Gherkin](https://cucumber.io/docs/gherkin/reference/#and-but) | 截取 Gherkin 原文完整场景，保留前置条件、动作及可观察结果。观察边界由课程补充。 |
| [02·14](../slides/lesson-02.md#L317) | [原图](../slides/public/figures/lesson-02-sources/pactflow-can-i-deploy.png) | [PactFlow · Can I Deploy](https://pactflow.io/blog/can-i-deploy/) | SmartBear 原图展示比对错误，PactFlow 命令原图同时列明候选、环境、对端版本和结果。 |
| [02·17](../slides/lesson-02.md#L392) | [原图](../slides/public/figures/lesson-02-sources/argocd-architecture.png) | [Argo CD · 协调架构](https://argo-cd.readthedocs.io/en/stable/operator-manual/architecture/) | 原图把合入、控制器和目标集群分开。用文档说明补足自动同步的配置条件。 |
| [02·18](../slides/lesson-02.md#L417) | [原图](../slides/public/figures/chapters/openai-knowledge-limits.webp) | [OpenAI · The limits of agent knowledge](https://openai.com/index/harness-engineering/#agent-legibility-is-the-goal) | 对照哪些依据已经可查、哪些还留在个人沟通中。下一页再用 Diátaxis 原图区分文档职责。该图反映作者团队当时的接入条件。 |
| [02·24](../slides/lesson-02.md#L560) | [原图](../slides/public/figures/lesson-02-sources/github-reviews-and-checks.png) | [GitHub · 合入前的评审和检查](https://github.blog/changelog/2024-12-03-improved-pull-request-merge-experience-now-in-public-preview/) | 原图同时给出待批准、检查失败和无合并冲突三种状态，能区分人工与自动入口。 |
| [02·25](../slides/lesson-02.md#L585) | [原文截图](../slides/public/figures/lesson-02-sources/kubernetes-check-service.png) | [Kubernetes · 调试 Service](https://kubernetes.io/zh-cn/docs/tasks/debug/debug-application/debug-service/#does-the-service-exist) | Diátaxis 原图说明指南用途。Kubernetes 中文指南保留两次查询之间的完整操作，能比较调整前后。 |
| [02·26](../slides/lesson-02.md#L610) | [原文截图](../slides/public/figures/lesson-02-sources/python-docs-version.png) | [Python 3.8.20 · 版本提示](https://docs.python.org/zh-cn/3.8/whatsnew/3.8.html) | 中文文档在同一画面保留旧版变更记录和稳定版入口，便于区分历史与现行依据。 |
| [02·27](../slides/lesson-02.md#L633) | [原图](../slides/public/figures/chapters/atlassian-sprints.webp) | [Atlassian · Sprints](https://www.atlassian.com/agile/scrum/sprints) | 可读出多项工作与迭代边界的关系。独立验收属于课程补充，时间条带不证明已通过验收。 |
| [02·29](../slides/lesson-02.md#L676) | 对照表 | [Scrum.org · 框架图](https://www.scrum.org/resources/what-scrum-module)、[验收条件与完成定义](https://www.scrum.org/resources/blog/what-difference-between-definition-done-and-acceptance-criteria) | 框架图缺少单项验收条件，原文按维度区分两者。用同一张表比较范围、责任与证据。 |
| [02·30](../slides/lesson-02.md#L703) | [原图](../slides/public/figures/chapters/boeckeler-continuous-feedback.png) | [Birgitta Böckeler · Continuous feedback](https://martinfowler.com/articles/harness-engineering.html#TimingKeepQualityLeft) | 下方路径把运行数据送回下一轮工作。图中是作者的设计设想，实际效果还需部署数据验证。 |
| [02·32](../slides/lesson-02.md#L748) | [原文截图](../slides/public/figures/lesson-02-sources/google-sre-slo-window.png) | [Google SRE Workbook · 附录 A 的可用性条目](https://sre.google/workbook/slo-document/#slis-and-slos) | SRE 原章的曲线讲延迟分位数。附录 A 原表将窗口、分子、分母及目标放在一起。 |
| [02·33](../slides/lesson-02.md#L773) | [原图](../slides/public/figures/lesson-02-sources/google-cloud-kayenta.png) | [Google Cloud · Kayenta 分流](https://cloud.google.com/blog/products/gcp/introducing-kayenta-an-open-automated-canary-analysis-tool-from-google-and-netflix?hl=en) | Google SRE 的分版本曲线留到第三课做放量判断。Kayenta 原图标有基线、候选和分流，适合先介绍对照组。 |
| [02·36](../slides/lesson-02.md#L848) | [原图](../slides/public/figures/chapters/boeckeler-change-lifecycle.png) | [Birgitta Böckeler · Change lifecycle](https://martinfowler.com/articles/harness-engineering.html#TimingKeepQualityLeft) | 从左侧的事前指引读到中间的执行者，再看右侧检查如何反馈结果。 |
| [02·37](../slides/lesson-02.md#L868) | [原图](../slides/public/figures/lesson-02-sources/claude-bash-permission.png) | [Anthropic · Claude Code 命令授权](https://code.claude.com/docs/en/permissions#permission-system) | 原始授权框保留真实命令和四种选择，可直接区分本次授权与后续匹配。 |
| [02·42](../slides/lesson-02.md#L991) | [原图](../slides/public/figures/lesson-02-sources/playwright-report-assertion.png) | [Playwright · HTML 测试报告](https://playwright.dev/docs/running-tests#test-reports) | 报告原图同时显示执行环境、检查入口、超时、断言行号和预期与实测差异。 |
| [02·44](../slides/lesson-02.md#L1041) | [原图](../slides/public/figures/chapters/boeckeler-sensors-scope.png) | [Birgitta Böckeler · Sensors across the path to production](https://martinfowler.com/articles/sensors-for-coding-agents.html#OverviewOfAllSensorsUsed) | 能辨清团队需维护的检查阶段与实验覆盖边界。不要据图推断已在线上取得效果。 |
| [02·47](../slides/lesson-02.md#L1111) | [原图](../slides/public/figures/chapters/boeckeler-sidecar.png) | [Birgitta Böckeler · Sensors sidecar](https://martinfowler.com/articles/sensors-for-coding-agents.html#AppendixAboutTooling) | 配置在哪里维护、工具如何接入一目了然。服务器门禁由后续页面补足，原图未画出。 |
| [02·50](../slides/lesson-02.md#L1181) | [原图](../slides/public/figures/lesson-02-sources/microsoft-language-servers.png) | [Microsoft · VS Code 语言服务器](https://code.visualstudio.com/api/language-extensions/language-server-extension-guide) | 对照第一课的 MCP 架构。微软原图同时画出两种语言的客户端、服务端和消息方向，图外再区分两套协议的能力。 |
| [02·51](../slides/lesson-02.md#L1206) | [原图](../slides/public/figures/lesson-02-sources/github-actions-event-runners.png) | [GitHub Actions · 事件与作业](https://docs.github.com/en/actions/get-started/understand-github-actions#the-components-of-github-actions) | 原引状态文档说明跳过仍可报告成功。Actions 原图分开展示事件、两个作业及各步骤，门禁判定另按状态文档核对。 |
| [02·53](../slides/lesson-02.md#L1256) | [原图](../slides/public/figures/lesson-02-sources/github-status-by-commit.png) | [GitHub · 提交与检查状态](https://docs.github.com/en/pull-requests/reference/status-checks) | 原页是课程归纳。GitHub 列表将不同状态直接标在对应提交旁，能看出一次检查无法代表其他版本。 |
| [02·55](../slides/lesson-02.md#L1304) | [原图](../slides/public/figures/chapters/anthropic-eval-roadmap.webp) | [Anthropic · Roadmap to Excellent Evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#maintain-and-use-the-eval-long-term) | 三栏把评测集、评测 Harness 和维护区分开。勿将图中的评测 Harness 与受评的项目 Harness 等同。 |
| [02·56](../slides/lesson-02.md#L1324) | [原文截图](../slides/public/figures/lesson-02-sources/swe-bench-table-9.png) | [Jimenez 等 · SWE-bench 表 9](https://arxiv.org/pdf/2310.06770v3#page=17) | 原页是课程归纳。论文表 9 同时给出代码与安装依赖的起点、失败转通过和持续通过两组测试，完整保留原表及表注。 |
| [02·57](../slides/lesson-02.md#L1349) | [原图](../slides/public/figures/lesson-02-sources/github-failed-setup.png) | [GitHub Actions · 作业日志](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs#viewing-logs-to-diagnose-failures) | GitHub 原图精确标出作业准备阶段失败，适合讲解故障位置与验收结论的区别。四步排查次序移到图外。 |
| [02·61](../slides/lesson-02.md#L1445) | [自绘](../slides/public/figures/lesson-02-sources/61-cost-scope.svg) | [成本口径参照 Naresh Jain](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheEconomicsOfConsistentOutcomes) | Jain 图 6 只统计自主运行成本和用时，原文明确排除维护与后续修复。在同一截止点对齐三条时间线和核算表，区分用时、完成比例与总成本。 |
| [02·62](../slides/lesson-02.md#L1470) | [原图](../slides/public/figures/lesson-02-sources/langsmith-experiment-regressions.png) | [LangSmith · 实验对比](https://docs.langchain.com/langsmith/compare-experiment-results#view-regressions-and-improvements) | LangSmith 的比较视图在同一画面给出汇总与逐项回归，适合检查均值掩盖的退化。采用、撤回与审批条件由课程补充。 |
| [02·63](../slides/lesson-02.md#L1495) | [原图](../slides/public/figures/lesson-02-sources/github-review-blocked.png) | [GitHub · 评审与合入状态](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/dismissing-a-pull-request-review) | 原页是课程归纳。GitHub 评审界面展示要求修改如何阻止合入。规格、候选及检查证据的关联由课程另行说明。 |

### 03 · 用 Agent 做规格驱动开发（19 页）

| 页码 | 图件或形式 | 原文与依据 | 选用理由与讲解范围 |
| --- | --- | --- | --- |
| [03·01](../slides/lesson-03.md#L1) | [原图](../slides/public/figures/chapters/anthropic-sdlc-bottleneck.png) | [Anthropic · The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#code-is-no-longer-the-bottleneck) | 用两行图引出为什么构建提速后仍需要交接和验收。时间宽度表达作者的判断，不能用于估算项目收益。与正文第 3 页的生命周期图不同。 |
| [03·04](../slides/lesson-03.md#L75) | [原图](../slides/public/figures/chapters/azure-user-story.png) | [Microsoft Learn · Azure Boards](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow?view=azure-devops#define-user-stories) | 图中已有问题标题，描述与验收条件尚未填写，可用来区分现状、预期和未确认项。经办人与有权确认者须分开核实。 |
| [03·05](../slides/lesson-03.md#L95) | [原文截图](../slides/public/figures/spec/sre-availability-window.png) | [Google SRE Workbook · 表 2-2](https://sre.google/workbook/implementing-slos/#calculations-for-slis) | 表 2-2 同时给出七天窗口、请求范围和状态过滤条件。原表保留，备注提示括号缺失。 |
| [03·09](../slides/lesson-03.md#L215) | [原文截图](../slides/public/figures/spec/anthropic-intent-draft.png) | [Anthropic · intent.md](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s1:~:text=Capture%20as%20intent.md) | 原文意图记录同时呈现草稿状态、约束和待决问题。授权与阻塞范围由课程补充。 |
| [03·13](../slides/lesson-03.md#L342) | [原文截图](../slides/public/figures/spec/speckit-story.png) | [Spec Kit · 规格模板](https://github.com/github/spec-kit/blob/main/templates/spec-template.md) · [MIT](../slides/public/figures/references/SPEC-KIT-MIT.txt) | 从原模板中核对独立测试和验收条件的区别。 |
| [03·14](../slides/lesson-03.md#L362) | [原图](../slides/public/figures/spec/atlassian-page-history.png) | [Atlassian · Confluence 页面历史](https://confluence.atlassian.com/conf718/page-history-and-page-comparison-views-1129688733.html#PageHistoryandPageComparisonViews-Accessthepagehistory) · [Anthropic · 规格与设计](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2) · [Anthropic · 权威来源](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Legacy%20systems%20and%20the%20source%20of%20truth) · [GitHub · 委托范围](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped) | 所引手册说明每件产物须有权威源。Confluence 原界面可指认当前版、历史版与修改人，审批另核。 |
| [03·22](../slides/lesson-03.md#L599) | [原图](../slides/public/figures/spec/aws-idempotent-response.png) | [AWS Builders’ Library · 幂等请求](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Anthropic · 收件箱](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) | AWS 第 2 张时序图显示响应丢失后同标识重试，能区分缺回执与未执行。与第四课迟到请求分开讲。 |
| [03·23](../slides/lesson-03.md#L626) | [原文截图](../slides/public/figures/spec/superpowers-steps.png) | [writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) · [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) · [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md) · [Superpowers](https://github.com/obra/superpowers) · [MIT](../slides/public/figures/spec/SUPERPOWERS-MIT.txt) | 原文说明每步操作的粒度。课程补充设计批准与执行基线的交接。 |
| [03·26](../slides/lesson-03.md#L719) | [原图](../slides/public/figures/chapters/azure-boards-develop.png) | [Microsoft Learn · Azure Boards](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow?view=azure-devops#update-status-with-the-board-or-taskboard) | 图中展示从分析到开发的交接，无法展示批次依赖和获准修改范围。移动卡片只说明任务状态发生了变化。 |
| [03·27](../slides/lesson-03.md#L739) | [原文截图](../slides/public/figures/spec/anthropic-plan-proof.png) | [Anthropic · plan.md](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=What%20it%20looks%20like%20%28plan.md%29) | 计划原文将修改文件、实施顺序、风险与核验方式放在一起。课程另说如何划定批次。 |
| [03·29](../slides/lesson-03.md#L796) | [原文截图](../slides/public/figures/spec/matt-parallel.png) | [implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) · [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) · [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) · [MIT](../slides/public/figures/spec/MATT-POCOCK-MIT.txt) | 原文要求每张工单使用独立工作区，并在报告完成前同步集成分支。 |
| [03·30](../slides/lesson-03.md#L830) | [原文截图](../slides/public/figures/spec/anthropic-verifier.png) | [Anthropic · verifier.md](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Parallel%20sessions%20and%20subagents) | 原文 verifier.md 列出了可用工具和仅限报告的约束，能看到工具能力和操作授权的差别。 |
| [03·37](../slides/lesson-03.md#L1051) | [原图](../slides/public/figures/chapters/azure-test-links.png) | [Microsoft Learn · Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/requirements-traceability?view=azure-devops#bug-traceability) | 图中可从单项结果回到缺陷和需求，受检候选仍需核对构建版本。 |
| [03·45](../slides/lesson-03.md#L1294) | [原文截图](../slides/public/figures/spec/gitlab-separate-pipelines.png) | [GitLab · 分别检查](https://docs.gitlab.com/ci/pipelines/merge_trains/) · [Anthropic · 产品检查与配置评测](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s4) | GitLab 原图直观展示分开通过、一起失败。产品与 Agent 配置的分开验收沿用 Anthropic 手册。 |
| [03·53](../slides/lesson-03.md#L1514) | [原图](../slides/public/figures/chapters/azure-deploy-targets.png) | [Microsoft Learn · Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops#deploy-changes-into-production) | 多个实际目标环境与状态清晰，提醒部署成功及开放条件仍需分别判断。 |
| [03·55](../slides/lesson-03.md#L1559) | [原文截图](../slides/public/figures/spec/gitlab-combined-pipelines.png) | [GitLab · Merge train](https://docs.gitlab.com/ci/pipelines/merge_trains/#merge-train-workflow) · [GitHub · 合入队列](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) | GitHub 合入队列正文论述组合变化，GitLab 配套原图逐条标出组合，接续第 40 页。 |
| [03·62](../slides/lesson-03.md#L1758) | [原图](../slides/public/figures/chapters/google-sre-support-tickets.webp) | [Google SRE Workbook · 图 2-5](https://sre.google/workbook/implementing-slos/#graph-showing-the-number-of-support-tickets-per-day) | 作者用两个异常点引出对指标覆盖范围的复核。工单数与预算消耗是同日观测，不可表述成因果。许可 CC BY-NC-ND 4.0。 |
| [03·67](../slides/lesson-03.md#L1884) | [原图](../slides/public/figures/spec/anthropic-incident-review.png) | [Anthropic · Claude Tag](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s6:~:text=Claude%20on%20call%20with%20Claude%20Tag) | 原图展示调查假设、获准回滚和指标恢复。图外区分目标、规格、实现、环境与检查偏差的接手方。 |
| [03·74](../slides/lesson-03.md#L2077) | [原图](../slides/public/figures/spec/azure-work-item-links.png) | [Microsoft Learn · Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops#traceability-and-linking) · [Anthropic · 跨阶段产物](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) | 手册阐明跨阶段产物。Azure DevOps 原图进一步给出工作项、代码、构建和发布的关联，核验效力由课程说明。 |

### 04 · Agent 编排与运行（10 页）

| 页码 | 图件或形式 | 原文与依据 | 选用理由与讲解范围 |
| --- | --- | --- | --- |
| [04·01](../slides/lesson-04.md#L1) | [原图](../slides/public/figures/chapters/temporal-processes.png) | [Tom Wheeler / Temporal · Durable Execution](https://temporal.io/blog/what-is-durable-execution) | 三段进程记录显示执行中断后的接续。进程与工作项的归属关系由课程另行说明。 |
| [04·08](../slides/lesson-04.md#L169) | [原文截图](../slides/public/figures/references/spec-kit-commands.png) | [GitHub Spec Kit · Command overview](https://github.github.com/spec-kit/reference/agentic-sdd.html#command-overview) | 原命令表能对照规格、计划、拆分、实施和复核。版本有效性由课程补充。 |
| [04·09](../slides/lesson-04.md#L192) | [原图](../slides/public/figures/references/openai-codex-browser-validation.png) | [Google SRE](https://sre.google/sre-book/monitoring-distributed-systems/) · [OpenAI](https://openai.com/index/harness-engineering/) | Google SRE 解释黑盒观测。OpenAI 的时序原图能直接读出操作、前后快照和复验。 |
| [04·10](../slides/lesson-04.md#L215) | [原图](../slides/public/figures/references/aws-async-poll.png) | [AWS Compute Blog · 异步轮询](https://aws.amazon.com/blogs/compute/composing-aws-step-functions-to-abstract-polling-of-asynchronous-services/) | 原图有真实的轮询回路和成功、超时出口。授权、补证和返工条件由课程另列。 |
| [04·22](../slides/lesson-04.md#L498) | [原图](../slides/public/figures/references/cursor-deployment-options.png) | [Cursor · Self-Hosted Machines](https://cursor.com/blog/self-hosted-machines) | 同一台电脑可以将任务交给托管或自管的执行机。图中分开的是管理方，机器的物理位置另查。 |
| [04·28](../slides/lesson-04.md#L636) | [原图](../slides/public/figures/references/aws-retry-after-delete.png) | [Temporal](https://docs.temporal.io/activity-definition#idempotency) · [AWS](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) | Temporal 说明幂等要求。AWS 的第三张时序图还画出了另一客户端删除资源的时点，能区分历史响应和当前状态。 |
| [04·39](../slides/lesson-04.md#L895) | [原文截图](../slides/public/figures/references/reproducible-quickstart.png) | [定义](https://reproducible-builds.org/docs/definition/) · [入门图](https://reproducible-builds.org/docs/getting-started/) | 定义页只有文字，入门指南的完整原始流程图给出了两次构建、排查差异与改变条件的回路。 |
| [04·40](../slides/lesson-04.md#L918) | [原图1](../slides/public/figures/references/github-run-gate.png) · [原图2](../slides/public/figures/references/github-deploy-gate.png) | [运行审批](https://github.blog/open-source/maintainers/github-actions-update-helping-maintainers-combat-bad-actors/) · [部署保护](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments) | 两张截图分别给出允许工作流运行和绕过部署等待的控制点，避免把运行批准混作交付批准。 |
| [04·41](../slides/lesson-04.md#L942) | [原图1](../slides/public/figures/references/azure-cfd-metrics.png) · [原图2](../slides/public/figures/references/azure-cfd-bulge.png) | [DORA](https://dora.dev/capabilities/wip-limits/) · [Microsoft](https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cumulative-flow-cycle-lead-time-guidance) | DORA 说明限制在制品，微软原图标出时间和件数两种方向，配合积压形态图辨认阻塞。 |
| [04·43](../slides/lesson-04.md#L991) | 交互表 | [6 页](../slides/lesson-04.md#L123)、[10 页](../slides/lesson-04.md#L215)、[20 页](../slides/lesson-04.md#L452)、[25 页](../slides/lesson-04.md#L567)、[32 页](../slides/lesson-04.md#L728)、[37 页](../slides/lesson-04.md#L843) | 六组职责来自本课，单篇资料没有这组划分。逐项列出可核对的记录、推进条件和决定者，点击可回查。 |

### 05 · Agent 的演进与选型（4 页）

| 页码 | 图件或形式 | 原文与依据 | 选用理由与讲解范围 |
| --- | --- | --- | --- |
| [05·08](../slides/lesson-05.md#L165) | [原图](../slides/public/figures/references/cursor-worker-original.png) | [Cursor · Self-Hosted Machines](https://cursor.com/blog/self-hosted-machines) | 保留发布方架构图，按原文补充出站建连方，区别连接的建立和调用的方向。 |
| [05·11](../slides/lesson-05.md#L236) | [自绘](../slides/public/figures/lesson-05-sources/portable-history.svg) | [T3 Code](https://github.com/pingdotgg/t3code/blob/main/docs/user/portable-handoffs.md) · [Paseo](https://github.com/getpaseo/paseo/pull/11410) | T3 Code、Paseo 均以文字说明历史交接。分层显示优先保留、引用回查、独立新提示和不复制的内容，数值只适用于 T3 Code。 |
| [05·14](../slides/lesson-05.md#L323) | 交互表 | [01·15](../slides/lesson-01.md#L333)、[02·13](../slides/lesson-02.md#L292)、[03·15](../slides/lesson-03.md#L387)、[04·20](../slides/lesson-04.md#L452) | 前四课各自提供不同的判断依据，改为可回查的记录、核验问题和缺证处置。 |
| [05·34](../slides/lesson-05.md#L822) | [原图](../slides/public/figures/references/anthropic-event-inbox.png) | [William Hu / Anthropic · Event inbox](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) | 复用第四课第 25 页的完整收件箱。此处对比重复标识和同一会话的新事件，工单匹配与重试另标。 |
