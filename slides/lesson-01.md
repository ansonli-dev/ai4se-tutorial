---
theme: ./theme
routerMode: hash
presenter: true
wakeLock: false
remoteAssets: false
favicon: /favicon.png
duration: 60min
htmlAttrs:
  lang: zh-CN
layout: explain
class: course-cover
title: "LLM 与单个 Agent 的运行原理"
---

::header::

<p class="course-topic">第 01 课</p>

# LLM 与单个 Agent 的运行原理

::default::

<div class="cover-copy"><p>模型提出动作，<br>应用执行并核验。</p><p>从一次调用开始，核对模型实际收到的输入、获准执行的动作和交付后的外部状态。</p></div>

<img class="chapter-sketch" src="/figures/chapters/1-1.svg" alt="运行层核对授权后执行请求，环境反馈进入下一轮判断。">

<!--
从一次推理开始，逐步加入反馈、历史和执行环境。最后用同一条运行记录区分停止、达标与失败原因。
-->

---
layout: explain
class: lesson-page
title: "目录"
---

::header::

<p class="course-topic">第 01 课</p>

# 目录

::default::

<CourseContents />

<!--
全课六节。一次推理、工具反馈和上下文构成最小运行单元，随后加入会话、运行层和权限，最后用产物与轨迹复验结果。
-->

---
layout: explain
class: course-section
title: "模型与工具"
---

::header::

<p class="course-topic">第 01 节</p>

# 模型与工具

<p class="course-lead">从模型生成的请求，到工具执行后可以观察的结果。</p>

<img class="chapter-sketch" src="/figures/chapters/1-3.svg" alt="模型请求与工具结果在两个方向上传递。">

<!--
先界定模型可以生成的输出，再看应用如何提供资料并执行工具请求。
-->

---
layout: explain
class: lesson-page
title: "模型推理与输出"
---

::header::

<p class="course-topic">第 01 课　/　模型与工具</p>

# 模型推理与输出

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/autoregressive-prefix.svg" alt="模型依据当前序列给出下一词元分布，解码选取一个词元，追加到原前缀。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>常见自回归模型将本轮输入转为上下文表示，预测下一词元的概率分布；选出并追加词元后继续生成。</p></aside>
</div>

<!--
常见自回归语言模型将输入转成上下文表示，预测下一个 Token 的概率分布。解码策略选取 Token 并追加到序列，模型据此继续预测，直到满足停止条件。

自回归生成中的“下一步”首先是序列中的下一个 Token。解码结束后，应用解析输出并决定是否调度工具，因此推理记录和执行记录要分开读取。
-->

---
layout: explain
class: lesson-page
title: "模型可用的资料与工具"
---

::header::

<p class="course-topic">第 01 课　/　模型与工具</p>

# 模型可用的资料与工具

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-augmented-llm.webp" alt="模型与检索、记忆和工具之间的往返连接" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#building-block-the-augmented-llm" target="_blank" rel="noopener">原图来源 · Anthropic · The augmented LLM</a></figcaption></figure>
<aside><p>图中央是一次模型调用。检索和记忆带回信息，工具还可以按授权改变外部状态。</p>
<p>应用决定开放哪些连接，以及把哪些返回送入模型。</p></aside>
</div>

<!--
沿图中三个连接看信息来源。哪些信息保留到下一次运行，取决于应用怎样写入和召回。
-->

---
layout: explain
class: lesson-page
title: "工具调用与结果回传"
---

::header::

<p class="course-topic">第 01 课　/　模型与工具</p>

# 工具调用与结果回传

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-autonomous-agent-loop.webp" alt="模型行动和环境反馈形成循环，停止是单独出口" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#agents" target="_blank" rel="noopener">原图来源 · Anthropic · Agents</a></figcaption></figure>
<aside><p>Agent 围绕目标组织模型判断、工具执行和反馈。沿 Action 与 Feedback 两个方向分别核对请求和实际返回。</p>
<p>宿主授权后才执行。界面操作须限定范围，取得新画面后再按外部状态验收。</p></aside>
</div>

<!--
图中的 Action 表示选定动作，Feedback 表示环境反馈。请求参数只能证明尝试做什么，执行记录和动作后的观察才说明发生了什么。最后需核对宿主究竟把哪一部分结果送入下次请求。
-->

---
layout: explain
class: lesson-page
title: "工作流的固定步骤与中间门槛"
---

::header::

<p class="course-topic">第 01 课　/　模型与工具</p>

# 工作流的固定步骤与中间门槛

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-prompt-chaining.webp" alt="Gate 根据检查结果将执行分到继续或退出" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#workflow-prompt-chaining" target="_blank" rel="noopener">原图来源 · Anthropic · Prompt chaining</a></figcaption></figure>
<aside><p>前一调用的产物交给 Gate。通过后才送入下一调用，失败则沿退出分支结束。</p>
<p>门槛针对当前步骤的判据。后继调用能否开始，可从检查结果中复核。</p></aside>
</div>

