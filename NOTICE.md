# 第三方材料与来源

本项目暂未为原创内容指定许可证。下列材料保留各自的署名和许可。资料链接用于标明出处，未标注许可的图件需向相应权利人确认使用条件。课件中的中文读图标注由放映组件叠加，点击正文主图可打开本地图件。

## 随附的许可文本

| 材料 | 许可 |
| --- | --- |
| Inter、Noto Sans SC | [Inter OFL](slides/theme/public/Inter-OFL.txt) · [Noto Sans SC OFL](slides/theme/public/NotoSansSC-OFL.txt) |
| Slidev、Phosphor 图标 | [Slidev MIT](slides/public/SLIDEV-MIT.txt) · [Phosphor MIT](slides/public/figures/PHOSPHOR-MIT.txt) |
| LangChain、OpenAI Agents SDK、Cucumber | [LangChain MIT](slides/public/figures/LANGCHAIN-MIT.txt) · [OpenAI MIT](slides/public/figures/OPENAI-MIT.txt) · [Cucumber MIT](slides/public/figures/spec/CUCUMBER-MIT.txt) |
| Google ADK、A2A | [Apache 2.0](slides/public/figures/APACHE-2.0.txt) |
| OpenTelemetry、GitHub Docs | [OpenTelemetry CC BY 4.0](slides/public/figures/OPENTELEMETRY-CC-BY-4.0.txt) · [GitHub Docs CC BY](slides/public/figures/spec/GITHUB-CC-BY.txt) |
| Diátaxis、AWS 部署流水线 | [Diátaxis CC BY-SA 4.0](slides/public/figures/lesson-02-sources/DIATAXIS-CC-BY-SA-4.0.txt) · [AWS CC BY-SA 4.0](slides/public/figures/references/AWS-CC-BY-SA-4.0.txt) |

## 图件与参考资料

按课次和放映页码列出来源。课程自制图附有资料链接时，链接指向相关知识依据。原图、改绘图和网页截图的来源分别列在对应行中。

### 01 · [LLM 与单个 Agent 的运行原理](slides/lesson-01.md)

