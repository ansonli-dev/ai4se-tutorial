---
theme: ./theme
routerMode: hash
presenter: true
wakeLock: false
remoteAssets: false
favicon: /favicon.png
duration: 50min
htmlAttrs:
  lang: zh-CN
layout: full-figure
class: course-cover
title: "Agent 编排与运行"
---

::header::

<p class="course-topic">第 04 课</p>

# Agent 编排与运行

::default::

<div class="cover-copy"><p>会话结束后，工作项仍可继续。</p><p>会话保存交互历史，运行记录一次有起止的执行，工作项跨尝试保存交付责任、候选版本与验收决定。</p></div>

<img class="chapter-sketch" src="/figures/chapters/4-1.svg" alt="两次运行之间有一段等待，工作项在整个区间内持续存在。">

<!--
第三课把规格与候选证据关联起来。会话结束后，推进者还要确定接下来由谁接手、满足什么条件才能继续。
-->

---
layout: full-figure
class: integrated-slide
title: "六组可以组合的职责"
---

::header::

<p class="course-topic">第 04 课</p>

# 六组可以组合的职责

::default::

<CourseContents :entries="[{ no: 4, title: '本地开发入口' }, { no: 8, title: '规格驱动与流程化' }, { no: 12, title: '跨会话编排' }, { no: 22, title: '运行环境线上化' }, { no: 29, title: '工单与交付验收' }, { no: 35, title: '跨团队平台' }]" />

<p class="nav-lead">一个产品可覆盖多组职责。各组按所维护的状态和可作出的决定划分。</p>

<!--
六组职责可分别组合。先讲单次运行和工作流，接着讲委派、持久运行与组合验收，最后扩大到跨团队共享。
-->

---
layout: full-figure
class: integrated-slide folio
title: "执行、分工、记忆与验证"
---

::header::

<p class="course-topic">第 04 课　/　课程概览</p>

# 执行、分工、<br>记忆与验证

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/gdymind-harness-stack.png" alt="由内向外依次是模型与工具循环、多执行者分工、不同跨度的记忆、外层验证与调整。" /><figcaption><a href="https://gdymind.com/2026/12/09/swarm-agent/" target="_blank" rel="noopener">原图 · gdymind · Swarm Agent</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>从中心读起</b>模型调用工具，结果写回下一轮输入。分工层把部分工作交给其他执行者。</p><p><b>向外看依据</b>记忆层保留可复用的记录。外层按独立标准评价结果，再决定下一轮从哪里开始。</p></aside>
</div>

<!--
先认清四种职责的连接。接下来从单次运行产生的记录开始，再逐步引入工作流和委派。
-->

---
layout: full-figure
class: integrated-slide
title: "从工具结果定位执行尝试"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 从工具结果定位执行尝试

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/claude-code-agentic-loop.svg" alt="收集上下文、行动和核验形成循环，人可以干预或结束" /><figcaption><a href="https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop" target="_blank" rel="noopener">原图来源 · Anthropic，Claude Code 的运行循环</a></figcaption></figure>
<aside><p><b>读取判断依据</b>Gather context 对应本轮可用的信息。</p><p><b>定位真实结果</b>从 Take action 和 Verify results 回查授权、执行与实测记录。</p></aside>
</div>

<!--
图中人的输入可以在循环中间进入，核验也可能要求继续执行。编排者读取这次尝试留下的工具证据，才能判断从哪里接手。

模型提出请求，执行层核对授权并运行工具，把真实返回关联到请求与运行记录。后续步骤从记录取得执行状态、产物版本与待查事项。

编排使用的是可关联的结果。只存最终消息，会丢失实际执行了什么以及能否继续的依据。

将获准请求、工具返回和产物版本关联到同一次执行尝试，后续工作流才有可读取的结果。
-->

---
layout: full-figure
class: integrated-slide
title: "开发者逐轮确认产物"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 开发者逐轮确认产物

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/conversation-loop.svg" alt="开发者检查 Agent 执行结果，需要调整时更新目标再进入下一轮。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>开发者查看实际差异、检查结果及未决问题，据此确认下一步或暂停。</p><p>将影响后续工作项的范围变化、确认决定与暂停原因写回记录。</p></aside>
</div>

<!--
工具反馈提供观察，人的决定改变推进条件。交接时必须能找到决定所依据的产物版本。
-->