<!--
沿图中的 Gate 看一次判断如何改变后续调用。检查能证明什么，取决于判据覆盖的条件。
-->

---
layout: explain
class: course-section
title: "本轮上下文"
---

::header::

<p class="course-topic">第 02 节</p>

# 本轮上下文

<p class="course-lead">工具返回成为可用资料，应用决定哪些内容进入下一轮请求。</p>

<img class="chapter-sketch" src="/figures/chapters/1-8.svg" alt="本轮只接收应用选入的历史。">

<!--
执行反馈只有被应用选中并送入请求才会影响这次推理。
-->

---
layout: explain
class: lesson-page
title: "本轮上下文的边界"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 本轮上下文的边界

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/context-message-selection.png" alt="会话中的消息经过筛选，只有选中的消息进入下一次请求" /><figcaption><a href="https://docs.langchain.com/oss/python/concepts/memory#manage-short-term-memory" target="_blank" rel="noopener">原图来源 · LangChain · Memory overview</a> · <a href="./figures/LANGCHAIN-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>左侧是已保存的消息，右侧只有本轮选中的部分。工具记录可查，仍要核对它是否实际进入模型请求。</p>
<p>以真实请求中的内容、顺序和版本为准。引用依据需要回到原文核实。</p></aside>
</div>

<!--
上下文是本次调用实际收到的指令、任务资料、历史片段和工具结果。核对请求记录中的内容、顺序与版本。模型提到某个来源时，回到原文核实。

记录若只保存摘要，就只能确认摘要可见。运行库里可查到的内容与模型实收的内容要分别取证。
-->

---
layout: explain
class: lesson-page folio
title: "逐轮组装上下文"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 逐轮组装上下文

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-context-engineering.webp" alt="常驻指令与动态资料共同进入本轮输入" /><figcaption><a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#context-engineering-vs-prompt-engineering" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>
<aside><p><b>相对稳定</b>系统指令给出任务边界和优先级。</p><p><b>逐轮变化</b>按当前目标选入历史、资料和工具反馈，核对来源和版本。</p></aside>
</div>

<!--
同一会话的两次调用可能收到不同资料。定位偏差时应比较各轮请求，而非只读最终会话。
-->

---
layout: explain
class: lesson-page
title: "指令的粒度"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 指令的粒度

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/prompt-spectrum.svg" alt="从方法约束过细，经边界清楚且方法可选，到关键要求过于模糊。" /><figcaption><a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#the-anatomy-of-effective-context" target="_blank" rel="noopener">AI4SE 教案图 · 据 Anthropic 的指令粒度区间重绘</a></figcaption></figure>
<aside><p>把边界与验收标准写清，给实施方法留出选择空间。</p><p>提示影响生成。权限由执行端落实，结果靠独立观察确认。</p></aside>
</div>

<!--
硬性约束划定允许范围，验收标准定义可观察结果，方法选择留给执行者。将必须阻止的动作落实到工具权限或执行环境。

指令影响生成的候选动作。是否真正能修改状态，由执行端检查身份、范围与当时的授权。
-->

---
layout: explain
class: lesson-page
title: "长上下文的取舍"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 长上下文的取舍

::default::

<ContextReduction />

<!--
裁剪按策略移除内容，摘要用较短的表述保留选定信息。优先保留现行约束、关键决定与未决事项。省略部分应保留可回查的位置。

近期信息未必最重要。摘要还可能丢失限定条件，因此需同时保存原文及其版本。

裁剪与摘要都应保留有效约束、关键决定和未决事项。被压缩的资料仍须能回到原始版本。
-->

---
layout: explain
class: lesson-page
title: "压缩后回查原文与产物"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 压缩后回查原文与产物

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/context-compaction.svg" alt="ADK 原图的括号表示一份摘要覆盖的调用区间" /><figcaption><a href="https://adk.dev/context/compaction/#example-of-context-compaction" target="_blank" rel="noopener">原图 · Google ADK · Context compaction</a> · <a href="./figures/APACHE-2.0.txt" target="_blank" rel="noopener">Apache-2.0</a></figcaption></figure>
<aside><p>括号表示摘要覆盖的调用范围。编号表示原图中的调用次序；压缩后仍需保留可回查的原始事件。</p>
<p>接续时按摘要索引找到权威原文、当前产物与最近检查，复核版本和未决条件。</p></aside>
</div>

<!--
回指让接手者可以重新读取原始证据。版本已变化时，应先界定受影响的结论，再更新摘要。
-->

---
layout: explain
class: course-section
title: "会话、记忆与检索"
---

::header::

<p class="course-topic">第 03 节</p>

# 会话、记忆与检索

<p class="course-lead">从本轮实收内容，转向下一轮还能找到哪些资料。</p>

<img class="chapter-sketch" src="/figures/chapters/1-14.svg" alt="从保存的记录中检索当前需要的片段。">

<!--
会话保存事件，长期记忆保存经选择的事实，检索为当前问题寻找相关资料。
-->

