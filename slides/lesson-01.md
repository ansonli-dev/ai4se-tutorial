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

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-codex-loop.svg" alt="从用户输入到模型推理，向左生成答复，向右调用工具并把结果带回推理。" /><figcaption><span>右侧将工具结果送回模型，左侧输出答复。</span><a href="https://openai.com/index/unrolling-the-codex-agent-loop/#the-agent-loop" target="_blank" rel="noopener">原图 · OpenAI</a></figcaption></figure>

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
class: course-section portrait-art
title: "模型与工具"
---

::header::

<p class="course-topic">第 01 节</p>

# 模型与工具

<p class="course-lead">从模型提出工具请求，<br>到应用返回执行结果。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-function-calling.png" alt="开发者侧和模型侧之间依次传递工具定义、请求、结果与最终答复，第 3 步在应用侧执行函数。" /><figcaption><span>第 2 步，模型请求调用。<br>第 3 步，应用执行函数。<br>第 4 步，应用送回结果。</span><a href="https://developers.openai.com/api/docs/guides/function-calling#the-tool-calling-flow" target="_blank" rel="noopener">原图 · OpenAI · Function calling</a></figcaption></figure>

<!--
先界定模型可以生成的输出，再看应用如何提供资料并执行工具请求。
-->

---
layout: explain
class: lesson-page folio process
title: "模型推理与输出"
---

::header::

<p class="course-topic">第 01 课　/　模型与工具</p>

# 模型推理与输出

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/hf-greedy-search.png" alt="从 The 出发，红线先选概率 0.5 的 nice，再选条件概率 0.4 的 woman。" /><figcaption><a href="https://huggingface.co/blog/how-to-generate#greedy-search" target="_blank" rel="noopener">原图 · Patrick von Platen / Hugging Face · 贪心解码</a></figcaption></figure>
<aside><p><b>沿红线读两次选择</b>从 The 出发，先选 nice（0.5）。把它追加到前缀后，再选 woman（0.4）。</p><p><b>从单词到词元</b>原图用单词说明贪心解码。实际模型逐个预测词元，一个词可以拆成多个词元。</p></aside>
</div>

<!--
文本经分词编码成词元（Token）。模型根据当前序列预测下一词元的概率分布。贪心解码每步取概率最高的词元，采样可以选择其他词元。

应用在生成后解析输出，再决定是否调用工具。生成与执行分别留证。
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
<aside><p>Agent 围绕目标组织模型判断、工具执行和反馈。模型提出请求，宿主核验授权后调度工具。</p>
<p>工具返回后，宿主再选择哪些内容进入下一轮输入。</p></aside>
</div>

<!--
图中 Action 表示选定动作，Feedback 表示环境反馈。请求参数说明拟做什么，执行记录和动作后的观察说明实际发生了什么。界面操作须限定范围，取得新画面后再核对外部状态。

核对下一次模型请求，才能确定哪些反馈送到了模型。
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
class: course-section portrait-art
title: "本轮上下文"
---

::header::

<p class="course-topic">第 02 节</p>

# 本轮上下文

<p class="course-lead">应用从工具返回的资料中，<br>选出下一轮请求要带的内容。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-context-window.png" alt="随着前轮输入和输出带入下一轮，绿色输入部分增大。第三轮输出超出窗口的部分被截断。" /><figcaption><span>从左到右，绿色输入逐轮增加。<br>第三轮超出虚线的输出被截断。</span><a href="https://developers.openai.com/api/docs/guides/conversation-state#managing-context-for-text-generation" target="_blank" rel="noopener">原图 · OpenAI · Conversation state</a></figcaption></figure>

<!--
同一会话可以留下多轮记录。接下来要区分可查的历史、本轮的输入和为输出预留的空间。截断只是原图展示的一种情况，超出窗口的实际处理取决于产品配置。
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
上下文是本次调用实际收到的指令、任务资料、历史片段和工具结果。

记录若只保存摘要，就只能确认摘要可见。要判断模型引用的结论是否有依据，还需对照原文，检查摘要是否遗漏了适用条件。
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
<aside><p><b>左图 · 单轮输入</b>系统指令给出边界和优先级，与用户消息一起送入模型。</p><p><b>右图 · 逐轮筛选</b>工具结果沿底部回到历史。按目标选入资料和历史，给输出留出空间。</p></aside>
</div>