---
layout: full-figure
class: integrated-slide
title: "单次运行留下的状态"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 单次运行留下的状态

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/trace-span-window.svg" alt="同一轨迹中的根操作和嵌套工具操作" /><figcaption><a href="https://opentelemetry.io/docs/concepts/observability-primer/" target="_blank" rel="noopener">AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>起止位置</b>横条两端是各项操作的开始与结束。</p><p><b>记录的边界</b>耗时和执行顺序之外，还需保留请求、返回与退出状态。</p></aside>
</div>

<!--
运行层的实现可以变化。编排接手时依赖能查明当前状态的记录，而非要求某种内部实现。

把实收输入、当时授权、请求和原始返回关联到同一运行标识。退出时另记产物版本与未确认的外部效果。
-->

---
layout: full-figure
class: integrated-slide
title: "集成范围与自动推进范围"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 集成范围与自动推进范围

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/integration-scope.svg" alt="自动化系统记录检查结果并申请审批，审批人登记决定，系统读取并复核当前版本与批准记录。" /><figcaption>AI4SE 教案图 · <a href="https://github.com/fabro-sh/fabro" target="_blank" rel="noopener">Fabro 工作流</a></figcaption></figure>
<aside><p>自动化系统写入检查结果，审批人登记决定。后继步骤核对对象、版本和批准范围后再推进。</p></aside>
</div>

<!--
共享记录可以连接人工与自动步骤。每一步读取同一工作项的版本、条件与上次决定。人工审批将批准范围和结论写回，后继步骤核对后继续。

将步骤集成到共同记录，并不要求它全部自动执行。决定权和推进机制可以分别设计。
-->

---
layout: full-figure
class: integrated-slide
title: "工作流读取有效规格"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 工作流读取有效规格

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec-workflow.svg" alt="规格驱动计划和实现，未通过验收回到返工，规格变化另行更新依据。" /><figcaption><a href="https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md" target="_blank" rel="noopener">AI4SE 教案图</a> · 延伸阅读　<a href="https://github.com/fabro-sh/fabro" target="_blank" rel="noopener">Fabro · 工作流</a></figcaption></figure>
<aside><p>规格定义预期行为与验收条件，工作流规定步骤、进入条件和退出分支。</p><p>步骤引用已确认规格版本。规格改变后定位受影响的证据，必要时退回重验。</p></aside>
</div>

<!--
先明确工作流在读取哪份约定，再决定当前记录是否足以推进。旧版证据仍保留历史关系。
-->

---
layout: full-figure
class: integrated-slide
title: "可复查的验收约定"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 可复查的验收约定

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/acceptance-observation-boundary.svg" alt="运行固定候选，在外部边界取得原始输出，与既定准则比较。" /><figcaption><a href="https://sre.google/sre-book/monitoring-distributed-systems/" target="_blank" rel="noopener">AI4SE 教案图 · 黑盒观测依据 Google SRE</a></figcaption></figure>
<aside><p>验收前写明入口、起始条件、允许误差及未覆盖范围，让审查者能从同一候选独立复验。</p></aside>
</div>

<!--
输入约定确定受检版本和环境，观察约定确定从何处读出结果。证据约定保存原始输出、判定准则与允许误差，使不同审查者能够复验。

没有固定观察位置时，同一行为可能被不同层次的信号描述。事前约定能减少交付时的歧义。
-->

---
layout: full-figure
class: integrated-slide
title: "检查结果与推进分支"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 检查结果与推进分支

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/workflow-decisions.svg" alt="根据本步检查结果选择推进、等待、返工或升级。" /><figcaption>AI4SE 教案图 · 工作流分支与持久状态</figcaption></figure>
<aside><p>等待时登记唤醒条件，返工时保留失败候选与证据。推进器将本次选择及其依据写回工作项。</p></aside>
</div>

<!--
满足条件时推进，外部依赖未就绪时等待，行为有偏差时返工。标准冲突或权限不足时交给有权裁决者。执行推进规则的组件保存分支与依据。

等待应登记唤醒条件，返工应保留待修版本与失败证据，这样恢复时才能找到正确起点。
-->

---
layout: full-figure
class: integrated-slide
title: "外循环选择下一次尝试的起点"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 外循环选择下一次尝试的起点

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-evaluator-loop.webp" alt="生成器返回候选，评价器反馈偏差，满足条件后输出" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#workflow-evaluator-optimizer" target="_blank" rel="noopener">原图 · Anthropic，Evaluator–optimizer</a></figcaption></figure>
<aside><p><b>候选与反馈</b>沿生成器到评价器的路径读候选，沿回程读反馈。</p><p><b>可比性</b>课程要求另行固定评价协议和权限，变更后复核旧结论。</p></aside>
</div>