---
layout: explain
class: lesson-page
title: "从会话历史选取本轮输入"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 从会话历史选取本轮输入

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/claude-session-context-window.webp" alt="运行层从持久会话读取事件历史" /><figcaption><a href="https://www.anthropic.com/research/managed-agents#the-session-is-not-claudes-context-window" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>
<aside><p>宿主把消息、工具请求与返回记录为会话事件。运行层可以按需读取事件历史。</p><p>一次会话可承接多次运行。选取哪些事件进入本轮请求，由宿主策略决定。</p></aside>
</div>

<!--
先沿事件记录确认发生过什么，再核对组装后的请求。事件保存和本轮选用是两次可分别查验的操作。
-->

---
layout: explain
class: lesson-page
title: "跨会话恢复任务"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 跨会话恢复任务

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/session-and-long-term-memory.png" alt="检查点保留线程内状态，存储可供跨线程取用" /><figcaption><a href="https://docs.langchain.com/oss/python/concepts/memory" target="_blank" rel="noopener">原图来源 · LangChain · Memory overview</a> · <a href="./figures/LANGCHAIN-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>图左的检查点保留线程内状态，右侧存储可供跨线程取用。换会话接续时，先定位仍可访问的任务记录。</p>
<p>重新核对目标、当前产物版本和最近验证；外部效果未查明时暂缓重做。</p></aside>
</div>

<!--
重新取得任务目标、有效约束和产物位置，核对当前版本与最近一次验证。从已确认的完成状态接续。效果未知的动作先查证，未决判断保留给责任人。

会话历史可能早于工作区的变化。恢复的起点以可核对的产物状态为准。
-->

---
layout: explain
class: lesson-page folio
title: "值得长期保留的信息"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 值得长期<br>保留的信息

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/google-memory-bank.png" alt="会话事件与可跨会话召回的记忆分别存放" /><figcaption><a href="https://docs.cloud.google.com/gemini/platform/scale/memory-bank" target="_blank" rel="noopener">原图来源 · Google Cloud · Memory Bank</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>会话保存事件，从中提取、归并的信息可以进入长期记忆。</p><p>按需召回时，还要核对事实的有效期、更新责任和删除路径。</p></aside>
</div>

<!--
过期信息若被召回，会影响后续判断。为可变事实登记来源和更新时间，便于重新核验。
-->

---
layout: explain
class: lesson-page
title: "从记忆索引回到原始证据"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 从记忆索引回到原始证据

::default::

<div class="atlas">
<figure><ProjectionImage annotation="memory" src="/figures/anthropic-agent-memory.webp" alt="由原始事件提炼笔记、整理记忆并注入后续会话。" /><figcaption><a href="https://www.anthropic.com/research/components-of-agent-memory" target="_blank" rel="noopener">Anthropic · Components of agent memory · 记忆表征副注改为中文</a> · 右侧回读箭头为课程补充</figcaption></figure>
<aside><p>图中从事件记录提炼笔记。复核时，沿来源索引反向查证。</p><p><span class="recall">记忆笔记 <span>⟶</span> 原始事件</span>核对出处、版本和范围，再决定是否送入本轮请求。</p></aside>
</div>

<!--
索引指向知识条目，条目保存带范围的结论，并链接到支持它的原始记录。召回后先核对版本与适用性，再决定是否纳入当前上下文。

索引支持定位，原始证据支持复核。写入记忆和实际读入模型分别发生在不同阶段。
-->

---
layout: explain
class: lesson-page
title: "检索增强生成（RAG）"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 检索增强生成（RAG）

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/microsoft-standard-rag.svg" alt="编排器协调检索、提示组装与模型调用。检索器访问索引，相关资料与指令一同送入模型。" annotation="query" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-agentic#architecture" target="_blank" rel="noopener">原图 · Microsoft Learn · Standard RAG</a> · 问答标签中文概括 · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>检索</b>编排器按问题查询索引，取得相关片段。核对资料来源、版本和使用权限。</p><p><b>生成</b>应用把片段和指令组装成模型输入。核对本轮实际输入能否支持回答。</p></aside>
</div>

<!--
召回相关资料只解决可获得性问题。还要确认被选片段包含必要限定，生成内容得到这些片段支持。
-->

---
layout: explain
class: lesson-page
title: "排查 RAG 的回答偏差"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 排查 RAG 的回答偏差

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/google-rag-engine.png" alt="上排从文档解析、转换和索引到向量库，下排从查询准备、检索和排序到模型输入。" annotation="transform" /><figcaption><a href="https://docs.cloud.google.com/gemini/platform/build/rag-engine/rag-overview#overview" target="_blank" rel="noopener">原图 · Google Cloud · RAG Engine</a> · 转换标签中文概括 · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>沿上排查入库</b>确认资料经过解析、转换和索引，检查目标片段是否入库。</p><p><b>沿下排查回答</b>对照召回、排序和模型实收片段，再判断回答有无依据。缺失记录的环节标为未知。</p></aside>
</div>