<!--
会话保存的消息可以超过一次调用的容量。指令、资料和历史共同占用窗口，组装输入时还要为输出预留词元。

同一会话的不同调用可能收到不同资料。定位偏差时，逐轮比较实际请求中的内容、来源和版本。
-->

---
layout: explain
class: lesson-page folio
title: "指令的粒度"
---

::header::

<p class="course-topic">第 01 课　/　本轮上下文</p>

# 指令的粒度

::default::

<div class="atlas">
<figure><ProjectionImage :labels="['步骤过细', '边界清楚，方法可选', '要求过泛']" src="/figures/lesson-01-sources/anthropic-instructions.webp" alt="左侧规定大量操作细节，右侧缺少明确指引，中间说明职责、可用资源和行动原则。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#the-anatomy-of-effective-context" target="_blank" rel="noopener">Anthropic · 指令粒度</a></figcaption></figure>
<aside><p><b>先看两端</b>左侧把步骤写死，右侧又缺少判断依据。</p><p><b>再看绿色区间</b>写清边界与验收标准，给方法留出选择。权限由执行端落实。</p></aside>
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
窗口有限时，裁剪会移除部分消息，摘要会压缩选中的信息。两者都应优先保留现行约束、关键决定和未决事项。

近期信息未必最重要，摘要也可能丢失限定条件。保留原文、版本和回查位置。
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
<aside><p>摘要 1 覆盖调用 1–3，摘要 2 覆盖调用 3–6。两段都含第 3 次调用，压缩后要能回查原始事件。</p>
<p>接续时按摘要索引找到权威原文、当前产物与最近检查，复核版本和未决条件。</p></aside>
</div>

<!--
回指让接手者可以重新读取原始证据。版本已变化时，应先界定受影响的结论，再更新摘要。
-->

---
layout: explain
class: course-section portrait-art
title: "会话、记忆与检索"
---

::header::

<p class="course-topic">第 03 节</p>

# 会话、记忆与检索

<p class="course-lead">本轮收到的资料，<br>下一轮还能找到哪些？</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-agent-memory.jpg" alt="两列对比同一段后续对话。左侧重新询问背景，右侧利用先前保存的设备与问题信息接续。" /><figcaption><span>对照最后一条回复。<br>左列再次询问设备信息，<br>右列沿用此前的记录。</span><a href="https://developers.openai.com/cookbook/examples/agents_sdk/session_memory#why-context-management-matters" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Session Memory</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>

<!--
会话保存事件，长期记忆保存经选择的事实，检索为当前问题寻找相关资料。两列对照说明可见回复的差异，具体读取了哪些记录要查实际输入。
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

<div class="atlas wide compact">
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
class: lesson-page
title: "值得长期保留的信息"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 值得长期保留的信息

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/google-memory-bank.png" alt="会话事件与可跨会话召回的记忆分别存放" /><figcaption><a href="https://docs.cloud.google.com/gemini/platform/scale/memory-bank" target="_blank" rel="noopener">原图来源 · Google Cloud · Memory Bank</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>左上会话保存事件。沿箭头向右，提取、归并的信息进入记忆库。</p><p>按需召回时，还要核对事实的有效期、更新责任和删除路径。</p></aside>
</div>

<!--
过期信息若被召回，会影响后续判断。为可变事实登记来源和更新时间，便于重新核验。
-->

---
layout: explain
class: lesson-page folio
title: "从记忆索引回到原始证据"
---

::header::

<p class="course-topic">第 01 课　/　会话、记忆与检索</p>

# 从记忆索引<br>回到原始证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-agent-memory.webp" alt="底部是可检索的事件记录，向上依次是记忆笔记、整理后的记忆和注入会话的上下文。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/components-of-agent-memory" target="_blank" rel="noopener">Anthropic · 记忆层次</a></figcaption></figure>
<aside><p><b>图中从下往上读</b>从事件记录提取笔记，整理成记忆，再选取内容注入下一次会话。</p><p><b>复核时反向查证</b>沿索引回到原始记录，核对出处、版本和适用范围。</p></aside>
</div>

<!--
原图底部的记录能直接用于生成不同层次的记忆。最上方是每次会话都会加载的内容。写入记忆与送入模型发生在不同阶段。