<!--
内循环围绕当前目标执行工具。外循环按独立评价协议比较候选，选择下一轮基线。在统一预算和停止条件下保留每次尝试及结果，无法区分优劣时保留不确定性。

独立评测为是否值得再次尝试提供依据。评价协议本身变化会改变可比性。

一次执行交出候选。外循环按同一评价协议选择基线、开启下一次尝试或停止；预算与停止条件须提前约定。
-->

---
layout: full-figure
class: integrated-slide
title: "何时需要跨会话编排与协作"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 何时需要跨会话编排与协作

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/orchestration-modes.svg" alt="工作台、会话控制和持久编排分别由人、程序或协调者决定后续工作。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>一次调用可完成就直接取结果，需要依据反馈多步决策时使用单 Agent。</p><p>部分工作需要不同资料、能力或权限，且产物可独立核验时，比较协作收益与协调开销。</p></aside>
</div>

<!--
工作台供人查看会话，会话控制管理启动和恢复，持久编排按工作项条件推进。会话数、执行者数和跨中断恢复需求分别判断。
-->

---
layout: full-figure
class: integrated-slide
title: "一次委派的输入、权限与回传"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 一次委派的输入、权限与回传

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/delegation-handoff.svg" alt="主会话向子 Agent 派发任务，子 Agent 向主会话回传产物、证据和未决事项。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>主会话交代目标、资料版本、授权范围与暂停条件。子 Agent 在独立上下文中执行。</p><p>子 Agent 返回产物、证据与未决事项。主会话复核结果，继续承担验收责任。</p></aside>
</div>

<!--
这是一组双向关系。返回结果后主方仍负责继续推进，推进权的转交需要另一项明确决定。
-->

---
layout: full-figure
class: integrated-slide
title: "按依赖选择协作方式"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 按依赖选择协作方式

::default::

<div class="delivery-page">
<div class="delivery-patterns"><figure><ProjectionImage src="/figures/google-sequential.svg" alt="顺序执行时，下游使用上游输出" /><figcaption><b>顺序接力</b>后一步使用前一步的产物。</figcaption></figure><figure><ProjectionImage src="/figures/google-parallel.svg" alt="两个独立执行者向协调方返回输出" /><figcaption><b>并行汇总</b>独立分支各自执行，结果回到协调方汇总。</figcaption></figure></div>
<div class="delivery-credit">Google Cloud 原图 · <a href="https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#sequential-pattern" target="_blank" rel="noopener">顺序模式</a> · <a href="https://docs.cloud.google.com/architecture/choose-design-pattern-agentic-ai-system#parallel-pattern" target="_blank" rel="noopener">并行模式</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></div>

</div>

<!--
上图读上一步到下一步的依赖，下图读同时执行的分支和汇总点。两个图分别支持接力和分支汇总。同题择优还需要共同标准和完整候选，由文字补充。

先确认能拆开的范围，再判断产物是彼此依赖、需要组合还是互为候选。三者的终点检查不同。

同题择优另需多个完整候选和同一评价标准。选择协作方式时，把交接、汇总和评审开销一并计入。
-->

---
layout: full-figure
class: integrated-slide
title: "派工、归属与汇总责任"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 派工、归属与汇总责任

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-orchestrator-workers.webp" alt="编排者分派工作并汇总返回" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#workflow-orchestrator-workers" target="_blank" rel="noopener">原图 · Anthropic</a> · 延伸阅读　<a href="https://www.anthropic.com/research/building-effective-agents" target="_blank" rel="noopener">Anthropic · Building effective agents</a>　·　<a href="https://etcd.io/docs/v3.6/learning/api/#transaction" target="_blank" rel="noopener">etcd.io</a></figcaption></figure>
<aside><p>按能力、权限和可用资料选人，无人合适时暂停。限定再委托范围，单方能完成并核验时停止拆分。</p><p>本层负责人汇总产物、查遗漏与冲突。并行候选分别登记，互斥认领须原子核验条件并更新归属。</p></aside>
</div>

<!--
图解释拆分、分派与汇总。任务板记录归属，能否避免相互覆盖还取决于认领与写入控制。
-->