<!--
沿来源库、检索返回、本轮实收片段、生成结果依次比对。分别确认资料已收录、相关片段被召回、片段送达模型、回答忠实于证据。

找到最早出现差异的位置，可以缩小排查范围。没有保存中间记录时，应标记该环节未知。
-->

---
layout: explain
class: course-section
title: "运行层与扩展"
---

::header::

<p class="course-topic">第 04 节</p>

# 运行层与扩展

<p class="course-lead">运行层将模型、资料、执行环境和工具连接起来。</p>

<img class="chapter-sketch" src="/figures/chapters/1-21.svg" alt="运行层协调模型、资料、工具和环境。">

<!--
先定位会话、调度和执行环境，再把规则、扩展与权限放回各自的生效位置。
-->

---
layout: explain
class: lesson-page
title: "Harness 协调一次运行"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Harness 协调一次运行

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/agent-components.svg" alt="运行层组织指令与记忆，并连接模型和工具" /><figcaption><a href="https://docs.cloud.google.com/docs/ai-ml/generative-ai/glossary#ai-agents" target="_blank" rel="noopener">原图来源 · Google Cloud · Generative AI glossary</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>左侧编排层持有指令和记忆，右侧模型提出动作，工具负责执行。运行层组装输入、核查策略，再调度获准请求。</p>
<p>每轮保留请求、返回与状态。工具造成的实际效果需到执行环境查证。</p></aside>
</div>

<!--
运行层组装输入，将模型提出的请求交给策略检查，调度获准工具。保存请求、返回与运行状态，为下一次调用或暂停恢复提供依据。

Harness 是协调这些职责的运行机制。工具实际改变了什么，还要查执行环境和目标状态。
-->

---
layout: explain
class: lesson-page
title: "会话、运行层与执行环境"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 会话、运行层与执行环境

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-managed-interfaces.webp" alt="运行层分别连接会话、沙箱、工具和调度服务" /><figcaption><a href="https://www.anthropic.com/research/managed-agents#decouple-the-brain-from-the-hands" target="_blank" rel="noopener">原图 · Anthropic · Scaling Managed Agents with stable interfaces</a></figcaption></figure>
<aside><p>模型提出动作；中央 Harness 核验并调度，Sandbox 实施获准动作。</p>
<p>Session 记录请求与返回。定位一次操作时，分别查提案、执行端状态与会话事件。</p></aside>
</div>

<!--
把一次请求分别定位到提出、放行和生效的位置，才能确定该查模型输入、调度记录还是目标侧证据。
-->

---
layout: explain
class: lesson-page folio
title: "应用可配置的运行规则"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 应用可配置的运行规则

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/codex-platform-agent-stack.webp" alt="应用与 Codex App Server 交换上下文和事件，授权的业务动作经 MCP 执行并更新产品状态。" /><figcaption><a href="https://developers.openai.com/blog/codex-as-a-platform#build-software-around-the-workflow" target="_blank" rel="noopener">原图 · OpenAI · Codex as a platform</a></figcaption></figure>
<aside><p>应用确定规则和授权，运行层限制文件与网络访问。</p><p>外部工具按授权执行。沿返回路径核对输入、结果和停止原因。</p></aside>
</div>

<!--
输入规则决定每轮装入什么。工具策略决定哪些动作可执行。循环策略决定继续、暂停或退出。各项配置都应能对应到实际生效的组件。

先核对读取的配置版本，再从请求、工具记录与停止原因判断配置是否生效。
-->

---
layout: explain
class: lesson-page
title: "项目说明中的共用规则"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 项目说明中的共用规则

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/instruction-scope.svg" alt="从仓库根目录沿祖先路径查找当前工作目录适用的说明，旁支目录不在此路径上。" /><figcaption><a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance" target="_blank" rel="noopener">AI4SE 教案图 · 依据OpenAI · Custom instructions with AGENTS.md</a></figcaption></figure>
<aside><p>Codex 从项目根沿祖先路径读取到当前目录。越靠近当前目录，说明的适用范围越具体。</p>
<p>共用规则写明日常约定、权威资料与检查入口；按宿主加载记录确认哪些说明生效。</p></aside>
</div>

<!--
说明中的链接提供按需查阅的入口。正文只放对当前范围持续有效的要求，降低规则冲突。
-->

---
layout: explain
class: lesson-page
title: "Skill 的组成"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Skill 的组成

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-skill-levels.webp" alt="技能的发现信息、主说明和附带资源分层加载" /><figcaption><a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills" target="_blank" rel="noopener">原图来源 · Anthropic · The anatomy of a skill</a></figcaption></figure>
<aside><p>沿 File 与 Context Window 两列，区分常驻发现信息、触发后读取的主说明、按需取用的资源。</p>
<p>图中 unlimited* 指可捆绑的资源总量，本轮上下文仍有限。具体加载时机由宿主决定。</p></aside>
</div>