复核时，为知识条目保留指向原始记录的索引。召回后先核对版本与适用性，再决定是否纳入当前上下文。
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
<figure><ProjectionImage :labels="['提出问题', '问题向量化', '召回片段', '补充上下文', '返回回答']" src="/figures/references/aws-rag-runtime.png" alt="问题先转成向量，再从向量库检索相关文档。应用把文档与问题一同送给文本模型，返回回答。" /><figcaption>原图 · <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html" target="_blank" rel="noopener">Amazon Bedrock · 运行时检索与生成</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>检索</b>图中用问题向量查找相似片段。应用按权限筛选，核对来源和版本。</p><p><b>生成</b>应用把问题、指令和选定片段送入文本模型。回答中的结论应有原文支持。</p></aside>
</div>

<!--
这张图用向量相似度检索资料。RAG 也可以使用关键词检索。先对照检索结果和本轮输入，确认哪些片段送到了模型，再核对原文的限定条件是否保留。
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
<figure><ProjectionImage :labels="['数据源', '切分文档', '片段向量化', '写入向量库']" src="/figures/references/aws-rag-preprocess.png" alt="从数据源读取文档，切分为片段，通过嵌入模型生成向量，再写入向量库。" /><figcaption>原图 · <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html" target="_blank" rel="noopener">Amazon Bedrock · 入库前的文档处理</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>先查入库</b>核对原文版本、切分边界和索引记录，确认目标片段已入库。</p><p><b>再查检索与生成</b>比对召回结果和模型实际输入，再查原文能否支持回答。无记录的环节标为未知。</p></aside>
</div>

<!--
入库时，嵌入模型把片段转成向量。检索时，问题向量和片段向量须处在可比较的向量空间。先查来源和入库记录，再查上一页的运行记录。

若召回后还有重排或截断，对照处理前后的片段，找出最早丢失依据的环节。没有保存记录的环节标为未知。
-->

---
layout: explain
class: course-section
title: "运行层与扩展"
---

::header::

<p class="course-topic">第 04 节</p>

# 运行层与扩展

<p class="course-lead">运行层将模型和资料<br>接到工具与执行环境。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/langchain-agent-model-harness.svg" alt="模型居中，技能、工具、上下文、子 Agent、系统提示和记忆共同组成外围运行能力。" /><figcaption><span>模型位于中心。外圈提供<br>工具、记忆和上下文等能力。</span><a href="https://docs.langchain.com/oss/python/langchain/agents#core-components" target="_blank" rel="noopener">原图 · LangChain · Agents</a> · <a href="./figures/LANGCHAIN-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>

<!--
先定位会话、调度和执行环境，再把规则、扩展与权限放回各自的生效位置。
-->

---
layout: explain
class: lesson-page folio process
title: "Harness 协调一次运行"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Harness <br>协调一次运行

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/agent-components.svg" alt="运行层组织指令与记忆，并连接模型和工具" /><figcaption><a href="https://docs.cloud.google.com/docs/ai-ml/generative-ai/glossary#ai-agents" target="_blank" rel="noopener">原图来源 · Google Cloud · Generative AI glossary</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>左侧编排层持有指令和记忆，右侧模型提出动作，工具负责执行。运行层组装输入、核查策略，再调度获准请求。</p>
<p>每轮保留请求、返回与状态。工具造成的实际效果需到执行环境查证。</p></aside>
</div>

<!--
沿图追踪一次调用。模型依赖运行层选入的资料，工具依赖运行层核准的请求。

回程也有一次选择。宿主可以保留完整返回，只将其中一部分送入后续输入。排查偏差时，把目标侧状态、工具原始返回和模型实收内容放在一起比对。
-->