---
layout: full-figure
class: integrated-slide
title: "任务认领与租约"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 任务认领与租约

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/kleppmann-fencing-tokens.png" alt="客户端一暂停期间租约到期。存储端先接受序号 34 的写入，再拒绝携带旧序号 33 的迟到写入。" /><figcaption><a href="https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html" target="_blank" rel="noopener">原图 · Martin Kleppmann · Fencing tokens</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a></figcaption></figure>
<aside><p><b>从左向右读时间</b>同一互斥范围要原子认领。客户端一暂停时租约到期，客户端二获发更大的授权序号。</p><p><b>看底部存储端</b>存储端接受 34 后，拒绝迟到的 33。旧执行者此前已经产生的效果仍须单独查证。</p></aside>
</div>

<!--
租约到期后旧执行者仍可能在运行。按尝试号拒绝迟到回执只保护记录，保护目标状态还须在实际写入边界核验。
-->

---
layout: full-figure
class: integrated-slide
title: "恢复会话与重新派工"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 恢复会话与重新派工

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/attempt-continuity.svg" alt="会话恢复延续原尝试，重新派工另记尝试和归属。" /><figcaption><a href="https://docs.temporal.io/workflow-execution/workflowid-runid" target="_blank" rel="noopener">AI4SE 教案图 · 标识区分参照 Temporal</a></figcaption></figure>
<aside><p>接手前核对外部实际状态。旧回执归到原尝试，当前推进决定绑定有效尝试和产物。</p></aside>
</div>

<!--
同一工作项可以恢复原会话，也可以建立新尝试重新派工。接续前核对原目标、当前有效尝试和仍可使用的产物版本，保留旧尝试的历史。

选择会话是执行方式，选择可沿用的产物需要独立取证。不要让旧会话的进度覆盖最新状态。
-->

---
layout: full-figure
class: integrated-slide
title: "跨会话接手需要保留的记录"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 跨会话接手需要保留的记录

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/gdymind-memory-layers.png" alt="会话内保留近期内容，跨会话整理可检索的事实，跨运行保留经过检验的工具。" /><figcaption><a href="https://gdymind.com/2026/12/09/swarm-agent/" target="_blank" rel="noopener">原图 · gdymind · Swarm Agent</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>接手时先看进度</b>交接已完成步骤、等待条件及证据位置。恢复前重新核对容易变化的状态。</p><p><b>复用前再看依据</b>长期事实标明维护人和适用版本，工具需要重新验证。图中时长取决于实现。</p></aside>
</div>

<!--
信息的寿命决定更新责任。恢复时重新核对易变状态，避免把过时进度当作当前事实。

使用跨度决定更新责任。读取旧记忆后，先核对易变状态，再选择接续起点。
-->

---
layout: full-figure
class: integrated-slide
title: "共享索引连接权威事实"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 共享索引连接权威事实

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/authority-reference-index.svg" alt="共享索引定位权威记录，按版本回查原始输出与决定。" /><figcaption><a href="https://www.anthropic.com/research/effective-harnesses-for-long-running-agents" target="_blank" rel="noopener">AI4SE 教案图 · 交接资料参照 Anthropic</a></figcaption></figure>
<aside><p>记录来源、有效版本和维护者。能访问材料仍须核对其有效性及写回决定的人。</p></aside>
</div>

<!--
索引保存产物位置、来源、有效版本、维护人和更新时间，帮助获准接手者定位材料。事实由权威记录维护，索引回指原始证据。访问可达性和内容有效性分别核对。

共享位置便于发现，不能自动解决版本冲突。交接还要约定谁写回新的决定。
-->

---
layout: full-figure
class: integrated-slide
title: "队友交接与推进权"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 队友交接与推进权

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/claude-code-subagents-vs-agent-teams.png" alt="子执行者向主方回报，团队成员另可直接通信并共享任务列表" /><figcaption><a href="https://code.claude.com/docs/en/agent-teams#compare-with-subagents" target="_blank" rel="noopener">原图来源 · Anthropic，Subagents 与 Agent Teams</a></figcaption></figure>
<aside><p><b>左侧 · 返回</b>子执行者交回局部结果，主方继续推进。</p><p><b>右侧 · 交接</b>队友可直接通信。需要另行登记接手人、最新版本和未决事项。</p></aside>
</div>

<!--
右半图展示 Claude Code 支持队友直接通信及共享任务，推进权移交、整体验收责任与写回要求是本课的交付约定。