<!--
Skill 把发现信息、主说明和附带资源组织成可复用能力。名称与描述帮助匹配任务，主说明给出步骤和边界，资源提供所需资料或脚本。

发现信息应足以判断适用范围。资源的存在不能证明已被使用，下一步要看运行时加载过程。

图中词元量是作者对该实现的描述。适用范围、发现机制和加载时机需按所用宿主核对。
-->

---
layout: explain
class: lesson-page
title: "Skill 的按需加载"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Skill 的按需加载

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/skill-disclosure.svg" alt="名称与描述在发现阶段可见，启用后读取主说明，其余资源按需读取。" /><figcaption><a href="https://agentskills.io/home#how-do-agent-skills-work" target="_blank" rel="noopener">AI4SE 教案图 · 依据Agent Skills · Progressive disclosure</a></figcaption></figure>
<aside><p>发现信息用于匹配；选中后读取主说明。附带资源在需要时才取用。</p>
<p>图中横向位置表示加载先后。是否实际进入某轮请求，要核对读取和上下文记录。</p></aside>
</div>

<!--
排查时分别确认能力可发现、此次已选中、所需资源确实可访问。三处记录可以定位不同缺口。
-->

---
layout: explain
class: lesson-page
title: "把固定检查交给脚本"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 把固定检查交给脚本

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/script-evidence.svg" alt="受检版本和起始状态交给脚本，在限定权限下执行并留下退出状态与原始记录。" /><figcaption><a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills#skills-and-code-execution" target="_blank" rel="noopener">AI4SE 教案图 · 依据Anthropic · Skills and code execution</a></figcaption></figure>
<aside><p>固定逻辑适合交给脚本。记录受检版本、依赖、权限和起始状态，保留检查的原始输出。</p>
<p>区分通过、失败和阻塞。必要输入缺失时记录阻塞原因，补齐后再复跑。</p></aside>
</div>

<!--
脚本将可明确表达的规则固定为可重复执行的检查。声明输入版本、访问范围和返回状态，使调用方可区分通过、行为失败与环境阻塞。

文字说明解释何时调用。脚本运行记录说明在哪个环境检查了哪份输入，结论只能覆盖该范围。
-->

---
layout: explain
class: lesson-page
title: "Hook 与 Plugin 的职责"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Hook 与 Plugin 的职责

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/adk-plugin-hooks.svg" alt="ADK 在运行、模型调用、工具执行和错误处开放回调" /><figcaption><a href="https://adk.dev/plugins/#plugin-callback-hooks" target="_blank" rel="noopener">原图来源 · Google ADK · Plugin callback hooks</a> · <a href="./figures/APACHE-2.0.txt" target="_blank" rel="noopener">Apache-2.0</a></figcaption></figure>
<aside><p>图中黄色标记位于运行、模型调用与工具执行的前后；红色标记对应异常回调。Hook 的作用取决于具体触发点。</p>
<p>Plugin 由宿主定义打包和注册方式。<a href="https://code.claude.com/docs/en/plugins">Claude Code</a> 还支持将技能和连接组织为插件。</p></aside>
</div>

<!--
Hook 把处理逻辑接到宿主公开的生命周期事件。Plugin 按宿主约定扩展能力。ADK 支持生命周期回调，Claude Code 的插件还可组织技能和连接。

核对宿主文档中的注册入口和回调时机。打包方式、分发形式和可阻断的事件取决于宿主。
-->

---
layout: explain
class: lesson-page folio
title: "MCP 接入的外部能力"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# MCP 接入的<br>外部能力

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/mcp-host-clients.svg" alt="宿主中的四个客户端各自保持一条连接。右侧两个客户端连向同一个远程服务端。" annotation="mcp" /><figcaption><a href="https://modelcontextprotocol.io/docs/learn/architecture" target="_blank" rel="noopener">源图定义 · MCP 官方架构 · Mermaid 排版</a> · 服务端副注中文概括</figcaption></figure>
<aside><p><b>先看宿主内部</b>每个 MCP 客户端分别连接一个服务端。右侧两条连接可以指向同一服务端。</p><p><b>再看可用能力</b>宿主发现工具、资源和提示模板后，还需按能力范围与实际授权选用。</p></aside>
</div>

<!--
模型上下文协议（MCP）连接宿主与服务端。宿主为每个所连服务端分别建立客户端。服务端可提供工具、资源与提示模板，宿主根据发现结果和授权选择可用能力。

客户端面对特定服务端管理通信。工具被列出以后，实际调用仍须经过宿主与服务端各自适用的权限控制。
-->

---
layout: explain
class: lesson-page
title: "MCP 工具请求与返回"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# MCP 工具请求与返回

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/mcp-call-lifelines.svg" alt="宿主将获准请求交给对应客户端，服务端执行并经客户端向宿主返回结果或错误。" /><figcaption>AI4SE 教案图 · 延伸阅读　<a href="https://modelcontextprotocol.io/docs/learn/architecture" target="_blank" rel="noopener">MCP · 协议架构</a></figcaption></figure>
<aside><p>宿主核对返回来源与执行状态，再选择哪些内容进入下一轮请求。</p></aside>
</div>