---
layout: explain
class: lesson-page folio vertical
title: "会话、运行层与执行环境"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 会话、运行层与执行环境

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-managed-interfaces.webp" alt="运行层分别连接会话、沙箱、工具和调度服务" /><figcaption><a href="https://www.anthropic.com/research/managed-agents#decouple-the-brain-from-the-hands" target="_blank" rel="noopener">原图 · Anthropic · Scaling Managed Agents with stable interfaces</a></figcaption></figure>
<aside><p><b>中央 · 运行层</b>模型提出动作，Harness 核验并调度。上方是工具接口，下方是编排层。</p>
<p><b>两侧 · 记录与执行</b>左侧会话记录请求和返回，右侧沙箱执行获准的操作。排查时对照提案、执行状态与会话事件。</p></aside>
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
<figure><ProjectionImage :labels="['应用与授权', '运行层与沙箱', '外部数据与操作']" src="/figures/lesson-01-sources/codex-platform-agent-stack.webp" alt="应用与 Codex App Server 交换上下文和事件，授权的业务动作经 MCP 执行并更新产品状态。" /><figcaption><a href="https://developers.openai.com/blog/codex-as-a-platform#build-software-around-the-workflow" target="_blank" rel="noopener">原图 · OpenAI · Codex as a platform</a></figcaption></figure>
<aside><p>应用确定规则和授权，运行层限制文件与网络访问。</p><p>外部工具按授权执行。下方红线表示已批准的变更回到应用。</p></aside>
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-01-sources/openai-project-rules.png" alt="OpenAI 文档中的项目说明列出提交拉取请求前的检查命令，以及行为变更时需同步更新的文档目录。" /><figcaption><a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md#layer-project-instructions" target="_blank" rel="noopener">原文截图 · OpenAI · 仓库根目录的 AGENTS.md</a></figcaption></figure>
<aside><p><b>第一条 · 检查入口</b>发起拉取请求前运行 npm run lint。是否通过，要查执行记录。</p>
<p><b>第二条 · 文档责任</b>公共工具的行为有变，就在 docs/ 更新相应说明。</p></aside>
</div>

<!--
项目说明只放在适用范围内持续有效的要求，细节链接到权威资料。Codex 从项目根目录沿路径读取到当前目录，离工作位置更近的说明可覆盖冲突要求。实际加载范围还须核对宿主记录。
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
<aside><p>看 File 列。SKILL.md 头部用名称与描述标明用途，正文写步骤与边界。附带文件提供资料或脚本。</p>
<p>图中 unlimited* 指可捆绑的资源总量，本轮上下文仍有限。具体加载时机由宿主决定。</p></aside>
</div>

<!--
对照 Context Window 和词元数两列。图中实现常驻加载元数据，主说明在技能触发时才占用上下文。

前两行的词元量只描述这一实现。要确定本轮的实际用量，还要查哪些内容进入了请求。
-->

---
layout: explain
class: lesson-page folio
title: "Skill 的按需加载"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# Skill 的按需加载

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-skill-context.webp" alt="上方是可发现的技能摘要。选中技能后，先读取主说明，再按其中的引用读取附带资源。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills#skills-and-the-context-window" target="_blank" rel="noopener">Anthropic · Skill 与上下文</a> · <a href="https://agentskills.io/home#how-do-agent-skills-work" target="_blank" rel="noopener">Agent Skills · 渐进式披露</a></figcaption></figure>
<aside><p><b>上方 · 发现与匹配</b>宿主提供名称和描述，供模型匹配当前请求。</p>
<p><b>右侧 · 按需读取</b>先读 SKILL.md，再按引用读 forms.md。核对返回内容是否进入本轮输入。</p></aside>
</div>

<!--
排查时分别确认能力可发现、此次已选中、所需资源确实可访问。三处记录可以定位不同缺口。
-->

---
layout: explain
class: lesson-page folio
title: "把固定检查交给脚本"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# 把固定检查交给脚本

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-skill-code.webp" alt="左侧指令引用右侧的可执行脚本。指令说明调用条件，脚本实现具体逻辑。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills#skills-and-code-execution" target="_blank" rel="noopener">Anthropic · Skill 与脚本</a></figcaption></figure>
<aside><p><b>沿紫色箭头读</b>左侧 forms.md 指定调用条件，右侧脚本 extract_fields.py 提取表单字段。</p><ProjectionDetail source="/figures/lesson-01-sources/anthropic-skill-code.webp" :region="[80, 610, 309, 56]" alt="forms.md 中的脚本调用和输入输出参数" />
<p><b>用脚本做检查时</b>记录受检版本、依赖和原始输出，区分通过、失败与环境阻塞。</p></aside>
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
<aside><p>黄色标记包括消息、事件及运行、模型与工具调用前后的回调，红色标记对应异常回调。Hook 的作用取决于具体触发点。</p>
<p>Plugin 由宿主定义打包和注册方式。<a href="https://code.claude.com/docs/en/plugins">Claude Code</a> 还支持将技能和连接组织为插件。</p></aside>
</div>