向主方返回局部结果，和把下一步交给队友，是两种不同关系。共享记录需要明确当前推进人和最近决定。

交接前核对接手者的权限和资料可达性。工作项责任人保留整体验收决定。
-->

---
layout: full-figure
class: integrated-slide
title: "局部通过后的集成验收"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 局部通过后的集成验收

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/team-acceptance.svg" alt="依赖变化后重新协商接口、更新任务，分别验收局部与组合结果。" /><figcaption><a href="https://docs.openclaw.ai/concepts/multi-agent#team-preset" target="_blank" rel="noopener">AI4SE 教案图</a></figcaption></figure>
<aside><p>核对每份产物的有效版本、完整性、冲突与接口依赖，形成明确的组合候选。</p><p>按共同目标复验组合行为。将通过条件、剩余缺口、决定与责任人写回工作项。</p></aside>
</div>

<!--
即使所有局部检查通过，组合时仍可能出现依赖错配。整体接受需要对应组合版本的证据。
-->

---
layout: full-figure
class: integrated-slide
title: "发起方式与执行位置"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 发起方式与执行位置

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/execution-coordinates.svg" alt="发起方式与实际执行位置是两个可独立选择的维度。" /><figcaption>AI4SE 教案图 · 发起和运行分别选择</figcaption></figure>
<aside><p>按实际执行环境核对身份、可读写对象与恢复能力。远端执行也可以由交互入口发起。</p></aside>
</div>

<!--
交互或事件决定谁发起运行，本地或远端环境决定工具在哪里执行。为执行位置核对身份、工作区、数据访问、权限与恢复入口。

远端执行可以由交互触发，本地入口也可触发后台运行。先定位真实执行边界，再设计协调服务。
-->

---
layout: full-figure
class: integrated-slide folio
title: "常驻协调者与临时会话"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 常驻协调者与临时会话

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-always-on-agent-cycle.gif" alt="持久收件箱和定时器唤醒运行，单次运行读取记忆和权限并产生出站消息" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together" target="_blank" rel="noopener">原图来源 · William Hu / Anthropic，Building always-on agents</a></figcaption></figure>
<aside><p><b>触发</b>定时器和收件箱可唤醒一次运行。</p><p><b>执行</b>当次会话读取记忆、核对权限，按需发出消息。</p><p><b>交接</b>协调者持续保存角色授权、工作项和产物版本。</p></aside>
</div>

<!--
图说明跨运行持续存在的组件和一次运行的边界。长期角色的职责、委派和产物归属需由协调者另行保存。

长期角色保存职责和授权边界，当次会话承载具体委派，返回产物随版本记录。协调者按需启动会话、接收产物并更新工作项，让角色可以跨尝试复用。

长寿命角色与短寿命会话不必共用存储期限。后续能否继续，取决于任务状态和产物是否可查。

委派时，协调者保存长期角色的职责与授权，按需启动临时会话。会话结束后，凭工作项与产物版本交接。
-->

---
layout: full-figure
class: integrated-slide folio vertical
title: "事件新建或唤醒工作项"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 事件新建或唤醒工作项

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-event-inbox.png" alt="处理器把事件写入收件箱并唤醒工作进程。会话标识关联已有工作，重复投递被丢弃。工作进程读取待处理事件，启动运行，等待结束后登记完成。" annotation="inbox" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Event inbox</a> · 事件栏中文概括</figcaption></figure>
<aside><p><b>先按事件标识去重</b>处理器先写入收件箱，再唤醒工作进程。同一事件重复送达时，沿用原有记录。</p><p><b>按会话标识查找工作项</b>没有对应工作项时，按订阅决定是否新建。已有会话时，还要核对对象、版本和等待条件。</p><p><b>沿底部箭头看执行</b>工作进程读取待处理事件，启动或恢复运行，等运行结束后登记完成。</p></aside>
</div>

<!--
事件到达并不自动表示条件成立。系统需保存匹配结果和原工作项的关联。
-->

---
layout: full-figure
class: integrated-slide
title: "收件箱的领取与处理状态"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 收件箱的领取与处理状态

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/external-effect-window.svg" alt="外部操作可能先于本地完成登记，二者之间存在中断窗口" /><figcaption>AI4SE 教案图 · <a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">Anthropic，Event inbox</a></figcaption></figure>
<aside><p>收件箱保留来源、事件标识和领取状态。恢复时先查目标侧效果，已生效就补记，无法安全重试就交授权人。</p></aside>
</div>