| 页 | 图件 | 出处与相关资料 |
| ---: | --- | --- |
| 5 | [anthropic-augmented-llm.webp](slides/public/figures/anthropic-augmented-llm.webp) | [原图来源 · Anthropic · The augmented LLM](https://www.anthropic.com/research/building-effective-agents#building-block-the-augmented-llm) · 署名引用 |
| 6 | [anthropic-autonomous-agent-loop.webp](slides/public/figures/anthropic-autonomous-agent-loop.webp) | [原图来源 · Anthropic · Agents](https://www.anthropic.com/research/building-effective-agents#agents) · 署名引用 |
| 7 | [anthropic-prompt-chaining.webp](slides/public/figures/anthropic-prompt-chaining.webp) | [原图来源 · Anthropic · Prompt chaining](https://www.anthropic.com/research/building-effective-agents#workflow-prompt-chaining) · 署名引用 |
| 9 | [context-message-selection.png](slides/public/figures/context-message-selection.png) | [原图来源 · LangChain · Memory overview](https://docs.langchain.com/oss/python/concepts/memory#manage-short-term-memory) · [MIT](slides/public/figures/LANGCHAIN-MIT.txt) |
| 10 | [anthropic-context-engineering.webp](slides/public/figures/anthropic-context-engineering.webp) | [原图 · Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#context-engineering-vs-prompt-engineering) · 署名引用 |
| 11 | [prompt-spectrum.svg](slides/public/figures/lesson-01-sources/prompt-spectrum.svg) | [AI4SE 教案图 · 据 Anthropic 的指令粒度区间重绘](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#the-anatomy-of-effective-context) |
| 12 | [openai-session-trimming.jpg](slides/public/figures/openai-session-trimming.jpg)<br>[openai-session-summarization.jpg](slides/public/figures/openai-session-summarization.jpg) | [OpenAI Cookbook · Session Memory](https://developers.openai.com/cookbook/examples/agents_sdk/session_memory) · [MIT](slides/public/figures/OPENAI-MIT.txt) |
| 13 | [context-compaction.svg](slides/public/figures/lesson-01-sources/context-compaction.svg) | [原图 · Google ADK · Context compaction](https://adk.dev/context/compaction/#example-of-context-compaction) · [Apache-2.0](slides/public/figures/APACHE-2.0.txt) |
| 15 | [claude-session-context-window.webp](slides/public/figures/claude-session-context-window.webp) | [原图 · Anthropic](https://www.anthropic.com/research/managed-agents#the-session-is-not-claudes-context-window) · 署名引用 |
| 16 | [session-and-long-term-memory.png](slides/public/figures/session-and-long-term-memory.png) | [原图来源 · LangChain · Memory overview](https://docs.langchain.com/oss/python/concepts/memory) · [MIT](slides/public/figures/LANGCHAIN-MIT.txt) |
| 17 | [google-memory-bank.png](slides/public/figures/google-memory-bank.png) | [原图来源 · Google Cloud · Memory Bank](https://docs.cloud.google.com/gemini/platform/scale/memory-bank) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 18 | [anthropic-agent-memory.webp](slides/public/figures/anthropic-agent-memory.webp) | [Anthropic · Components of agent memory · 记忆表征副注改为中文](https://www.anthropic.com/research/components-of-agent-memory) · 右侧回读箭头为课程补充 · 署名引用 |
| 19 | [microsoft-standard-rag.svg](slides/public/figures/references/microsoft-standard-rag.svg) | [原图 · Microsoft Learn · Standard RAG](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-agentic#architecture) · 问答标签中文概括 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 20 | [google-rag-engine.png](slides/public/figures/references/google-rag-engine.png) | [原图 · Google Cloud · RAG Engine](https://docs.cloud.google.com/gemini/platform/build/rag-engine/rag-overview#overview) · 转换标签中文概括 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 22 | [agent-components.svg](slides/public/figures/agent-components.svg) | [原图来源 · Google Cloud · Generative AI glossary](https://docs.cloud.google.com/docs/ai-ml/generative-ai/glossary#ai-agents) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 23 | [anthropic-managed-interfaces.webp](slides/public/figures/lesson-01-sources/anthropic-managed-interfaces.webp) | [原图 · Anthropic · Scaling Managed Agents with stable interfaces](https://www.anthropic.com/research/managed-agents#decouple-the-brain-from-the-hands) · 署名引用 |
| 24 | [codex-platform-agent-stack.webp](slides/public/figures/lesson-01-sources/codex-platform-agent-stack.webp) | [原图 · OpenAI · Codex as a platform](https://developers.openai.com/blog/codex-as-a-platform#build-software-around-the-workflow) · 署名引用 |
| 25 | [instruction-scope.svg](slides/public/figures/lesson-01-sources/instruction-scope.svg) | [AI4SE 教案图 · 依据OpenAI · Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance) |
| 26 | [anthropic-skill-levels.webp](slides/public/figures/anthropic-skill-levels.webp) | [原图来源 · Anthropic · The anatomy of a skill](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) · 署名引用 |
| 27 | [skill-disclosure.svg](slides/public/figures/lesson-01-sources/skill-disclosure.svg) | [AI4SE 教案图 · 依据Agent Skills · Progressive disclosure](https://agentskills.io/home#how-do-agent-skills-work) |
| 28 | [script-evidence.svg](slides/public/figures/lesson-01-sources/script-evidence.svg) | [AI4SE 教案图 · 依据Anthropic · Skills and code execution](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills#skills-and-code-execution) |
| 29 | [adk-plugin-hooks.svg](slides/public/figures/adk-plugin-hooks.svg) | [原图来源 · Google ADK · Plugin callback hooks](https://adk.dev/plugins/#plugin-callback-hooks) · [Apache-2.0](slides/public/figures/APACHE-2.0.txt) · [Claude Code](https://code.claude.com/docs/en/plugins) |
| 30 | [mcp-host-clients.svg](slides/public/figures/references/mcp-host-clients.svg) | [源图定义 · MCP 官方架构 · Mermaid 排版](https://modelcontextprotocol.io/docs/learn/architecture) · 服务端副注中文概括 |
| 31 | [mcp-call-lifelines.svg](slides/public/figures/mcp-call-lifelines.svg) | AI4SE 教案图 · 延伸阅读 [MCP · 协议架构](https://modelcontextprotocol.io/docs/learn/architecture) |
| 32 | [claude-sdk-permissions.svg](slides/public/figures/references/claude-sdk-permissions.svg) | [原图 · Anthropic · Claude Agent SDK 权限流程](https://code.claude.com/docs/en/agent-sdk/permissions) |
| 34 | [run-dimensions.svg](slides/public/figures/lesson-01-sources/run-dimensions.svg) | [AI4SE 教案图 · 依据Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents#agents) |
| 35 | [failure-transitions.svg](slides/public/figures/lesson-01-sources/failure-transitions.svg) | [AI4SE 教案图 · 重试筛选与次数上限参见 AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html#concepts-error-handling-retrying-after-an-error) |
| 36 | [sandbox-access.svg](slides/public/figures/lesson-01-sources/sandbox-access.svg) | [AI4SE 依据 Anthropic 的 Claude Code 沙箱架构绘制](https://www.anthropic.com/engineering/claude-code-sandboxing) |
| 37 | [openai-harness-sandbox.png](slides/public/figures/openai-harness-sandbox.png) | [原图来源 · OpenAI Agents SDK · Sandbox concepts](https://openai.github.io/openai-agents-python/sandbox/guide/#how-the-pieces-fit-together) · [MIT](slides/public/figures/OPENAI-MIT.txt) |
| 38 | [retention-scope.svg](slides/public/figures/lesson-01-sources/retention-scope.svg) | [AI4SE 教案图 · 轨迹中的敏感字段参见 OpenAI Agents SDK](https://openai.github.io/openai-agents-python/tracing/#sensitive-data) |
| 39 | [google-human-review.svg](slides/public/figures/lesson-01-sources/google-human-review.svg) | [原图 · Google Cloud · Human-in-the-loop pattern](https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#human-in-the-loop-pattern) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 40 | [run-exits.svg](slides/public/figures/lesson-01-sources/run-exits.svg) | [AI4SE 教案图 · 依据OpenAI Agents SDK · Running agents](https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop) |
| 42 | [anthropic-evaluation-components.webp](slides/public/figures/references/anthropic-evaluation-components.webp) | [原图 · Anthropic · Agent 评测组成](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#the-structure-of-an-evaluation) · 任务标签中文概括 |
| 43 | [failure-spans.svg](slides/public/figures/lesson-01-sources/failure-spans.svg) | [AI4SE 教案图 · 依据MLflow · Trace concepts](https://mlflow.org/docs/latest/genai/concepts/trace/#tracedata-container-of-spans) |
| 44 | [anthropic-evaluation-components.webp](slides/public/figures/references/anthropic-evaluation-components.webp) | [原图 · Anthropic · Agent 评测组成](https://www.anthropic.com/research/demystifying-evals-for-ai-agents#the-structure-of-an-evaluation) · 任务标签中文概括 |
| 45 | [anthropic-evaluator-loop.webp](slides/public/figures/anthropic-evaluator-loop.webp) | [原图来源 · Anthropic · Evaluator–optimizer](https://www.anthropic.com/research/building-effective-agents#workflow-evaluator-optimizer) · 署名引用 |
| 46 | [google-sre-troubleshooting.webp](slides/public/figures/google-sre-troubleshooting.webp) | [原图 · Google SRE · 图 12-1](https://sre.google/sre-book/effective-troubleshooting/) · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) |
| 47 | [agent-improvement-loop-human-gates.svg](slides/public/figures/lesson-01-sources/agent-improvement-loop-human-gates.svg) | [原图 · OpenAI Cookbook · Human gates](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop#step-9-close-the-loop) · [MIT](slides/public/figures/OPENAI-MIT.txt) |

### 02 · [开发 Agent 与项目 Harness](slides/lesson-02.md)

| 页 | 图件 | 出处与相关资料 |
| ---: | --- | --- |
| 6 | [tdd-red-green-refactor.png](slides/public/figures/tdd-red-green-refactor.png) | [原图 · INTERSECT Training · CC BY 4.0](https://intersect-training.org/testing/01-introduction-to-tdd.html) · [许可](https://creativecommons.org/licenses/by/4.0/) |
| 7 | [fowler-test-pyramid.png](slides/public/figures/fowler-test-pyramid.png) | [原图 · Ham Vocke 引述 Mike Cohn · 图 2](https://martinfowler.com/articles/practical-test-pyramid.html) · [转载说明](https://martinfowler.com/faq.html) · 延伸阅读 [Ham Vocke · 测试金字塔](https://martinfowler.com/articles/practical-test-pyramid.html#TheTestPyramid) |
| 8 | [clemson-unit.svg](slides/public/figures/lesson-02-sources/clemson-unit.svg) | [Toby Clemson · 测试范围原图](https://martinfowler.com/articles/microservice-testing/#testing-unit-diagram) · [转载说明](https://martinfowler.com/faq.html) |
| 9 | [clemson-component-out-of-process.svg](slides/public/figures/lesson-02-sources/clemson-component-out-of-process.svg) | [Toby Clemson · 测试范围原图](https://martinfowler.com/articles/microservice-testing/#testing-component-out-of-process-diagram) · [转载说明](https://martinfowler.com/faq.html) |
| 10 | [clemson-integration.svg](slides/public/figures/lesson-02-sources/clemson-integration.svg) | [Toby Clemson · 测试范围原图](https://martinfowler.com/articles/microservice-testing/#testing-integration-diagram) · [转载说明](https://martinfowler.com/faq.html) |
| 11 | [11-contract-surfaces.svg](slides/public/figures/lesson-02-sources/11-contract-surfaces.svg) | AI4SE 教案图 · [PactFlow · 双向契约](https://pactflow.io/blog/bi-directional-contracts/) |
| 12 | [clemson-end-to-end.svg](slides/public/figures/lesson-02-sources/clemson-end-to-end.svg) | [Toby Clemson · 测试范围原图](https://martinfowler.com/articles/microservice-testing/#testing-end-to-end-diagram) · [转载说明](https://martinfowler.com/faq.html) |
| 13 | [merge-candidate.svg](slides/public/figures/lesson-02-sources/merge-candidate.svg) | AI4SE 教案图 · 合并提交的版本关系 · [GitHub · 状态检查](https://docs.github.com/en/pull-requests/reference/status-checks) |
| 14 | [14-version-join.svg](slides/public/figures/lesson-02-sources/14-version-join.svg) | AI4SE 教案图 · [SmartBear · 契约兼容性查询](https://support.smartbear.com/swagger/docs/contract-testing/user-guide/contract-testing/bi-directional-contract-testing/compatibility-checks/) |
| 15 | [aws-application-pipeline.svg](slides/public/figures/references/aws-application-pipeline.svg) | [原图 · AWS · Application Pipeline](https://aws-samples.github.io/aws-deployment-pipeline-reference-architecture/application-pipeline/#architecture) · [CC BY-SA 4.0](slides/public/figures/references/AWS-CC-BY-SA-4.0.txt) |
| 16 | [microsoft-devsecops-aks.svg](slides/public/figures/references/microsoft-devsecops-aks.svg) | [原图 · Microsoft Learn · DevSecOps on AKS](https://learn.microsoft.com/en-us/azure/architecture/guide/devsecops/devsecops-on-aks#process-flow) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 17 | [17-reconciliation.svg](slides/public/figures/lesson-02-sources/17-reconciliation.svg) | AI4SE 教案图 · [Argo CD · 协调架构](https://argo-cd.readthedocs.io/en/stable/operator-manual/architecture/) |
| 19 | [diataxis.png](slides/public/figures/lesson-02-sources/diataxis.png) | [Daniele Procida · Diátaxis 原图](https://diataxis.fr/start-here/#the-diataxis-map) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 20 | [20-bounded-context.svg](slides/public/figures/lesson-02-sources/20-bounded-context.svg) | AI4SE 教案图 · [Microsoft · 领域边界](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) |
| 21 | [c4-abstraction-hierarchy.svg](slides/public/figures/lesson-02-sources/c4-abstraction-hierarchy.svg) | [AI4SE 教案图 · 据 Simon Brown 的 C4 层级重绘](https://c4model.com/abstractions) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 22 | [context-boundary.svg](slides/public/figures/context-boundary.svg) | AI4SE 教案图 · 延伸阅读 [C4 · 系统上下文](https://c4model.com/diagrams/system-context) |
| 23 | [aws-adr-update.png](slides/public/figures/references/aws-adr-update.png) | [原图 · AWS Prescriptive Guidance · ADR 更新流程](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html) |
| 25 | [25-guide-outcomes.svg](slides/public/figures/lesson-02-sources/25-guide-outcomes.svg) | AI4SE 教案图 · [Diátaxis · 操作指南](https://diataxis.fr/how-to-guides/) |
| 28 | [cycle-time.svg](slides/public/figures/lesson-02-sources/cycle-time.svg) | [Martin Fowler · 原图](https://martinfowler.com/bliki/CycleTime.html) · [转载说明](https://martinfowler.com/faq.html) · 收紧画幅，改用本地字体 |
| 29 | [29-definition-overlap.svg](slides/public/figures/lesson-02-sources/29-definition-overlap.svg) | AI4SE 教案图 · [Scrum.org · 完成定义](https://www.scrum.org/resources/what-scrum-module) |
| 31 | [trace-span-window.svg](slides/public/figures/lesson-02-sources/trace-span-window.svg) | [AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘](https://opentelemetry.io/docs/concepts/observability-primer/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 32 | [32-sli-population.svg](slides/public/figures/lesson-02-sources/32-sli-population.svg) | AI4SE 教案图 · [Google SRE · 服务水平目标](https://sre.google/sre-book/service-level-objectives/) |
| 33 | [33-release-window.svg](slides/public/figures/lesson-02-sources/33-release-window.svg) | AI4SE 教案图 · [Google SRE · 灰度发布](https://sre.google/workbook/canarying-releases/) |
| 34 | [sre-error-budget-burn.webp](slides/public/figures/references/sre-error-budget-burn.webp) | [原图 · Google SRE Workbook · 图 5-4](https://sre.google/workbook/alerting-on-slos/) · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) |
| 35 | [microsoft-azure-pipelines.svg](slides/public/figures/references/microsoft-azure-pipelines.svg) | [原图 · Microsoft Learn · Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/architectures/devops-pipelines-baseline-architecture?view=azure-devops#architecture) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 38 | [boeckeler-harness-layers.png](slides/public/figures/references/boeckeler-harness-layers.png) | [原图 · Birgitta Böckeler · Harness 分层](https://martinfowler.com/articles/harness-engineering.html) · 两处副注中文概括 · [转载说明](https://martinfowler.com/faq.html) |
| 39 | [fowler-harness-overview.png](slides/public/figures/lesson-02-sources/fowler-harness-overview.png) | [Birgitta Böckeler · Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback) · [转载说明](https://martinfowler.com/faq.html) |
| 40 | [boeckeler-harness-types.png](slides/public/figures/references/boeckeler-harness-types.png) | [原图 · Birgitta Böckeler · Harness 类型](https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback) · [转载说明](https://martinfowler.com/faq.html) |
| 41 | [41-retry-loop.svg](slides/public/figures/lesson-02-sources/41-retry-loop.svg) | AI4SE 教案图 · [Stripe · 执行与检查](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) |
| 43 | [43-check-trace.svg](slides/public/figures/lesson-02-sources/43-check-trace.svg) | AI4SE 教案图 · [原始研究 · Harness 对照实验](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheInnerLoopBehavioralHarness) |
| 45 | [dora-capabilities.png](slides/public/figures/lesson-02-sources/dora-capabilities.png) | [DORA · Introducing the DORA AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model) · 署名引用 |
| 46 | [jain-study.png](slides/public/figures/lesson-02-sources/jain-study.png) | [Naresh Jain · 图 6 Cost vs Time](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheEconomicsOfConsistentOutcomes) · [转载说明](https://martinfowler.com/faq.html) |
| 48 | [48-instructions-tree.svg](slides/public/figures/lesson-02-sources/48-instructions-tree.svg) | AI4SE 教案图 · [Codex · 项目说明的加载](https://developers.openai.com/codex/guides/agents-md/) |
| 49 | [anthropic-skill-levels.webp](slides/public/figures/anthropic-skill-levels.webp) | [Anthropic · The anatomy of a skill 原图](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) · 署名引用 |
| 50 | [50-protocol-peers.svg](slides/public/figures/lesson-02-sources/50-protocol-peers.svg) | AI4SE 教案图 · [MCP · 协议架构](https://modelcontextprotocol.io/docs/learn/architecture) · [LSP · 语言服务协议](https://microsoft.github.io/language-server-protocol/) |
| 52 | [openai-harness-sandbox.png](slides/public/figures/openai-harness-sandbox.png) | [原图来源 · OpenAI Agents SDK · Sandbox concepts](https://openai.github.io/openai-agents-python/sandbox/guide/#how-the-pieces-fit-together) · [MIT](slides/public/figures/OPENAI-MIT.txt) |
| 54 | [jain-setup.png](slides/public/figures/lesson-02-sources/jain-setup.png) | [原图 · Naresh Jain · 图 1](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#ExperimentSetup) · 一处副注中文概括 · [转载说明](https://martinfowler.com/faq.html) |
| 58 | [58-rule-matrix.svg](slides/public/figures/lesson-02-sources/58-rule-matrix.svg) | AI4SE 教案图 · [架构依赖检查 · 原作者说明](https://martinfowler.com/articles/sensors-for-coding-agents.html#StaticCodeAnalysisDependencyRules) |
| 59 | [59-sensitivity.svg](slides/public/figures/lesson-02-sources/59-sensitivity.svg) | AI4SE 教案图 · [开发 Agent 的检查机制](https://martinfowler.com/articles/sensors-for-coding-agents.html#MutationTesting) |
| 60 | [jain-setup.png](slides/public/figures/lesson-02-sources/jain-setup.png) | [原图 · Naresh Jain · 图 1](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#ExperimentSetup) · 一处副注中文概括 · [转载说明](https://martinfowler.com/faq.html) |

### 03 · [用 Agent 做规格驱动开发](slides/lesson-03.md)

| 页 | 图件 | 出处与相关资料 |
| ---: | --- | --- |
| 3 | [anthropic-software-development-lifecycle.png](slides/public/figures/spec/anthropic-software-development-lifecycle.png) | [原图 · Anthropic · The AI-native SDLC Playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#plays) |
| 5 | [measurement.svg](slides/public/figures/spec/measurement.svg) | [AI4SE 教案图 · Google SRE 指标口径](https://sre.google/workbook/implementing-slos/) |
| 6 | [pending-scope.svg](slides/public/figures/spec/pending-scope.svg) | [AI4SE 教案图 · 参见 Anthropic 意图记录](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s1:~:text=Capture%20as%20intent.md) |
| 8 | [authority.svg](slides/public/figures/spec/authority.svg) | [AI4SE 教案图 · 参见 Anthropic 规格阶段](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2) · [GitHub · 委托范围](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped) |
| 9 | [bdd.png](slides/public/figures/spec/bdd.png) | [Cucumber Ltd · BDD 实践原图](https://cucumber.io/docs/bdd/) · [MIT](slides/public/figures/spec/CUCUMBER-MIT.txt) |
| 10 | [arc42-design-canvas.png](slides/public/figures/arc42-design-canvas.png) | [据 Gernot Starke、Patrick Roos 与 arc42 贡献者原图加注](https://canvas.arc42.org/architecture-communication-canvas) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| 11 | [external-effect-window.svg](slides/public/figures/external-effect-window.svg) | [AI4SE 教案图 · 外部效果与确认时差](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) |
| 12 | [design-transfer.svg](slides/public/figures/spec/design-transfer.svg) | [AI4SE 教案图 · 交付阶段参见 Anthropic 手册](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) |
| 14 | [batch-boundary.svg](slides/public/figures/spec/batch-boundary.svg) | [AI4SE 教案图 · 参见 Anthropic 实施计划](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=What%20it%20looks%20like%20%28plan.md%29) |
| 15 | [spec-batch-dependencies.svg](slides/public/figures/spec-batch-dependencies.svg) | AI4SE 教案图 · 延伸阅读 [Kiro · 规格与任务依赖](https://kiro.dev/blog/faster-smarter-specs/#run-tasks-in-parallel) |
| 16 | [delegated-scope.svg](slides/public/figures/spec/delegated-scope.svg) | [AI4SE 教案图 · 交付阶段参见 Anthropic 手册](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) |
| 17 | [tdd-red-green-refactor.png](slides/public/figures/tdd-red-green-refactor.png) | [INTERSECT Training · 测试驱动开发原图](https://intersect-training.org/testing/01-introduction-to-tdd.html) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 19 | [fowler-test-pyramid.png](slides/public/figures/fowler-test-pyramid.png) | [Ham Vocke 引述 Mike Cohn · 图 2](https://martinfowler.com/articles/practical-test-pyramid.html) · [转载说明](https://martinfowler.com/faq.html) · [OpenAI · 工程团队与交付](https://cdn.openai.com/business-guides-and-resources/building-an-ai-native-engineering-team.pdf#page=13) |
| 20 | [two-verdicts.svg](slides/public/figures/spec/two-verdicts.svg) | [AI4SE 教案图 · 交付阶段参见 Anthropic 手册](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) |
| 21 | [assertion-trace.svg](slides/public/figures/spec/assertion-trace.svg) | [AI4SE 教案图 · 参见 Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer-intro#viewing-the-trace) |
| 23 | [candidate-refresh.svg](slides/public/figures/spec/candidate-refresh.svg) | [AI4SE 教案图 · 参见 GitHub 合入队列](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) |
| 24 | [oidc.png](slides/public/figures/spec/oidc.png) | [GitHub Docs · OIDC 云端信任关系原图](https://docs.github.com/en/actions/concepts/security/openid-connect) · [CC BY 4.0](slides/public/figures/spec/GITHUB-CC-BY.txt) · [GitHub Actions · 环境保护条件](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments) |
| 25 | [hodgson-feature-toggles.png](slides/public/figures/references/hodgson-feature-toggles.png) | [原图 · Pete Hodgson · Feature Toggles](https://martinfowler.com/articles/feature-toggles.html) · 上下文副注中文概括 · [转载说明](https://martinfowler.com/faq.html) |
| 26 | [traffic-weights.svg](slides/public/figures/spec/traffic-weights.svg) | [AI4SE 教案图 · 依据 Google SRE 灰度发布](https://sre.google/workbook/canarying-releases/) |
| 28 | [google-sre-troubleshooting.webp](slides/public/figures/google-sre-troubleshooting.webp) | [原图 · Google SRE · 图 12-1](https://sre.google/sre-book/effective-troubleshooting/) · 署名引用 |
| 29 | [trace-waterfall-structure.svg](slides/public/figures/trace-waterfall-structure.svg) | [AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘](https://opentelemetry.io/docs/concepts/observability-primer/) · [CC BY 4.0](slides/public/figures/OPENTELEMETRY-CC-BY-4.0.txt) |
| 30 | [retest-window.svg](slides/public/figures/spec/retest-window.svg) | [AI4SE 依据 Google Cloud 复测窗口重绘 · 省略具体数值](https://docs.cloud.google.com/monitoring/alerts/concepts-indepth#retest-windows) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 31 | [triage.svg](slides/public/figures/spec/triage.svg) | [AI4SE 教案图 · 交付阶段参见 Anthropic 手册](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) |
| 32 | [fowler-sdd-levels.png](slides/public/figures/fowler-sdd-levels.png) | [原图 · Birgitta Böckeler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html#definition) · [转载说明](https://martinfowler.com/faq.html) |
| 33 | [dora-software-value-stream.png](slides/public/figures/dora-software-value-stream.png) | [Andrew Davis、Rob Edwards / Google LLC · DORA 价值流原图](https://dora.dev/guides/value-stream-management/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 34 | [change-impact.svg](slides/public/figures/spec/change-impact.svg) | [AI4SE 教案图 · 交付阶段参见 Anthropic 手册](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) |

### 04 · [Agent 编排与运行](slides/lesson-04.md)

| 页 | 图件 | 出处与相关资料 |
| ---: | --- | --- |
| 3 | [gdymind-harness-stack.png](slides/public/figures/references/gdymind-harness-stack.png) | [原图 · gdymind · Swarm Agent](https://gdymind.com/2026/12/09/swarm-agent/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 4 | [claude-code-agentic-loop.svg](slides/public/figures/claude-code-agentic-loop.svg) | [原图来源 · Anthropic，Claude Code 的运行循环](https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop) · 署名引用 |
| 6 | [trace-span-window.svg](slides/public/figures/lesson-02-sources/trace-span-window.svg) | [AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘](https://opentelemetry.io/docs/concepts/observability-primer/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 7 | [integration-scope.svg](slides/public/figures/integration-scope.svg) | AI4SE 教案图 · [Fabro 工作流](https://github.com/fabro-sh/fabro) |
| 8 | [spec-workflow.svg](slides/public/figures/spec-workflow.svg) | [AI4SE 教案图](https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md) · 延伸阅读 [Fabro · 工作流](https://github.com/fabro-sh/fabro) |
| 9 | [acceptance-observation-boundary.svg](slides/public/figures/acceptance-observation-boundary.svg) | [AI4SE 教案图 · 黑盒观测依据 Google SRE](https://sre.google/sre-book/monitoring-distributed-systems/) |
| 11 | [anthropic-evaluator-loop.webp](slides/public/figures/anthropic-evaluator-loop.webp) | [原图 · Anthropic，Evaluator–optimizer](https://www.anthropic.com/research/building-effective-agents#workflow-evaluator-optimizer) · 署名引用 |
| 14 | [google-sequential.svg](slides/public/figures/google-sequential.svg)<br>[google-parallel.svg](slides/public/figures/google-parallel.svg) | Google Cloud 原图 · [顺序模式](https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#sequential-pattern) · [并行模式](https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#parallel-pattern) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 15 | [anthropic-orchestrator-workers.webp](slides/public/figures/anthropic-orchestrator-workers.webp) | [原图 · Anthropic](https://www.anthropic.com/research/building-effective-agents#workflow-orchestrator-workers) · 延伸阅读 [Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents) · [etcd.io](https://etcd.io/docs/v3.6/learning/api/#transaction) · 署名引用 |
| 16 | [kleppmann-fencing-tokens.png](slides/public/figures/references/kleppmann-fencing-tokens.png) | [原图 · Martin Kleppmann · Fencing tokens](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| 17 | [attempt-continuity.svg](slides/public/figures/attempt-continuity.svg) | [AI4SE 教案图 · 标识区分参照 Temporal](https://docs.temporal.io/workflow-execution/workflowid-runid) |
| 18 | [gdymind-memory-layers.png](slides/public/figures/references/gdymind-memory-layers.png) | [原图 · gdymind · Swarm Agent](https://gdymind.com/2026/12/09/swarm-agent/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| 19 | [authority-reference-index.svg](slides/public/figures/authority-reference-index.svg) | [AI4SE 教案图 · 交接资料参照 Anthropic](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) |
| 20 | [claude-code-subagents-vs-agent-teams.png](slides/public/figures/claude-code-subagents-vs-agent-teams.png) | [原图来源 · Anthropic，Subagents 与 Agent Teams](https://code.claude.com/docs/en/agent-teams#compare-with-subagents) · 署名引用 |
| 21 | [team-acceptance.svg](slides/public/figures/team-acceptance.svg) | [AI4SE 教案图](https://docs.openclaw.ai/concepts/multi-agent#team-preset) |
| 23 | [anthropic-always-on-agent-cycle.gif](slides/public/figures/anthropic-always-on-agent-cycle.gif) | [原图来源 · William Hu / Anthropic，Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together) · 署名引用 |
| 24 | [anthropic-event-inbox.png](slides/public/figures/references/anthropic-event-inbox.png) | [原图 · William Hu / Anthropic · Event inbox](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) · 事件栏中文概括 |
| 25 | [external-effect-window.svg](slides/public/figures/external-effect-window.svg) | AI4SE 教案图 · [Anthropic，Event inbox](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) |
| 26 | [outbox-commit-boundary.svg](slides/public/figures/outbox-commit-boundary.svg) | AI4SE 教案图 · 依据 [AWS，Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) |
| 27 | [approval-binding.svg](slides/public/figures/approval-binding.svg) | [AI4SE 教案图 · 暂停与批准状态参照 OpenAI Agents SDK](https://openai.github.io/openai-agents-python/human_in_the_loop/) |
| 28 | [recovery-evidence-fork.svg](slides/public/figures/recovery-evidence-fork.svg) | [AI4SE 教案图 · 幂等契约参照 Temporal](https://docs.temporal.io/activity-definition#idempotency) |
| 29 | [work-item-lifecycle.svg](slides/public/figures/work-item-lifecycle.svg) | [AI4SE 教案图](https://multica.ai/docs/developers/architecture) · 延伸阅读 [OpenHands · 交付工作流](https://github.com/OpenHands/extensions/blob/main/skills/software-factory/SKILL.md) |
| 32 | [candidate-evidence-binding.svg](slides/public/figures/candidate-evidence-binding.svg) | [AI4SE 教案图 · 组合候选复验参照 GitHub 合并队列](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) |
| 33 | [delivery-evidence-milestones.svg](slides/public/figures/delivery-evidence-milestones.svg) | [AI4SE 教案图 · 部署与效果的测量边界参照 Google SRE](https://sre.google/workbook/canarying-releases/) |
| 34 | [closure-observation-window.svg](slides/public/figures/closure-observation-window.svg) | [AI4SE 教案图 · 观察窗口参照 Google SRE](https://sre.google/workbook/canarying-releases/) |
| 35 | [doordash-flux-architecture.webp](slides/public/figures/doordash-flux-architecture.webp) | [原图 · DoorDash Engineering · How the Flux Ecosystem Works Together](https://careersatdoordash.com/blog/delegating-engineering-work-to-cloud-based-agents/) · 署名引用 |
| 36 | [clean-workspace-comparison.svg](slides/public/figures/clean-workspace-comparison.svg) | [AI4SE 教案图 · 固定构建输入参照 Reproducible Builds](https://reproducible-builds.org/docs/definition/) |
| 38 | [acceptance-capacity-feedback.svg](slides/public/figures/acceptance-capacity-feedback.svg) | [AI4SE 教案图 · 在制与下游容量参照 DORA](https://dora.dev/capabilities/wip-limits/) |
| 39 | [a2a-mcp.png](slides/public/figures/a2a-mcp.png) | [原图 · A2A 项目 · Apache-2.0](https://a2a-protocol.org/latest/topics/a2a-and-mcp/) · 延伸阅读 [A2A · 协议规范](https://a2a-protocol.org/latest/specification/) · [MCP · 协议架构](https://modelcontextprotocol.io/docs/learn/architecture) · [许可](slides/public/figures/APACHE-2.0.txt) |

### 05 · [开发 Agent 的演进与选型](slides/lesson-05.md)

| 页 | 图件 | 出处与相关资料 |
| ---: | --- | --- |
| 1 | [t3-code.webp](slides/public/figures/lesson-05-sources/t3-code.webp) | 原文件 · [T3 Code](https://github.com/pingdotgg/t3code) |
| 4 | [claude-code-agentic-loop.svg](slides/public/figures/claude-code-agentic-loop.svg) | 原图 · [Anthropic · Claude Code](https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop) |
| 6 | [claude-code-ide.jpg](slides/public/figures/lesson-05-sources/claude-code-ide.jpg) | 原文件 · [Anthropic · Claude Code for VS Code](https://code.claude.com/docs/en/vs-code) · [Codex CLI](https://developers.openai.com/codex/cli/) · [Codex App](https://developers.openai.com/codex/app/) |
| 7 | [codex-remote-worktree.jpg](slides/public/figures/lesson-05-sources/codex-remote-worktree.jpg) | 原文件 · [OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [Claude Code Remote Control](https://code.claude.com/docs/en/remote-control) |
| 8 | [cursor-agent-loop.png](slides/public/figures/lesson-05-sources/cursor-agent-loop.png) | 原文件 · [Cursor · Self-Hosted Machines](https://cursor.com/blog/self-hosted-machines) |
| 9 | [herdr-tui.png](slides/public/figures/lesson-05-sources/herdr-tui.png) | 官网截图 · [Herdr TUI](https://herdr.dev/tui/) · [Herdr 会话控制](https://herdr.dev/tui/docs/agent-automation/) · [T3 Code](https://github.com/pingdotgg/t3code) |
| 10 | [orca-orchestration.jpg](slides/public/figures/lesson-05-sources/orca-orchestration.jpg) | 原文件 · [Orca](https://github.com/stablyai/orca) · [Orca 编排模型](https://orca.dev/docs/cli/orchestration#core-model) |
| 11 | [chatgpt-dots-follow-up.png](slides/public/figures/lesson-05-sources/chatgpt-dots-follow-up.png) | 官网截图 · [OpenAI · ChatGPT dots](https://learn.chatgpt.com/docs/dots) · [Grok Bot](https://docs.grok.com/grok-bot/faq) |
| 12 | [multica-architecture.png](slides/public/figures/lesson-05-sources/multica-architecture.png) | 官网截图 · [Multica · Project architecture](https://multica.ai/docs/developers/architecture) |
| 13 | [paperclip-pillars.png](slides/public/figures/lesson-05-sources/paperclip-pillars.png) | 原文件 · [Paperclip](https://github.com/paperclipai/paperclip) · [Paperclip 评审策略](https://docs.paperclip.ing/guides/power/execution-policy/) · [Paperclip 预算](https://docs.paperclip.ing/guides/day-to-day/costs/) |
| 14 | [openai-performance-factory-architecture.png](slides/public/figures/openai-performance-factory-architecture.png) | 原图 · [OpenAI · Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/#the-performance-factory-systems-four-parts) · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) |
| 18 | [orca-parallel-worktrees.jpg](slides/public/figures/lesson-05-sources/orca-parallel-worktrees.jpg) | 原文件 · [Orca](https://github.com/stablyai/orca) · [Git worktree](https://git-scm.com/docs/git-worktree) |
| 20 | [anthropic-always-on-agent-cycle.gif](slides/public/figures/anthropic-always-on-agent-cycle.gif) | 原图 · [William Hu / Anthropic · Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together) |
| 23 | [fowler-harness-overview.png](slides/public/figures/lesson-02-sources/fowler-harness-overview.png) | 原图 · [Birgitta Böckeler · Harness engineering](https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback) · [Codex CLI](https://developers.openai.com/codex/cli/) · [Anthropic · Claude Code for VS Code](https://code.claude.com/docs/en/vs-code) |
| 24 | [codex-worktree-handoff.png](slides/public/figures/lesson-05-sources/codex-worktree-handoff.png) | 官网截图 · [OpenAI · Git worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees) · [Git worktree](https://git-scm.com/docs/git-worktree) |
| 25 | [cursor-hosting-decision.png](slides/public/figures/lesson-05-sources/cursor-hosting-decision.png) | 原文件 · [Cursor · Self-Hosted Machines](https://cursor.com/blog/self-hosted-machines) · [OpenAI · Codex Cloud](https://learn.chatgpt.com/docs/cloud) |
| 27 | [multica-issue.webp](slides/public/figures/lesson-05-sources/multica-issue.webp) | 原文件 · [Multica](https://github.com/multica-ai/multica) · [Multica 与 GitHub](https://multica.ai/docs/github-integration) |
| 28 | [anthropic-event-inbox.png](slides/public/figures/references/anthropic-event-inbox.png) | 原图 · [William Hu / Anthropic · Event inbox](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives) |
| 31 | [orca-inline-review.jpg](slides/public/figures/lesson-05-sources/orca-inline-review.jpg) | 原文件 · [Orca](https://github.com/stablyai/orca) · [OpenAI · Code review](https://learn.chatgpt.com/docs/code-review?surface=app) |
| 32 | [github-copilot-assign.png](slides/public/figures/lesson-05-sources/github-copilot-assign.png) | 原文件 · [GitHub · Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github) |
| 33 | [multica-run.webp](slides/public/figures/lesson-05-sources/multica-run.webp) | 原文件 · [Multica](https://github.com/multica-ai/multica) · [Paperclip 评审策略](https://docs.paperclip.ing/guides/power/execution-policy/) |
| 34 | [vercel-ai-sdk-factory.png](slides/public/figures/lesson-05-sources/vercel-ai-sdk-factory.png) | 原文件 · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) |
| 35 | [github-workflow-approval.png](slides/public/figures/lesson-05-sources/github-workflow-approval.png) | 原文件 · [GitHub · Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github) |
| 36 | [vercel-factory-pull-requests.png](slides/public/figures/lesson-05-sources/vercel-factory-pull-requests.png) | 原文件 · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) |