<!--
ADK 的生命周期回调说明处理逻辑在何时触发。插件说明能力如何注册和分发，一个插件可以包含多种能力。

核对宿主是否允许该回调阻断动作。动作完成后才触发的回调，无法在执行前拦下这次请求。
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
<figure><ProjectionImage src="/figures/references/mcp-host-clients.svg" alt="同一宿主内有四个客户端。前两个分别连接本地服务端，后两个各自连接同一远程服务端。" /><figcaption>官方 Mermaid 图源排版 · <a href="https://modelcontextprotocol.io/docs/learn/architecture" target="_blank" rel="noopener">MCP · 协议架构</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>从上往下看连接</b>每个客户端连接一个服务端。右侧两个客户端分别连接同一远程服务端。</p><p><b>再核对可用能力</b>服务端可提供工具、资源和提示模板。宿主按发现结果和授权选用。</p></aside>
</div>

<!--
模型上下文协议（MCP）约定客户端和服务端如何通信。从宿主内的四个客户端沿线向下看，连接数可以多于服务端数。

工具被列出后，实际调用仍需通过宿主和服务端各自的权限检查。
-->

---
layout: explain
class: lesson-page folio process
title: "MCP 工具请求与返回"
---

::header::

<p class="course-topic">第 01 课　/　运行层与扩展</p>

# MCP 工具请求与返回

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/mcp-tools-message-flow.svg" alt="上方列出工具，中段客户端向服务端发出 tools/call 并收到结果，下方为可选的工具清单变更订阅。" /><figcaption><a href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools#message-flow" target="_blank" rel="noopener">官方 Mermaid 图源排版 · MCP · 工具消息流（2026-07-28）</a> · <a href="./figures/lesson-01-sources/MCP-SPEC-LICENSE.txt" target="_blank" rel="noopener">许可说明</a></figcaption></figure>
<aside><p><b>看中段 Invocation</b>客户端发出 tools/call，服务端通过虚线返回结果。左向箭头表示结果送给模型处理。</p><p><b>课程补充 · 核对实收</b>宿主核对来源与状态，选择送入下一轮的内容。要确认模型看到了什么，还要查本轮输入。</p></aside>
</div>

<!--
先列出工具，模型选择后由宿主核对授权，客户端发送工具名和参数。服务端可能返回结果或错误。对照请求与返回，再查下一轮实际输入。下方虚线框是可选的工具清单变更订阅。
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
<figure><ProjectionImage :labels="['请求', '钩子', '拒绝规则', '询问规则', '权限模式', '允许规则', '应用裁决']" src="/figures/references/claude-sdk-permissions.svg" alt="钩子或拒绝规则可拦截请求。命中询问规则时直达应用回调，否则继续检查权限模式和允许规则，尚未放行才交应用裁决。" /><figcaption><a href="https://code.claude.com/docs/en/agent-sdk/permissions" target="_blank" rel="noopener">原图 · Anthropic · Claude Agent SDK 权限流程</a></figcaption></figure>
<aside><p><b>先列所需能力</b>按验收条件列出资料、Skill 和读写动作，逐项核对授权。</p><p><b>再查放行位置</b>请求可能被拒绝、放行或交给应用裁决。缺少授权时标明未验证范围。</p></aside>
</div>

<!--
沿 Claude Agent SDK 权限图的中间一行从左向右读。命中拒绝规则会下行至阻止分支。命中询问规则则沿蓝线直达应用回调。应用没有收到裁决请求时，先查宿主的判定记录。
-->

---
layout: explain
class: course-section portrait-art
title: "启动、暂停与结束"
---

::header::

<p class="course-topic">第 05 节</p>

# 启动、暂停与结束

<p class="course-lead">配置就绪后，明确谁启动、何时暂停、怎样结束。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/langgraph-static-interrupt.png" alt="图中从开始经 call_model 到结束，右侧 Interrupt After 已勾选，在模型步骤后设置暂停点。" /><figcaption><span>右侧勾选 Interrupt After，<br>运行会在模型调用后暂停。</span><a href="https://docs.langchain.com/oss/python/langgraph/interrupts#using-langsmith-studio" target="_blank" rel="noopener">原图 · LangGraph · Interrupts</a> · <a href="./figures/LANGCHAIN-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>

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