<!--
记录事件来源、稳定标识、领取状态及重投关系。区分已领取、已产生外部效果和已登记完成。重复投递时先查询已有结果。

执行者可能在产生效果后中断。只有领取记录时，不能直接断定外部操作尚未发生。

恢复先核验目标状态。已经生效就沿用结果并补记。确认未生效，或状态不明但契约能防止重复生效时，才可在当前授权和次数上限内重试。仍无法判断且没有防重复保障时，交有权者处理。
-->

---
layout: full-figure
class: integrated-slide
title: "发件箱与可靠投递"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 发件箱与可靠投递

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/outbox-commit-boundary.svg" alt="业务状态与待发意图共同提交。投递者读取已提交记录，向接收方异步发送或重投。" /><figcaption>AI4SE 教案图 · 依据 <a href="https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" target="_blank" rel="noopener">AWS，Transactional outbox</a></figcaption></figure>
<aside><p>接收方需识别重复投递。消息送达、对方批准与任务完成由各自的证据分别确认。</p></aside>
</div>

<!--
如果先更新状态后丢失待发意图，下游无法得知变化。发件箱解决这处一致性问题，接收端仍须控制重复效果。
-->

---
layout: full-figure
class: integrated-slide
title: "审批答复与挂起动作"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 审批答复与挂起动作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/approval-binding.svg" alt="请求与答复的对象、版本、身份和期限匹配才可恢复。" /><figcaption><a href="https://openai.github.io/openai-agents-python/human_in_the_loop/" target="_blank" rel="noopener">AI4SE 教案图 · 暂停与批准状态参照 OpenAI Agents SDK</a></figcaption></figure>
<aside><p>恢复前再读目标侧状态。审批只对相应动作生效，重复答复不应触发重复执行。</p></aside>
</div>

<!--
审批请求保存编号、动作范围、目标版本与有权批准者，运行停在对应动作之前。答复只解除匹配的挂起条件。重复答复沿用已登记决定，过期答复保留记录并重新核验。

继续执行前应再次核对外部状态。审批有效性和动作能否安全恢复是相邻的两项判断。
-->

---
layout: full-figure
class: integrated-slide
title: "根据检查点恢复工作"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 根据检查点恢复工作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/recovery-evidence-fork.svg" alt="先核验目标侧，再按已生效、可安全重试或待裁定选择恢复方式。" /><figcaption><a href="https://docs.temporal.io/activity-definition#idempotency" target="_blank" rel="noopener">AI4SE 教案图 · 幂等契约参照 Temporal</a></figcaption></figure>
<aside><p>本地检查点只能说明登记进度。先查目标记录，再核对重试标识、次数上限和现行授权。</p></aside>
</div>

<!--
中断可能发生在目标状态改变与检查点写回之间。单凭本地记录无法判断这一步是否可以重试。

恢复先核验目标状态。已经生效就沿用结果并补记。确认未生效，或状态不明但契约能防止重复生效时，才可在当前授权和次数上限内重试。仍无法判断且没有防重复保障时，交有权者处理。
-->

---
layout: full-figure
class: integrated-slide
title: "一个工作项的多次执行尝试"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 一个工作项的多次执行尝试

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/work-item-lifecycle.svg" alt="旧回执归档至原尝试，当前交付按实际候选版本验收。" /><figcaption><a href="https://multica.ai/docs/developers/architecture" target="_blank" rel="noopener">AI4SE 教案图</a> · 延伸阅读　<a href="https://github.com/OpenHands/extensions/blob/main/skills/software-factory/SKILL.md" target="_blank" rel="noopener">OpenHands · 交付工作流</a></figcaption></figure>
<aside><p>工作项保持目标和责任，多次尝试各自记录会话、产物、版本与检查。</p><p>验收只引用对当前候选有效的证据。迟到的旧回执归档到原尝试。</p></aside>
</div>

<!--
工作项保留当前有效尝试的引用，历史尝试保留当时的产物。迟到回执进入原尝试的历史记录。处理当前交付时仍要回到待验候选，确认版本与规格是否匹配。
-->

---
layout: full-figure
class: integrated-slide
title: "从工作项定位可审查变更"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 从工作项定位可审查变更

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/review-ready.svg" alt="工单进入隔离执行，差异和检查记录回到原工单供审查。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>从工作项进入有效尝试，找到实际候选提交、差异、检查及未决事项。</p><p>接手者从复跑入口独立读取原始结果，明确送审版本和当前等待的决定。</p></aside>
</div>