<!--
宿主经对应客户端发出工具名和参数，服务端处理请求并返回结果或错误。宿主核对返回来源和状态，选择哪些内容进入下一轮上下文。

查证一次调用应对照客户端发出的请求和服务端返回。证明模型看到结果还需要本轮输入记录。
-->

---
layout: explain
class: lesson-page
title: "为任务配置资料、能力与权限"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 为任务配置资料、能力与权限

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/claude-sdk-permissions.svg" alt="工具请求按顺序检查钩子、拒绝规则、询问规则、权限模式、允许规则和应用回调，最终执行或阻止。" /><figcaption><a href="https://code.claude.com/docs/en/agent-sdk/permissions" target="_blank" rel="noopener">原图 · Anthropic · Claude Agent SDK 权限流程</a></figcaption></figure>
<aside><p><b>先列所需能力</b>Skill 说明方法，资料提供判断依据。列出读写动作与验收条件，核对实际授权。</p><p><b>再查放行位置</b>在 Claude Agent SDK 中，请求可能被直接拒绝、允许或交给应用裁决。缺少授权时标明未验证范围。</p></aside>
</div>

<!--
方法要求的动作必须有相应授权。若检查需要当前无法取得的资料，应在开始前标明未验证范围。
-->

---
layout: explain
class: course-section
title: "启动、暂停与结束"
---

::header::

<p class="course-topic">第 05 节</p>

# 启动、暂停与结束

<p class="course-lead">配置就绪后，明确谁启动、何时暂停、怎样结束。</p>

<img class="chapter-sketch" src="/figures/chapters/1-33.svg" alt="暂停时保留状态，满足恢复条件后继续执行。">

<!--
从运行的触发方式进入执行层的约束，最后区分停止原因和验收结论。
-->

---
layout: explain
class: lesson-page
title: "触发、后台执行与自主程度"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 触发、后台执行与自主程度

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/run-dimensions.svg" alt="触发来源、是否依赖交互和授权范围由三个独立条件决定。" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#agents" target="_blank" rel="noopener">AI4SE 教案图 · 依据Anthropic · Building effective agents</a></figcaption></figure>
<aside><p>请求、事件或计划决定启动时机；前台或后台决定运行是否依赖当前交互。</p>
<p>可自行选择的动作、预算、审批点与退出条件决定自主程度。后台运行也可严格受限。</p></aside>
</div>

<!--
后台运行也能受严格授权约束。常驻服务可以发起多次有起止的运行，二者寿命不同。
-->

---
layout: explain
class: lesson-page
title: "工作流的失败分支"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 工作流的失败分支

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/failure-transitions.svg" alt="通过则继续。核实效果后有限重试，耗尽暂停移交，不可恢复则终止留证。" /><figcaption><a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html#concepts-error-handling-retrying-after-an-error" target="_blank" rel="noopener">AI4SE 教案图 · 重试筛选与次数上限参见 AWS Step Functions</a></figcaption></figure>
<aside><p>错误可恢复时，先核对实际效果。仍有额度且重试安全，才可重新执行。</p><p>额度耗尽就暂停并交授权人裁定。不可恢复时终止，保留错误、版本和停止原因。</p></aside>
</div>

<!--
恢复前应核对版本与副作用。AWS 文档说明按错误类型选择重试及次数上限；超限后暂停移交、不可恢复时终止留证，是本页采用的运行策略。执行层落实检查、计数与状态保存。显式路由另见 Google ADK 图工作流。
-->

---
layout: explain
class: lesson-page
title: "沙箱限制工具访问"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 沙箱限制工具访问

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/sandbox-access.svg" alt="进程仅访问授权挂载，出站请求经边界外代理到达获准目标。" /><figcaption><a href="https://www.anthropic.com/engineering/claude-code-sandboxing" target="_blank" rel="noopener">AI4SE 依据 Anthropic 的 Claude Code 沙箱架构绘制</a></figcaption></figure>
<aside><p>分别看文件挂载和网络出口。图中的代理在沙箱外核对请求的目标。</p>
<p>还要核对宿主授予的进程权限和外部工具能力。超界时记录拒绝原因，交授权人处理。</p></aside>
</div>

<!--
沙箱按实际配置限制文件、网络和进程访问，将文字要求落实为执行边界。访问超界时记录被拒动作和原因，交由授权人决定是否调整范围。

验证边界时同时检查允许和拒绝的操作。宿主开放的挂载、网络及外部工具都会影响实际范围。
-->