<div class="atlas wide paired-charts">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-auto-approval.png" alt="横轴是先前会话数，纵轴是全自动批准的会话占比，整体上升。" /><figcaption><a href="https://www.anthropic.com/research/measuring-agent-autonomy#experienced-users-in-claude-code-auto-approve-more-frequently-but-interrupt-more-often" target="_blank" rel="noopener">原图 · Anthropic · 图 2　自动批准的会话占比</a></figcaption></figure><figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-interruptions.png" alt="横轴同为先前会话数，纵轴是用户中断的轮次占比，整体上升。" /><figcaption><a href="https://www.anthropic.com/research/measuring-agent-autonomy#experienced-users-in-claude-code-auto-approve-more-frequently-but-interrupt-more-often" target="_blank" rel="noopener">原图 · Anthropic · 图 3　被中断的轮次占比</a></figcaption></figure>
<aside><p><b>横轴 · 过往会话数</b>从 10 到 1000 次，左图全自动批准的会话占比、右图用户中断的轮次占比总体都上升。</p><p><b>课程补充</b>请求、事件或计划决定何时启动。后台也能等待审批，自主程度取决于授权和限制。</p></aside>
</div>

<!--
两图来自 2025 年 9 月 19 日后注册用户的 Claude Code 交互记录。横轴是对数刻度，两项比例各有分母，只说明相关性。

后台能否脱离交互与动作权限分开核实。另查预算、审批点和退出条件。常驻服务可发起多次运行。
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
<figure><ProjectionImage src="/figures/lesson-01-sources/aws-retry-catch.png" alt="右侧列出最初失败、两次重试失败和捕获错误的记录。左侧高亮的是 CustomErrorFallback 分支。" /><figcaption><a href="https://docs.aws.amazon.com/step-functions/latest/dg/tutorial-handling-error-conditions.html" target="_blank" rel="noopener">原图 · AWS Step Functions · 错误与回退</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>右侧记录，左侧分支</b>初次执行和两次重试都失败，随后捕获错误，进入绿色的 CustomErrorFallback。</p><p><b>课程补充 · 重试前</b>查目标端是否已生效。已生效就补记，效果未知且无法防重时暂停查证。</p></aside>
</div>

<!--
能排除原请求生效或能防重时，才核对版本、可恢复性、授权和重试额度。额度耗尽就暂停并交授权人裁定。不可恢复则终止，留存错误、版本和停止原因。

图中回退成功仅说明错误得到处理。
-->

---
layout: explain
class: lesson-page folio
title: "沙箱限制工具访问"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 沙箱限制工具访问

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-sandbox.webp" alt="右上显示沙箱内获准和被拒的操作。网络请求经套接字交给代理，按目标和权限放行、拒绝或提请确认。" /><figcaption>原图 · <a href="https://www.anthropic.com/engineering/claude-code-sandboxing" target="_blank" rel="noopener">Anthropic · Claude Code 沙箱</a></figcaption></figure>
<aside><p><b>右上 · 文件访问</b>写入路径受限。图中允许写入 ./README.md，拒绝写入 ~/.bad_file。</p>
<p><b>下方 · 网络出口</b>请求经代理检查。已知目标按规则放行或拒绝，未知目标请用户确认。</p></aside>
</div>

<!--
沙箱按实际配置限制文件、网络和进程访问，将文字要求落实为执行边界。访问超界时记录被拒动作和原因，交由授权人决定是否调整范围。

验证边界时同时检查允许和拒绝的操作。宿主开放的挂载、网络及外部工具都会影响实际范围。
-->

---
layout: explain
class: lesson-page folio vertical
title: "凭证与外部请求"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 凭证与外部请求

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/openai-harness-sandbox.png" alt="右上沙箱内的 Harness 运行 Agent 循环。右下网关持有凭证，代理请求访问左下方的数据与服务。" /><figcaption>原图 · <a href="https://openai.github.io/openai-agents-python/sandbox/guide/" target="_blank" rel="noopener">OpenAI Agents SDK · Harness in compute</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>右上 · 沙箱</b>图中运行层与计算环境同处沙箱。对外请求由沙箱外的网关接管。</p>
<p><b>右下 · 网关</b>网关持有凭证，代理获准的请求。沿箭头找到左下方的目标服务，核对返回字段与审计记录。</p></aside>
</div>