<!--
送审材料建立从目标到候选的路径。审查者仍要核对本次变更是否满足授权范围。
-->

---
layout: full-figure
class: integrated-slide
title: "独立行为检查与批准权"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 独立行为检查与批准权

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/independent-behavior.svg" alt="复核者依据独立标准，在受控环境执行受检候选并观察结果。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>独立维护预期、评价协议、允许误差与未覆盖条件。在受控依赖下运行实际候选。</p><p>从观察位置独立取回原始结果并登记偏差。获授权者依据对应版本的证据接受或退回。</p></aside>
</div>

<!--
预期由独立于生成结果的依据确定。检查产生事实和判断材料，交付批准由授权关系决定。
-->

---
layout: full-figure
class: integrated-slide
title: "返工后重新核对合并条件"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 返工后重新核对合并条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/candidate-evidence-binding.svg" alt="返工前后两个候选的提交、依赖和检查结论分别绑定" /><figcaption><a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue" target="_blank" rel="noopener">AI4SE 教案图 · 组合候选复验参照 GitHub 合并队列</a></figcaption></figure>
<aside><p>历史检查解释为何返工。新候选须复跑必需检查，由有权者核对当前批准，再决定合入。</p></aside>
</div>

<!--
返工产生新提交。旧反馈保留为历史，受影响的检查与审查需指向当前组合候选。必需检查齐备、当前决定有效后，由有权限者推进合并并更新工作项。

核对的是现在要合入的版本。历史通过记录有助于比较，不能自动替代新版本的必需证据。
-->

---
layout: full-figure
class: integrated-slide
title: "从执行完成到效果验收"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 从执行完成到效果验收

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/delivery-evidence-milestones.svg" alt="执行、合入、部署与效果验收四类记录各自绑定责任人和版本。" /><figcaption><a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">AI4SE 教案图 · 部署与效果的测量边界参照 Google SRE</a></figcaption></figure>
<aside><p>登记时关联实际版本。完成部署只确定制品已到目标环境，效果仍由观察证据与授权决定。</p></aside>
</div>

<!--
执行者登记产物，合并授权者登记获准提交，部署方登记制品摘要与环境。效果验收者依据观察窗口与基线判断目标达成情况，登记决定及未决影响。

每个状态由不同事实支撑。进程结束、提交合并、制品上线和目标达成分别需要证据。
-->

---
layout: full-figure
class: integrated-slide
title: "部署后的观察与结案"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 部署后的观察与结案

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/closure-observation-window.svg" alt="状态改变后观察到约定复查点，信息不足时延长窗口。" /><figcaption><a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">AI4SE 教案图 · 观察窗口参照 Google SRE</a></figcaption></figure>
<aside><p>部分恢复应登记剩余影响与接手人。达到既定条件时，保留版本、基线和实测，由结案授权者决定关闭。</p></aside>
</div>

<!--
停止暴露并不等于影响已消除。交接时同时保留处置记录、恢复证据和仍需观察的部分。
-->

---
layout: full-figure
class: integrated-slide folio
title: "跨团队平台共享哪些能力"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 跨团队平台<br>共享哪些能力

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/doordash-flux-architecture.webp" alt="Flux 从事件进入工作流，连接隔离沙箱，经 Agent Gateway 访问资料、系统、部署和更新能力。" /><figcaption><a href="https://careersatdoordash.com/blog/delegating-engineering-work-to-cloud-based-agents/" target="_blank" rel="noopener">原图 · DoorDash Engineering · How the Flux Ecosystem Works Together</a></figcaption></figure>
<aside><p><b>从事件到执行</b>事件触发 Playbooks，工作流与隔离沙箱交互。</p><p><b>从网关到外部能力</b>沿 Agent Gateway 下方的分支，核对可用资料、系统与发布权限。</p></aside>
</div>

<!--
从上至下读取事件、工作流与沙箱、网关和外部能力。该设计及其使用规模不能单独证明团队效率提升。

项目原本分别维护入口、环境与权限。DoorDash Flux 的设计用共享工作流、沙箱和工具授权接手其中部分职责。设计说明支持组件关系，采用量反映使用规模。迁移前核对环境、身份、权限和维护责任，再用同类任务比较质量与成本。