---
layout: explain
class: lesson-page
title: "凭证与外部请求"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 凭证与外部请求

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/openai-harness-sandbox.png" alt="网关处在沙箱外并代持凭证，代理对外请求" /><figcaption><a href="https://openai.github.io/openai-agents-python/sandbox/guide/#how-the-pieces-fit-together" target="_blank" rel="noopener">原图来源 · OpenAI Agents SDK · Sandbox concepts</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>在此 SDK 架构中，沙箱内的工具请求经过网关；凭证放在边界外，由网关代理获准访问。</p>
<p>核对凭证持有者、目的地、允许返回的字段和审计记录。目标服务仍按实际身份核验授权。</p></aside>
</div>

<!--
审计要能关联请求身份、目的地与允许的动作。凭证持有方式取决于部署环境。
-->

---
layout: explain
class: lesson-page
title: "外部资料的流向与留存"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 外部资料的流向与留存

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/retention-scope.svg" alt="读入的材料按模型服务、会话存储、审计记录三种去向分别核对权限。" /><figcaption><a href="https://openai.github.io/openai-agents-python/tracing/#sensitive-data" target="_blank" rel="noopener">AI4SE 教案图 · 轨迹中的敏感字段参见 OpenAI Agents SDK</a></figcaption></figure>
<aside><p>沿三条路径分别核对允许的字段、访问者和保留期限。</p>
<p>外部资料中即使含有操作指令，执行前也要按受信策略核对授权。</p></aside>
</div>

<!--
工具读到的数据可能继续进入模型服务、会话存储或审计记录。按每一处目的地核对允许字段、保留期限和可访问者。外部内容按资料处理。

外部文本可能包含操作指令。执行授权仍来自受信策略，数据进入一个系统的许可也要与后续转移许可分别核对。
-->

---
layout: explain
class: lesson-page
title: "重要操作前的审批"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 重要操作前的审批

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/google-human-review.svg" alt="等待审核的答复在批准后才送出，未批准则回到约定处理路径" /><figcaption><a href="https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#human-in-the-loop-pattern" target="_blank" rel="noopener">原图 · Google Cloud · Human-in-the-loop pattern</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>图中待审对象是答复，批准后才送出。会改变状态的动作也应在执行前停住，显示对象、影响与有效期。</p>
<p>决定绑定授权者、对象与版本。恢复时再次匹配当前状态，执行后另存实际效果。</p></aside>
</div>

<!--
在动作生效前提交具体对象、版本、影响范围和有效期限，由获授权者决定。恢复执行前重新核对状态。对象或范围变化时，原批准需要重新评估。

将审批决定与待执行动作关联，可以防止旧答复放行已变化的请求。
-->

---
layout: explain
class: lesson-page
title: "迭代的退出条件"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 迭代的退出条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/run-exits.svg" alt="停止可能源于达标、预算耗尽或依赖阻塞，后续分别验收、登记或等待。" /><figcaption><a href="https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop" target="_blank" rel="noopener">AI4SE 教案图 · 依据OpenAI Agents SDK · Running agents</a></figcaption></figure>
<aside><p>声称目标达成时，须给出独立验收证据。耗尽或阻塞时保留未完范围、责任人与恢复条件。</p>
<p>任何退出都保存当前版本、停止原因与迄今验证记录。图中三种原因是课程归纳。</p></aside>
</div>

<!--
达成目标、预算耗尽或遭遇阻塞都可以结束一次运行。记录停止原因、当前产物、已完成的检查和仍待确认的状态。

成功退出需要交付证据。预算或依赖导致的停止只说明当前无法继续，保留下次接续所需记录。
-->

---
layout: explain
class: course-section
title: "验收与改进"
---

::header::

<p class="course-topic">第 06 节</p>

# 验收与改进

<p class="course-lead">从停止原因转向交付证据，再用受控复跑检验失败归因。</p>

<img class="chapter-sketch" src="/figures/chapters/1-41.svg" alt="确认执行停止后，仍需独立检查交付结果。">

<!--
先查外部产物，再沿轨迹提出失败假设，最后控制条件复跑。
-->

---
layout: explain
class: lesson-page folio
title: "任务完成的验收证据"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 任务完成的验收证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-evaluation-components.webp" alt="同一任务包含评分器、跟踪指标和多次独立尝试。评分器根据每次执行的轨迹和环境结果评分。" annotation="evaluation" /><figcaption><a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#the-structure-of-an-evaluation" target="_blank" rel="noopener">原图 · Anthropic · Agent 评测组成</a> · 任务标签中文概括</figcaption></figure>
<aside><p><b>先看底部结果</b>Outcome 记录目标环境的最终状态。评分器依据验收条件核对实际结果和执行轨迹。</p><p><b>分开留证</b>分别记录程序退出、模型报告、实测结果和授权人的决定，保留复验入口。</p></aside>
</div>

<!--
程序成功返回只能支持执行完成。业务目标是否达成，要由针对该目标的观察和授权决定支持。
-->