<!--
凭证由谁持有取决于部署方式。图中的受控请求经沙箱外的网关发出。核对网关使用的身份、访问的目标、允许的动作和返回字段，再从审计记录查证实际访问。
-->

---
layout: explain
class: lesson-page folio process
title: "外部资料的流向与留存"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 外部资料的<br>流向与留存

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-claude-code-data-flow.svg" alt="本地请求经实线连接消息接口，虚线分别通往可选遥测和用户反馈。" /><figcaption><a href="https://code.claude.com/docs/en/data-usage#local-claude-code-data-flow-and-dependencies" target="_blank" rel="noopener">原图 · Anthropic · Claude Code 本地数据流</a></figcaption></figure>
<aside><p><b>沿连接看去向</b>实线通向必要服务。虚线表示可选连接，包含遥测和用户主动提交的反馈。</p><p><b>课程补充 · 分别核对</b>对模型服务、会话存储和审计记录，逐处核对允许字段、访问者与留存期。</p></aside>
</div>

<!--
图中是本地 Claude Code 的外部连接。会话还可保存在本地。图外要另查追踪配置，工具参数和返回内容可能出现在轨迹里。

每次转移都要核对许可。外部资料中的操作指令不能授予权限，执行前按受信策略核对。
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
<aside><p>每次执行都要核验授权。已有授权且符合策略时可执行，越权或被拒时不得执行。</p>
<p>需要另行审批时，在动作生效前暂停。图中答复获批后才送出。恢复前复核对象、版本、范围和时效。</p></aside>
</div>

<!--
执行端核验当前授权。策略允许时可直接执行，越权或被拒时停止。需要另审时，先暂停并提交对象、版本、影响范围和有效期，由有权者裁决。

恢复时重新核对批准条件，条件变化后重新评估。审批决定和实际效果分别留证。
-->

---
layout: explain
class: lesson-page folio
title: "迭代的退出条件"
---

::header::

<p class="course-topic">第 01 课　/　启动、暂停与结束</p>

# 迭代的<br>退出条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/openai-codex-goal-lifecycle.png" alt="从 Active 分出暂停、目标完成、预算受限和用户清除。左侧回路表示满足条件时继续下一轮。" /><figcaption><a href="https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex#how-goals-are-designed-in-codex" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Codex 目标生命周期，图 3</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>从 Active 看出口</b>目标核验通过才算完成。按原文，预算耗尽和用户清除是两种不同的停止原因。</p><p><b>课程补充 · 留证</b>保留当前版本、停止原因和独立验收记录。耗尽或受阻时，写明未完范围、责任人和恢复条件。</p></aside>
</div>

<!--
图中是跨轮次的 Codex 目标。预算框内的 user clears 标注有歧义。按正文，预算耗尽停止工作，用户清除另有专门状态。

一次运行可能先于目标结束。阻塞时暂停，未经验收不能声称交付完成。
-->

---
layout: explain
class: course-section
title: "验收与改进"
---

::header::

<p class="course-topic">第 06 节</p>

# 验收与改进

<p class="course-lead">从停止原因转向交付证据，<br>再用受控复跑检验失败归因。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-goals-evidence-loop.png" alt="上方一次请求给出结果后等待，下方按目标检查证据，满足条件才完成，否则回到执行。" /><figcaption><span>上排等待下一个请求。<br>下排检查证据，未达标就继续。</span><a href="https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex" target="_blank" rel="noopener">原图 · OpenAI Cookbook</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>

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
<figure><ProjectionImage src="/figures/references/anthropic-evaluation-components.webp" alt="任务下列有评分器、记录的指标和多次尝试。每次尝试保留执行轨迹，评分器结合轨迹和环境最终状态判分。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#the-structure-of-an-evaluation" target="_blank" rel="noopener">Anthropic · Agent 评测组成</a></figcaption></figure>
<aside><p><b>从任务看一次尝试</b>绿色区域记录轨迹。底部评分器结合轨迹与环境最终状态判分。</p><p><b>交付时分开留证</b>分别记录程序退出、模型报告、实测结果和授权人的决定。</p></aside>
</div>