Flux 的文章用于辨认共享执行路径上的组件和责任。采用次数说明负载规模，运行记录可揭示排队和失败位置，只有控制任务构成、权限和评价标准的比较才适合估计效果。迁移判断需纳入本地维护与异常接手成本。

迁移前需另行确认环境、身份、授权和维护责任，再按同类任务比较质量与成本。
-->

---
layout: full-figure
class: integrated-slide
title: "在干净工作区验证复用资格"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 在干净工作区验证复用资格

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/clean-workspace-comparison.svg" alt="在原工作区和干净工作区按同一输入执行，再比较结果。" /><figcaption><a href="https://reproducible-builds.org/docs/definition/" target="_blank" rel="noopener">AI4SE 教案图 · 固定构建输入参照 Reproducible Builds</a></figcaption></figure>
<aside><p>采用前确认实际授权与运行结果，指定长期维护者、变更通知范围及重新验证的责任人。</p></aside>
</div>

<!--
本项目可运行是起点。目标团队的身份、数据边界和依赖版本仍须单独验证。
-->

---
layout: full-figure
class: integrated-slide
title: "开工治理与交付治理"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 开工治理与交付治理

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/org-governance.svg" alt="授权后隔离执行，提交交付评审，需修改时退回受控执行。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><p>开工前核对预算、权限和资源范围，记录放行依据及负责人。</p><p>交付时核验候选、检查与批准条件，由平台在相应关口执行并保存决定。</p></aside>
</div>

<!--
平台可以强制实施已约定的规则。制定标准、批准例外与实际执行的权限要能分别追查。
-->

---
layout: full-figure
class: integrated-slide
title: "按验收吞吐与等待调整并行度"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 按验收吞吐与等待调整并行度

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/acceptance-capacity-feedback.svg" alt="在同一时点读取累计进入量与累计验收量的垂直差。" /><figcaption><a href="https://dora.dev/capabilities/wip-limits/" target="_blank" rel="noopener">AI4SE 教案图 · 在制与下游容量参照 DORA</a></figcaption></figure>
<aside><p>在任务构成和负载可比时调整并行度。若执行提速而验收端积压，先核对评审容量及交接条件。</p></aside>
</div>

<!--
执行时长下降、等待上升提示瓶颈可能转移。核对到达量、任务构成、各环节队列和服务能力。以已验收吞吐、质量与积压为反馈，受控调整并发，再比较相同范围的工作。

更多执行者可能增加评审负荷。只有在负载和工作构成可比时，才适合解释并发调整后的变化。
-->

---
layout: full-figure
class: integrated-slide folio
title: "跨系统委派与本地验收"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 跨系统委派与本地验收

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/a2a-mcp.png" alt="A2A 与 MCP 连接的不同对象" /><figcaption><a href="https://a2a-protocol.org/latest/topics/a2a-and-mcp/" target="_blank" rel="noopener">原图 · A2A 项目 · Apache-2.0</a> · 延伸阅读　<a href="https://a2a-protocol.org/latest/specification/" target="_blank" rel="noopener">A2A · 协议规范</a>　·　<a href="https://modelcontextprotocol.io/docs/learn/architecture" target="_blank" rel="noopener">MCP · 协议架构</a></figcaption></figure>
<aside><p><b>蓝色虚线 · A2A</b>本地 Agent 与远端 Agent 协作，先核对身份和共享范围。</p><p><b>下方实线 · MCP</b>框架通过服务器接入工具和资源。</p><p><b>验收责任</b>远端回传后，本地按原条件验收。</p></aside>
</div>

<!--
协议返回说明远端如何响应，工作项是否接受仍取决于本地证据。把产物版本、核验结果与决定写回原任务。

远端可直接返回消息。创建任务时才按任务编号跟踪状态和产物。
-->

---
layout: full-figure
class: integrated-slide
title: "用状态、推进条件与决定权连接六组职责"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 用状态、推进条件与决定权连接六组职责

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/composition-shared-record.svg" alt="六组职责按需读取或更新同一工作项的当前尝试、产物版本和决定。" /><figcaption>AI4SE 教案图 · 本课六组职责汇总</figcaption></figure>
<aside><p>条件和决定权随职责而变。用同一工作项关联尝试、版本与证据，核对当前谁能推动下一步。</p></aside>
</div>

<!--
下一课把这些职责放回实际产品，分开看人从哪里接入、代码在哪里执行、任务由谁推进，再沿着逐轮协作、单项委托和持续委托，说明工作流如何演进、团队该怎样选型和建设。
-->