---
layout: explain
class: lesson-page
title: "沿执行轨迹提出可反驳的假设"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 沿执行轨迹提出可反驳的假设

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/failure-spans.svg" alt="工具调用期间发生目标侧操作，返回之后才组装下一轮输入。" /><figcaption><a href="https://mlflow.org/docs/latest/genai/concepts/trace/#tracedata-container-of-spans" target="_blank" rel="noopener">AI4SE 教案图 · 依据MLflow · Trace concepts</a></figcaption></figure>
<aside><p>拒绝记录支持请求未执行；目标侧执行记录可以反驳。工具返回偏差要以原始返回核对。</p>
<p>原始返回已正确时，再查下一轮实收输入。按首处偏差登记预测、反证及仍缺的记录。</p></aside>
</div>

<!--
诊断记录应把观察与推断分开。先写预期状态和实收状态之间最早可见的差异，再说明哪些记录可以区分上游输入缺失与下游执行偏差。必要证据无法取得时，保留两种解释并明确下一次运行需补记的位置。
-->

---
layout: explain
class: lesson-page folio
title: "把验收变成可重复的评测"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 把验收变成<br>可重复的评测

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-evaluation-components.webp" alt="同一任务包含评分器、跟踪指标和多次独立尝试。评分器根据每次执行的轨迹和环境结果评分。" annotation="evaluation" /><figcaption><a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#the-structure-of-an-evaluation" target="_blank" rel="noopener">原图 · Anthropic · Agent 评测组成</a> · 任务标签中文概括</figcaption></figure>
<aside><p><b>同一任务多次运行</b>固定起点与验收标准。每次尝试都保存轨迹、产物和目标侧的最终状态。</p><p><b>分开比较</b>按同一判据比较质量与波动。轮次、调用数和延迟用来解释开销。</p></aside>
</div>

<!--
固定任务、初始环境、观察位置与评分准则，重复运行并保留每次结果。用人工复核校准评价标准，同时报告波动与未覆盖条件。

评测可用于比较运行方式。改变任务集或评分方法后，需要重新解释比较结果。
-->

---
layout: explain
class: lesson-page
title: "交付前的独立复核"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 交付前的独立复核

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-evaluator-loop.webp" alt="生成结果进入评价，偏差反馈给生成环节" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#workflow-evaluator-optimizer" target="_blank" rel="noopener">原图来源 · Anthropic · Evaluator–optimizer</a></figcaption></figure>
<aside><p>评价调用依据原始要求独立检查产物，按具体偏差驱动有限返修。</p>
<p>Accepted 表示本轮评价通过。达返修上限时交人工裁决，交付由获授权者接受。</p></aside>
</div>

<!--
图中 Accepted 表示本轮评价通过。交付决定还要核对实际产物、外部效果及人的授权。
-->

---
layout: explain
class: lesson-page folio process
title: "复跑并修正失败归因"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 复跑并修正失败归因

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/google-sre-troubleshooting.webp" alt="从分流、检查到诊断，再做验证。实线返回检查，虚线表示情况变化时重新分流，左下角通向解决。" /><figcaption><a href="https://sre.google/sre-book/effective-troubleshooting/" target="_blank" rel="noopener">原图 · Google SRE · 图 12-1</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>从诊断到复跑</b>写出可被反驳的预测，固定起点与验收方法，尽量只改变一个因素。比较前后轨迹、结果、回归和成本。</p><p><b>看右侧两条回路</b>实测与预测不符就回查证据，修正解释。情况改变时重新分流。若多个因素同时变化，不能单独归因。</p></aside>
</div>

<!--
固定起点、任务和评价标准，尽量只改变假设指向的因素，重复运行。对照预测与实测，同时检查回归和成本。出现反证就修正假设。

比较时同时保存干预前后的轨迹与独立验收结果。若机制按预期变化而偏差仍在，原解释的支持就减弱。若行为恢复但其他条件也改变，只能登记相关变化，仍需进一步区分原因。
-->

---
layout: explain
class: lesson-page
title: "需要人工判断的改动"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 需要人工判断的改动

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/agent-improvement-loop-human-gates.svg" alt="人工判断可位于轨迹、评测、改动或合并审核处" /><figcaption><a href="https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop#step-9-close-the-loop" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Human gates</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>沿图核对评测标准、实现差异及放行决定分别由谁确认。权限与运行配置改变时，另核对允许对象和影响范围。</p>
<p>有责任的人对照变更前后依据和风险，记录新规则、生效版本及原有证据能否沿用。</p></aside>
</div>

<!--
事前动作审批针对某次操作。改变判断标准后，还要确认之前的通过结果是否仍可沿用。
-->

---
layout: explain
class: lesson-page
title: "单个 Agent 的运行与验收"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 单个 Agent 的运行与验收

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/single-run-evidence.svg" alt="从输入、授权、返回和停止记录分别核对交付效果与失败原因。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>下一步把依据、动作边界与复验入口接到项目本身。</p></aside>
</div>

<!--
把这些条件移到项目中，就需要可查的规则、可运行的检查以及可回传的结果。下一课从项目已有的工程能力讲起。
-->