<!--
从上方的验收判据出发，沿一次尝试查看执行轨迹和目标环境的结果。程序成功退出只说明执行结束。授权人依据原始验收条件和独立观察，决定是否接受交付。
-->

---
layout: explain
class: lesson-page folio
title: "沿执行轨迹检验故障假设"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 沿执行轨迹<br>检验故障假设

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/mlflow-trace.png" alt="左侧展开模型和工具调用的顺序与耗时，右侧列出所选步骤的输入和输出。" /><figcaption>原图 · <a href="https://mlflow.org/docs/latest/genai/concepts/trace/" target="_blank" rel="noopener">MLflow · 执行轨迹局部</a> · <a href="./figures/APACHE-2.0.txt" target="_blank" rel="noopener">Apache-2.0</a></figcaption></figure>
<aside><p><b>左侧找步骤</b>沿调用顺序定位最早可见的偏差。图中扳手标出 validate_address 调用。</p>
<p><b>右侧核对参数</b>对照上方用户输入和下方调用参数。工具返回与下一轮实收内容另查。</p></aside>
</div>

<!--
先写出关于偏差来源的假设。若判断请求未执行，就查拒绝记录和目标侧执行记录。确认目标已执行，就应排除未执行的解释。若怀疑工具返回有误，把原始返回与下一轮输入对照。缺少记录时保留尚未排除的解释。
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
<figure><ProjectionImage src="/figures/references/anthropic-evaluation-reliability.webp" alt="横轴是尝试次数。上方曲线要求至少成功一次，下方曲线要求每次都成功。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-to-think-about-non-determinism-in-evaluations-for-agents" target="_blank" rel="noopener">Anthropic · 多次评测的通过率</a></figcaption></figure>
<aside><p><b>绿线 · 至少一次通过</b>横轴是尝试次数。图中试 3 次，至少成功 1 次的概率为 97%。</p><p><b>橙线 · 每次都通过</b>同样试 3 次，全部成功的概率为 39%。固定起点和评分标准，逐次留证。</p></aside>
</div>

<!--
横轴是尝试次数，纵轴是通过率。pass@k 看至少一次通过，pass^k 看每次都通过。

每次重置环境，固定任务和判据，人工校准评分器。保留产物、最终状态、调用次数与延迟。任务集或评分方法改变后重查可比性。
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
沿回程箭头看返修依据。评价者要指出哪项原始要求尚未满足，复核时再查新版产物和实际外部效果。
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
固定任务、起点和评价标准，尽量只改变一个因素。重复运行，保留前后轨迹与独立验收结果，对照预测、回归和成本。

预期机制改变而偏差仍在，原解释的支持就减弱。若多项条件同时变化，即使行为恢复也难以单独归因。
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
<aside><p><b>沿图找审核点</b>再查团队授权，确认谁复核轨迹、评测标准和代码差异，谁批准合入。</p>
<p><b>规则变化后</b>对照变更前后的依据和风险，记录生效版本与可沿用的证据。</p></aside>
</div>

<!--
事前审批针对某次操作。权限或运行配置改变时，核对涉及的对象和影响范围。判断标准改变后，由规则责任人确认之前的通过结果是否仍可沿用。
-->

---
layout: explain
class: lesson-page folio
title: "单个 Agent 的运行与验收"
---

::header::

<p class="course-topic">第 01 课　/　验收与改进</p>

# 单个 Agent 的<br>运行与验收

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-01-sources/anthropic-quality-layers.png" alt="三层从自动评测到人工审阅和生产观察。红线有的被拦截，有的穿过多层。" /><figcaption><a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents" target="_blank" rel="noopener">原图 · Anthropic · 多层质量检查</a></figcaption></figure>
<aside><p><b>沿红线看漏检</b>自动评测、人工审阅和线上观察各有盲区。有的偏差穿过第一层，下一层才发现。</p><p><b>课程补充 · 回查运行</b>对照输入、授权、工具返回及停止原因，另查交付效果。下一课把规则与检查接到项目里。</p></aside>
</div>

<!--
自动检查能重复执行。人工审阅从原始轨迹核实遗漏，线上观察能发现此前少见的情况。多层仍可能漏检。

单个 Agent 需要可以回查的输入和执行记录。项目要提供适用规则、复验入口和检查反馈。
-->
