---
theme: ./theme
routerMode: hash
presenter: true
wakeLock: false
remoteAssets: false
favicon: /favicon.png
duration: 55min
htmlAttrs:
  lang: zh-CN
layout: full-figure
class: course-cover continuous-work
title: "Agent 编排与运行"
---

::header::

<p class="course-topic">第 04 课</p>

# Agent 编排与运行

::default::

<div class="cover-copy"><p>会话结束后，工作项仍可继续。</p><p>会话保存交互历史，运行记录一次有起止的执行，工作项跨尝试保存交付责任、候选版本与验收决定。</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/temporal-processes.png" alt="同一工作流程跨三个进程执行。第一次在 C 中断，第二次在 D 中断，第三次完成 D 和 E。" /><figcaption><span>进程一在 C 中断。进程二从 C 继续，在 D 中断。进程三从 D 继续，完成 E。</span><a href="https://temporal.io/blog/what-is-durable-execution" target="_blank" rel="noopener">原图 · Tom Wheeler / Temporal</a></figcaption></figure>

<!--
第三课用工单关联规格、候选和检查结果。工单是跟踪工作项的一种方式。同一工作项可以多次派工，每次尝试都要登记执行者、版本和结果，接手时先核对哪次仍然有效。原图展示的是同一工作流在不同进程中的接续。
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

<CourseContents :entries="[{ no: 4, title: '本地开发入口' }, { no: 8, title: '规格驱动与流程化' }, { no: 12, title: '跨会话编排' }, { no: 22, title: '运行环境线上化' }, { no: 29, title: '工单验收与 BMad Loop' }, { no: 38, title: '跨团队平台' }]" />

<p class="nav-lead">一个产品可覆盖多组职责。各组按所维护的状态和可作出的决定划分。</p>

<!--
六组职责可分别组合。先讲单次运行和工作流，接着讲委派、持久运行和 BMad Loop 如何接续工单，最后扩大到跨团队共享。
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
<aside><p><b>从中心读起</b>模型提出请求，执行层核验授权后调度工具。宿主按需将返回内容选入后续输入。</p><p><b>再向外看</b>分工层委派工作，记忆层保留可复用的记录。外层按独立标准评价结果，决定下一轮的起点。</p></aside>
</div>

<!--
从内层向外，每一层要回答不同的问题。工具的返回能支持下一次判断，分工还要确认产物归谁，记忆要保留可复用的依据，外层评价决定哪些结果能进入下一次尝试。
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
<figure><ProjectionImage src="/figures/claude-code-agentic-loop.svg" alt="核验后可结束或回到收集上下文的步骤。人可中途打断、纠正方向或补充信息。" /><figcaption><a href="https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop" target="_blank" rel="noopener">原图来源 · Anthropic，Claude Code 的运行循环</a></figcaption></figure>
<aside><p><b>读取判断依据</b>Gather context 对应本轮可用的信息。</p><p><b>定位真实结果</b>从 Take action 和 Verify results 回查授权、执行与实测记录。</p></aside>
</div>

<!--
把请求、授权、工具返回和产物版本关联到同一次执行尝试。编排者沿这些记录查明执行状态，再到目标侧核对实际效果。交接时一并保留人在循环中补充的要求和核验发现的未决事项。
-->

---
layout: full-figure
class: integrated-slide folio vertical
title: "开发者逐轮确认产物"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 开发者逐轮确认产物

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/openai-codex-inline-review.jpg" alt="上方是文件路径和变更行数，绿色行表示新增代码。第 29 行下方的本地评论指向具体改动。" /><figcaption><a href="https://developers.openai.com/blog/mastering-codex-remote-for-engineering" target="_blank" rel="noopener">原图 · OpenAI · Codex 行内审查</a></figcaption></figure>
<aside><p><b>先定位变更</b>从文件路径找到绿色新增行。第 29 行下方的评论把疑问留在对应代码旁。</p><p><b>再决定下一轮</b>结合实际差异、检查结果与未决问题，确定要继续、调整范围还是暂停。</p></aside>
</div>

<!--
图中是 Codex 的远程审查界面。无论入口在哪里，交接时都要能找到决定所依据的产物版本。评论本身只表示反馈，后续还需核对修改是否发生、检查是否通过，并记录范围变化和暂停原因。
-->

---
layout: full-figure
class: integrated-slide folio vertical portrait
title: "单次运行留下的状态"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 单次运行留下的状态

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/openai-codex-trace.png" alt="同一次工作流追踪中，左列展开不同角色下的模型请求、工具调用与交接，右侧横条显示时间分布。" /><figcaption><a href="https://developers.openai.com/cookbook/examples/codex/codex_mcp_agents_sdk/building_consistent_workflows_codex_cli_agents_sdk" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Multi-Agent Trace</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>左侧 · 调用层级</b>Project Manager 调用模型和 codex 工具，再通过 Handoff 交给 Designer。</p><ProjectionDetail source="/figures/references/openai-codex-trace.png" :region="[60, 513, 394, 166]" alt="模型调用之后，工作交给 Designer" /><p><b>右侧 · 时间分布</b>蓝条标出各角色的运行时段。转交前端时有红色警告，还要查请求、返回和退出状态。</p></aside>
</div>

<!--
同一个追踪标识关联一次运行中的多项操作。横条能显示先后和耗时。还应核对模型实收输入、当时授权、工具请求和原始返回。退出时另记产物版本与未确认的外部效果，供接手者查证。
-->

---
layout: full-figure
class: integrated-slide folio
title: "集成范围与自动推进范围"
---

::header::

<p class="course-topic">第 04 课　/　本地开发入口</p>

# 集成范围与<br>自动推进范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/fabro-runs.png" alt="看板从左到右将运行分为执行、等待、验证与合并。待答问题和检查状态分别显示在不同列。" /><figcaption><a href="https://github.com/fabro-sh/fabro" target="_blank" rel="noopener">原图 · Fabro · Runs</a> · <a href="./figures/references/FABRO-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>执行、等待、验证、合并</b>左起第二列在等人回答，第三列显示检查失败或仍在等待。</p><ProjectionDetail source="/figures/references/fabro-runs.png" :region="[1289, 667, 348, 73]" alt="第三列显示有两项检查失败" /><p><b>课程补充 · 谁能推进</b>系统记录检查结果，审批人登记决定。继续前核对当前版本和批准范围。</p></aside>
</div>

<!--
同一看板可以汇集执行、提问、检查和合并状态。哪些步骤自动推进、在哪里需要人决定，取决于工作流配置和授权。卡片所在的列不能单独证明放行条件已满足。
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
<figure><ProjectionImage src="/figures/references/spec-kit-commands.png" alt="Spec Kit 原表列出规格、计划、任务、实施和复核命令，并注明可选的质量检查。" /><figcaption><a href="https://github.github.com/spec-kit/reference/agentic-sdd.html#command-overview" target="_blank" rel="noopener">原文截图 · GitHub Spec Kit · Command overview</a> · <a href="./figures/references/SPEC-KIT-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>看中列的 Skill 名</b>左列是文档记法。analyze 在实施前查一致性，converge 在实施后补任务。</p><p><b>课程补充 · 接续条件</b>核对计划和任务引用的规格版本。条款更新后，先找出需要重验的部分。</p></aside>
</div>

<!--
沿用第三课第 18 页的调用方式，Claude Code 在中列名称前加斜杠，Codex 加美元符号。表格按用途排列，analyze 虽在下方，实际在拆任务后、实施前按需运行。接手时若发现任务仍引用旧条款，先确认适用范围，再修订受影响的任务和检查。
-->

---
layout: full-figure
class: integrated-slide folio vertical
title: "可复查的验收约定"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 可复查的验收约定

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/openai-codex-browser-validation.png" alt="Codex 通过 Chrome DevTools 在操作前后采集快照，收集运行事件，修复后重新验证。" /><figcaption><a href="https://openai.com/index/harness-engineering/" target="_blank" rel="noopener">原图 · OpenAI · Harness engineering</a></figcaption></figure>
<aside><p><b>先找两次快照</b>操作前后分别采集 BEFORE 和 AFTER 快照。再查两次快照之间的运行事件。</p><p><b>课程补充 · 验收约定</b>复验固定候选与环境，写明入口、起始条件、观察位置、允许误差和未覆盖范围。</p></aside>
</div>

<!--
图中展示操作、观测与修复后的重验。保存原始输出，按预先约定的行为准则判断。工具运行正常只说明执行过程，候选是否达标还需按外部结果独立复核。
-->

---
layout: full-figure
class: integrated-slide folio vertical portrait
title: "检查结果与推进分支"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 检查结果与推进分支

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/aws-async-poll.png" alt="等待后轮询结果。Choice 在结果尚未返回时回到 Wait，符合失败条件时进入 Fail，成功路径经过结果转换。" /><figcaption><a href="https://aws.amazon.com/blogs/compute/composing-aws-step-functions-to-abstract-polling-of-asynchronous-services/" target="_blank" rel="noopener">原图 · AWS Compute Blog · 异步轮询</a></figcaption></figure>
<aside><p><b>从 Choice 沿箭头读</b>结果未就绪时回到 Wait。超时或出错走向 Fail，成功路径先转换结果。</p><p><b>课程补充 · 交付判断</b>缺记录先补查，依赖受阻就等待。确认行为偏差再返工，权限或标准有争议时交有权者裁决。</p><p><b>何时推进</b>必需检查通过且后继条件满足才推进。每次决定都要记录依据。</p></aside>
</div>

<!--
等待要有期限、负责人和唤醒条件。阻塞解除后先核对基线。补证期间保留原候选，确认偏差且获准后再返工。新候选需复验必需检查和相关回归，保留原失败记录。每条分支都要登记决定。
-->

---
layout: full-figure
class: integrated-slide folio
title: "外循环如何选择下一次尝试的起点"
---

::header::

<p class="course-topic">第 04 课　/　规格驱动与流程化</p>

# 外循环如何<br>选择下一次<br>尝试的起点

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/openai-improvement-loop.svg" alt="从执行轨迹出发，结合人工和模型反馈，建立评测，诊断并排列改进项，交给 Codex 修改 Harness，复验后再观察运行。" /><figcaption><a href="https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop#what-you-will-build" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Agent improvement loop</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>从顶部顺时针读</b>结合运行轨迹和反馈，评测并排序问题，交给 Codex 修改后复验。</p><p><b>课程补充 · 选择起点</b>固定评价协议和权限，比较各版结果。按预算和停止条件决定是否继续。</p></aside>
</div>

<!--
内循环围绕当前目标使用工具。外循环按独立评价协议比较候选，决定以哪一版为起点继续，或停止尝试。事前统一预算和停止条件，保留历次结果。协议改变时重核可比性，证据不足时保留不确定性。
-->

---
layout: explain
class: lesson-page
title: "何时需要跨会话编排与协作"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 何时需要跨会话编排与协作

::default::

<div class="delivery-page concise">
<table class="delivery-table three"><thead><tr><th scope="col">要解决的问题</th><th scope="col">最少需要什么</th><th scope="col">何时增加协调机制</th></tr></thead><tbody>
<tr><th scope="row"><i class="i-ph-arrows-clockwise" aria-hidden="true"></i>连续决策</th><td>一次调用能完成就直接取结果</td><td>下一步取决于工具反馈时，用单个 Agent 持续判断</td></tr><tr><th scope="row"><i class="i-ph-users-three" aria-hidden="true"></i>拆分职责</th><td>先核对资料、能力和权限是否需要分开</td><td>子任务能独立核验，且分工收益超过协调成本时，再委派</td></tr><tr><th scope="row"><i class="i-ph-clock" aria-hidden="true"></i>跨中断接续</th><td>有人跟进时，保留会话与当前进度</td><td>要按外部事件自动接续时，持久保存工作项与唤醒条件</td></tr></tbody></table>
<p class="delivery-take">分工与接续可以独立选择。单个 Agent 也可能需要跨会话恢复。</p></div>

<!--
工作台供人查看会话，程序可以管理会话的启动和恢复。工作项需要跨中断持续推进时，再由协调者根据等待条件决定何时接续。需要多少次调用、几位执行者、哪些状态必须保留，分别判断。
-->

---
layout: full-figure
class: integrated-slide folio
title: "一次委派的输入、权限与回传"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 一次委派的<br>输入、权限<br>与回传

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/openai-codex-handoffs.png" alt="项目经理与不同执行角色之间双向交接，任务文件列在右侧，各执行角色通过下方 Codex MCP 使用工具。" /><figcaption><a href="https://developers.openai.com/cookbook/examples/codex/codex_mcp_agents_sdk/building_consistent_workflows_codex_cli_agents_sdk" target="_blank" rel="noopener">原图 · OpenAI Cookbook · Multi-Agent Codex Workflow</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>上下交接</b>负责人把工作交给设计、前端、后端和测试。右侧列出资料，下方共用 Codex MCP。</p><p><b>课程补充 · 谁来验收</b>各角色只接收获准的资料与权限。负责人按任务核对回传的产物、证据和未决事项。</p></aside>
</div>

<!--
第三课的一次委托已经限定了输入、权限和交回证据。这里要把这些约定分别落实到每个角色。图中执行者完成后交回负责人。共用工具不代表授权相同，转交执行权也不会自动转交批准权。工作项责任人仍须复核整体结果。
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
先看产物之间的关系。上图按依赖接力，交接时核对前置产物。下图中独立分支汇总后复验组合结果。同题择优还需要多个完整候选和共同标准。选择协作方式时，一并计入交接、汇总与评审成本。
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
<figure><ProjectionImage src="/figures/anthropic-orchestrator-workers.webp" alt="左侧编排者将工作分给三次模型调用，右侧汇总者合并结果并输出。" /><figcaption><a href="https://www.anthropic.com/research/building-effective-agents#workflow-orchestrator-workers" target="_blank" rel="noopener">原图 · Anthropic</a> · 延伸阅读　<a href="https://www.anthropic.com/research/building-effective-agents" target="_blank" rel="noopener">Anthropic · Building effective agents</a>　·　<a href="https://etcd.io/docs/v3.6/learning/api/#transaction" target="_blank" rel="noopener">etcd.io</a></figcaption></figure>
<aside><p>按能力、权限和可用资料选执行者，无合适者就暂停。限制再委托，单方能完成并核验就停止拆分。</p><p>负责人登记各候选，复核汇总结果有无遗漏或冲突。同一工作项保留目标，重新派工另记一次执行尝试。</p></aside>
</div>

<!--
图中左侧编排者派工，三次模型调用的结果交给右侧汇总者。每次尝试单独记录编号、执行者和版本。恢复会话前，先核对当前有效尝试。互斥认领时，核验领取条件与更新归属必须作为一个原子操作完成，避免多个执行者同时认领。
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
<figure><ProjectionImage src="/figures/references/kleppmann-fencing-tokens.png" alt="同一资源的新租约获得更大的授权序号。存储端接受新序号后，拒绝携带较小序号的迟到写入。" /><figcaption><a href="https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html" target="_blank" rel="noopener">原图 · Martin Kleppmann · Fencing tokens</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a></figcaption></figure>
<aside><p><b>租约限定认领期限</b>图中执行者 1 暂停时租约到期。执行者 2 认领同一资源，授权序号从 33 升至 34。</p><p><b>存储端核验写入</b>每项资源记录已接受的最大序号。图中先接受 34，再拒绝序号为 33 的迟到写入。</p></aside>
</div>

<!--
协调方按尝试号将迟到回执归到原尝试，存储端按授权序号核验同一资源的写入。租约到期不会撤销已经产生的效果。新序号尚未到达存储端时，旧写入仍可能生效，接手前须核对目标状态。
-->

---
layout: explain
class: lesson-page
title: "恢复会话与重新派工"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 恢复会话与重新派工

::default::

<div class="delivery-page concise">
<table class="delivery-table three"><thead><tr><th scope="col">核对项</th><th scope="col">恢复会话</th><th scope="col">重新派工</th></tr></thead><tbody>
<tr><th scope="row"><i class="i-ph-clock" aria-hidden="true"></i>历史</th><td>读回原会话的对话和执行记录</td><td>从工作项读取目标、已确认进度和待决事项</td></tr>
<tr><th scope="row"><i class="i-ph-users-three" aria-hidden="true"></i>执行尝试</th><td>核对原尝试是否仍有效，必要时另建尝试</td><td>新建尝试，登记执行者、权限和起始版本</td></tr>
<tr><th scope="row"><i class="i-ph-arrows-clockwise" aria-hidden="true"></i>接续前</th><td>核实中断前的操作是否已经生效</td><td>核实哪些产物和检查结果仍适用于当前版本</td></tr></tbody></table>
<p class="delivery-take">同一会话可以包含多次尝试。迟到的回执归入原尝试，当前决定依据有效尝试及对应产物。</p></div>

<!--
会话标识用于找回交互历史，尝试标识用于核对本次执行。接手时以工作项的当前记录为准。旧版本的证据需要复核，旧回执不能覆盖新进度。

资料　[Temporal · 工作流标识与运行标识](https://docs.temporal.io/workflow-execution/workflowid-runid)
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
<aside><p><b>从左向右</b>会话内保留近期原文，跨会话用索引查事实，跨运行复用已测工具。图中时长随实现而异。</p><p><b>接手时</b>核对进度、等待条件和证据位置。复查易变状态、事实的维护人和适用版本，重新验证工具。</p></aside>
</div>

<!--
读取旧记忆时，先对照当前工作项。若等待条件已改变，应按最新状态选择接续起点。

更新责任随复用范围变化。接手者核对本次进度，事实的维护者确认适用版本，工具的维护者提供复验入口。
-->

---
layout: full-figure
class: integrated-slide folio
title: "共享索引连接权威事实"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 共享索引<br>连接权威事实

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-index-memory.png" alt="每次运行都加载指令、索引和已向用户报告的内容。笔记与进度按需读取，运行中可以写回。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Memory</a></figcaption></figure>
<aside><p><b>先看右列</b>每次运行加载指令、索引和已报告记录。笔记与任务进度按需读取。</p><p><b>课程补充 · 回查依据</b>共享条目标明来源、版本和维护人。发现冲突时，回到权威记录核对。</p></aside>
</div>

<!--
图中展示文件如何分层读取。索引用于定位，读取权限和写回权限分别核对。共享记录还要注明更新时间。版本冲突由有权者裁决并写回决定，接手者按决定核验实际产物。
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
返回局部结果后，主方继续推进。要转交下一步，先核对接手者的权限和资料，再登记推进人及最近决定。右图展示 Claude Code 的队友通信与共享任务能力。本课约定由工作项责任人保留整体验收决定。
-->

---
layout: full-figure
class: integrated-slide folio process
title: "局部通过后的集成验收"
---

::header::

<p class="course-topic">第 04 课　/　跨会话编排</p>

# 局部通过后的集成验收

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/github-merge-queue.png" alt="合并队列按顺序列出待合入的变更。列表显示各项的排队状态，右侧显示队列统计。" /><figcaption><a href="https://github.blog/changelog/2023-02-08-pull-request-merge-queue-public-beta/" target="_blank" rel="noopener">原图 · GitHub · Merge queue</a> · <a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue" target="_blank" rel="noopener">检查条件</a></figcaption></figure>
<aside><p><b>沿队列从上往下看</b>图中 8 项变更排队合入 main。每项都要与目标分支、排在它前面的变更一起检查。</p><ProjectionDetail source="/figures/references/github-merge-queue.png" :region="[195, 183, 462, 203]" alt="主分支合入队列有 8 项，当前失败数为 0" /><p><b>课程补充 · 汇总责任</b>负责人核对每项产物来自哪次有效尝试，再按共同目标复验组合行为，登记缺口和接手人。</p></aside>
</div>

<!--
图中是 GitHub 的队列界面，实际检查规则以仓库配置为准。第三课讲过重建组合候选。如果其中一项重新派工，负责人先将迟到回执归回旧尝试，再核对进入队列的实际版本。组合变化后，在新候选上重跑必需检查。
-->

---
layout: full-figure
class: integrated-slide folio report
title: "发起方式与执行位置"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 发起方式<br>与执行位置

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/cursor-deployment-options.png" alt="从同一台电脑发起工作，左侧交给 Cursor 托管，右侧使用团队自管的服务器、虚拟机或云资源。" /><figcaption><a href="https://cursor.com/blog/self-hosted-machines" target="_blank" rel="noopener">原图 · Cursor · Self-Hosted Machines</a></figcaption></figure>
<aside><p><b>同一入口，两种去向</b>图中从开发者的电脑发起。左侧在 Cursor 托管机器上执行，右侧在团队管理的基础设施上执行。</p><p><b>课程补充 · 先核对位置</b>交互指令和外部事件都能触发工作。要到实际执行环境核对身份、工作区、数据权限和恢复入口。</p></aside>
</div>

<!--
发起位置和执行位置分开核对。团队自管的机器也可以部署在公有云。工作流中的作业可分配给不同运行器，接手时还要查实际的调度结果。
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
<figure><ProjectionImage src="/figures/anthropic-always-on-agent-cycle.gif" alt="定时器和用户答复通过收件箱唤醒运行。运行中读写记忆，逐次核对工具权限，按需经发件箱发送消息。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together" target="_blank" rel="noopener">原图来源 · William Hu / Anthropic，Building always-on agents</a></figcaption></figure>
<aside><p><b>触发</b>定时器和沿底部返回的用户答复，都经收件箱唤醒运行。</p><p><b>执行</b>当次会话读取记忆、核对权限，按需发出消息。</p><p><b>课程补充 · 交接</b>协调者持续保存角色授权、工作项和产物版本。</p></aside>
</div>

<!--
协调者跨运行保存角色职责、授权和工作项，按需启动临时会话完成一次委派。会话结束时，将产物版本和待决事项写回工作项。角色记录和会话可以有不同的保留期限，接续时要能查到当前任务状态及对应产物。
-->

---
layout: full-figure
class: integrated-slide folio
title: "定时事件如何触发后续工作"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 定时事件如何<br>触发后续工作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-timers.png" alt="运行设置跟进，用户设置计划。调度器查找已到期的定时器，向收件箱写入事件，触发后续运行。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Timers</a></figcaption></figure>
<aside><p><b>看两个时钟</b>左侧由 Agent 设置跟进，右侧由用户设置计划。调度器把到期事件写入收件箱，触发下一次运行。</p><p><b>课程补充 · 匹配工作项</b>唯一匹配就核对唤醒条件，关联不清先待查。无匹配且符合订阅条件才新建。</p></aside>
</div>

<!--
图中定时器决定何时产生事件。事件写入后按来源和事件标识去重，工作进程再按业务关联定位工作项。只有映射可靠时才能用会话标识查找。会话缺失无法证明工作项不存在。唤醒前核对对象、版本、等待条件和有效尝试，迟到回执归原尝试。
-->

---
layout: full-figure
class: integrated-slide folio vertical
title: "收件箱的领取与处理状态"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 收件箱的领取与处理状态

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-event-inbox.png" alt="上方处理器写入事件并唤醒工作进程。表中标出已完成、重复丢弃和待处理的事件。下方工作进程读取待办、启动运行、等待结束，再标记完成。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Event inbox</a></figcaption></figure>
<aside><p><b>1–2　写入与唤醒</b>先写收件箱，再唤醒工作进程。表中同一标识的重复投递记为 dropped。</p><p><b>3–6　领取与登记</b>进程读取 pending 事件，启动运行，等运行结束后标记 done。</p><p><b>课程补充 · 中断后</b>本地登记可能滞后。重试前先查目标端是否已生效。</p></aside>
</div>

<!--
沿橙色编号读。Session 列用于关联会话，Status 列记录事件处理进度。事件去重只识别重复投递。执行前另记业务操作标识，恢复时用它查目标端。已生效就补记，只有领取记录时效果仍未知，须核对目标端防重条件。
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
<figure><ProjectionImage src="/figures/references/aws-transactional-outbox.png" alt="左下虚线内的业务更新与发件箱写入在同一事务中提交。事件处理服务读取发件箱，向队列发送通知，由消费服务接收。" /><figcaption><a href="https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html" target="_blank" rel="noopener">原图 · AWS · Transactional outbox</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>1–2　同一事务</b>左下虚线框内，业务变更与待发消息一起提交或回滚。</p><p><b>3–5　异步投递</b>服务读出已提交的消息，交给队列。接收方还要防止重复生效。</p></aside>
</div>

<!--
如果先更新业务状态，再单独保存发送意图，中途故障可能使消息丢失。图中的发件箱把待发记录和业务状态放进同一事务。接收方仍须核对消息标识。消息送达、对方批准与任务完成分别取证。
-->

---
layout: full-figure
class: integrated-slide folio
title: "审批答复与挂起动作"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 审批答复与<br>挂起动作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-outbox.png" alt="运行可保持静默、发送消息或请求用户决定。底部虚线表示请求可以经发件箱投递，也可以直接在应用界面呈现。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Outbox</a> · <a href="https://openai.github.io/openai-agents-python/human_in_the_loop/" target="_blank" rel="noopener">恢复规则 · OpenAI</a></figcaption></figure>
<aside><p><b>图中下方 · 请求决定</b>运行在待审动作前暂停。请求可经发件箱送达，也可直接显示在应用里。</p><p><b>课程补充 · 恢复前核对</b>把答复与请求编号、目标版本和审批人匹配。重读目标状态，重复答复沿用原决定。</p></aside>
</div>

<!--
图里的 pending 和 sent 说明消息投递状态。审批结果另行记录。恢复前核对请求编号、动作范围、目标版本、有权批准者和期限。只有匹配且有效的批准才能解除等待。重复答复不能触发重复执行，过期答复留档并重新核验。
-->

---
layout: full-figure
class: integrated-slide folio report
title: "根据检查点恢复工作"
---

::header::

<p class="course-topic">第 04 课　/　运行环境线上化</p>

# 根据检查点<br>恢复工作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/aws-retry-after-delete.png" alt="首次创建成功但响应丢失，另一客户端删除资源。原客户端用同一标识再次请求，服务查到旧记录并返回语义等价的结果。" /><figcaption><a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/" target="_blank" rel="noopener">原图 · Malcolm Featonby / AWS · 迟到的重试</a></figcaption></figure>
<aside><p><b>先看时间轴</b>A 创建后没收到响应。B 删除资源。A 用同一标识 123 重试，服务查到旧记录。</p><p><b>再看返回值</b>等价响应说明创建请求曾被处理。资源当前是否存在，还要查目标端。</p><p><b>课程补充 · 恢复</b>已生效就补记。确认未生效或防重仍有效时，才评估重试。</p></aside>
</div>

<!--
检查点只记本地进度。确认未生效要排除迟到生效。效果未知时，核对原操作标识、参数、作用范围与防重期限，无法确认就暂停查证。错误可恢复且有授权和额度才重试。不可恢复则终止留证，越权或超额就移交。
-->

---
layout: full-figure
class: integrated-slide folio process
title: "一个工作项的多次执行尝试"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 一个工作项的多次执行尝试

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/github-copilot-sessions.png" alt="同一拉取请求下有两次会话。左侧选择会话，右侧显示选中会话的状态、时长和操作记录。" /><figcaption><a href="https://github.blog/news-insights/product-news/github-copilot-meet-the-new-coding-agent/" target="_blank" rel="noopener">原图 · GitHub · Copilot 会话记录</a></figcaption></figure>
<aside><p><b>图中 · 同一拉取请求</b>左侧列出两次会话。选中的会话 1 已完成，用时 7 分 18 秒。</p><ProjectionDetail source="/figures/references/github-copilot-sessions.png" :region="[444, 296, 240, 90]" alt="所选会话已完成，时长 7 分 18 秒" /><p><b>课程补充 · 识别有效尝试</b>工作项保留目标和责任。按尝试编号关联会话、产物版本和检查，迟到回执归原尝试。</p></aside>
</div>

<!--
会话与执行尝试需要显式关联。一个工作项可以经历多次尝试，恢复同一会话也可以产生新尝试。先找出当前有效尝试，再核验候选版本和适用证据，不能按回执到达的先后选择报告。
-->

---
layout: full-figure
class: integrated-slide folio report
title: "从工作项定位可审查变更"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 从工作项定位<br>可审查变更

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/vercel-implementation.png" alt="机器人在工单中附上拉取请求，并分节描述变更、测试、端到端验证和文档。" /><figcaption><a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">原图 · Vercel · Feature implementation</a></figcaption></figure>
<aside><p><b>图中 · 回到变更</b>顶部蓝色链接指向拉取请求 #18033。下方分列实现方报告的测试与端到端验证。</p><p><b>接手时 · 回到证据</b>核对有效尝试、受检提交和差异。打开原始结果，确认复跑入口、未决问题和待审版本。</p></aside>
</div>

<!--
工单中的报告帮助定位变更。接手者还要验证链接指向当前候选、结果对应实际受检版本，并核对哪些行为已有独立证据，哪些仍待确认。下面看 BMad Loop 如何从一批已就绪的工单组织多轮尝试。
-->

---
layout: explain
class: lesson-page folio process loop-board
title: "BMad Loop 如何连续执行工单"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# BMad Loop 如何<br>连续执行工单

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/bmad-loop-dashboard.png" alt="BMad Loop 看板顶部列出每项任务的阶段、开发与评审轮数，右下日志记录状态变化。" /><figcaption><a href="https://github.com/bmad-code-org/bmad-loop" target="_blank" rel="noopener">原图 · BMad Loop · Dashboard</a> · <a href="./figures/spec/BMAD-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>先认工单来源</b>图中用 Sprint 看板，第三课的 v7 工单树用 <code>tickets</code>。就绪项交给 <code>bmad-build-auto</code> 实施。</p><ProjectionDetail source="/figures/spec/bmad-loop-dashboard.png" :region="[1653, 418, 413, 155]" alt="阶段列最下方显示评审中、开发中和暂缓" /><p><b>工单树预览也会运行项目脚本</b><code>bmad-loop validate</code> 预检，<code>bmad-loop run --dry-run</code> 预览。正式执行可提交代码。</p></aside>
</div>

<!--
第三课用 BMad Method 整理工单。用 bmad-loop-setup 配置隔离和重试上限，执行器为就绪工单启动新会话。图中 phase 末三项是评审中、开发中和暂缓。Loop 仍在测试期。v7 工单树属实验功能，预览也会运行项目脚本，须先核对授权。

资料　[BMad Loop](https://github.com/bmad-code-org/bmad-loop) · [bmad-build-auto](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md) · [bmad-loop-setup](https://github.com/bmad-code-org/bmad-loop/blob/main/skills/bmad-loop-setup/SKILL.md) · [BMad Loop · 工单树](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/tickets-guide.md)
-->

---
layout: explain
class: lesson-page loop-stages
title: "一张工单要经过几次验证？"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 一张工单要经过几次验证？

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/bmad-loop-stages.png" alt="BMad Loop 官方 Sprint 流程从就绪工单进入 DEV、VERIFY、按策略触发的 REVIEW、复验和 COMMIT。" /><figcaption><a href="https://github.com/bmad-code-org/bmad-loop#how-a-story-flows" target="_blank" rel="noopener">原文截图 · BMad Loop · How a story flows</a> · <a href="./figures/spec/BMAD-MIT.txt" target="_blank" rel="noopener">MIT</a>　·　<a href="./lesson-04-bmad-loop.md" download>下载编排速查表（Markdown）</a></figcaption></figure>
<p class="delivery-take">看两处 <code>VERIFY</code>。实施后先验，评审有补丁就再验。通过后合成一次提交，部署另行审批。</p>
</div>

<!--
图中 Sprint 工单以 ready-for-dev 起步。DEV 和 REVIEW 可以各开一次新会话。执行器负责核对规格状态、基线、差异、看板和项目检查。失败时带原始输出重试，达到上限则暂缓。环境故障暂停，不扣尝试次数。

资料　[Loop · 工单流程](https://github.com/bmad-code-org/bmad-loop#how-a-story-flows) · [bmad-build-auto](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md) · [BMad Loop · 暂停处置](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/escalations-guide.md)
-->

---
layout: explain
class: lesson-page folio process loop-choice
title: "BMad Loop 如何处理暂停和积压"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# BMad Loop 如何<br>处理暂停和积压

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/bmad-loop-decision.png" alt="BMad Loop 的延后工作决策框列出立即构建、保持打开和关闭三种选项。" /><figcaption><a href="https://github.com/bmad-code-org/bmad-loop" target="_blank" rel="noopener">原图 · BMad Loop · Decision</a> · <a href="./figures/spec/BMAD-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>积压事项</b><code>bmad-loop sweep</code> 可触发实施与提交。图中可选立即处理、保持打开或关闭。</p><ProjectionDetail source="/figures/spec/bmad-loop-decision.png" :region="[1728, 563, 552, 61]" alt="第一项建议立即处理" /><ProjectionDetail source="/figures/spec/bmad-loop-decision.png" :region="[1808, 906, 327, 59]" alt="第二项保持打开" /><ProjectionDetail source="/figures/spec/bmad-loop-decision.png" :region="[1819, 1147, 219, 61]" alt="第三项关闭" /><p><b>规格冲突</b>用 <code>bmad-loop resolve</code> 加运行编号，与人澄清后再重试。</p></aside>
</div>

<!--
sweep 会调用内部 bmad-loop-sweep 核对积压，可能继续实施和提交。用 bmad-loop decisions 回答图中的积压问题。若因 CRITICAL 暂停，resolve 调用 bmad-loop-resolve，和人一起澄清规格后重试。

资料　[BMad Loop](https://github.com/bmad-code-org/bmad-loop) · [BMad Loop · 积压处理](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/sweep-guide.md) · [bmad-loop-sweep](https://github.com/bmad-code-org/bmad-loop/blob/main/skills/bmad-loop-sweep/SKILL.md) · [bmad-loop-resolve](https://github.com/bmad-code-org/bmad-loop/blob/main/skills/bmad-loop-resolve/SKILL.md) · [BMad Loop · 暂停处置](https://github.com/bmad-code-org/bmad-loop/blob/main/docs/escalations-guide.md)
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/vercel-feature-review.png" alt="评审机器人给出 approved，列出已实现的内容，并注明未发现疑虑。" /><figcaption><a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">原图 · Vercel · Feature review</a></figcaption></figure>
<aside><p><b>先看署名和结论</b>图中 approved 是评审机器人的判断。下方列出它核对过的实现内容。</p><p><b>再查行为证据与批准权</b>按独立标准复验同一候选，记录偏差。由获授权者依据实测决定接受或退回。</p></aside>
</div>

<!--
即使 BMad Loop 已提交代码，仍要独立核对行为证据和批准权。复核方独立维护预期、评价协议、允许误差和覆盖范围。使用受控依赖运行候选，从观察位置取回原始结果。机器人的评审结论、行为检查和合入授权分别留证。
-->

---
layout: full-figure
class: integrated-slide folio report
title: "返工后重新核对合并条件"
---

::header::

<p class="course-topic">第 04 课　/　工单与交付验收</p>

# 返工后重新<br>核对合并条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/github-merge-checks.png" alt="上方评审已批准，下方检查列表仍有一项失败、一项跳过。页面分别呈现批准与检查状态。" /><figcaption><a href="https://github.blog/changelog/2025-03-04-improved-pull-request-merge-experience-is-now-generally-available/" target="_blank" rel="noopener">原图 · GitHub · 合并检查</a> · <a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue" target="_blank" rel="noopener">合并队列</a></figcaption></figure>
<aside><p><b>先读批准，再读检查</b>上方评审已批准。下方检查 1 项失败、1 项跳过、6 项通过。逐项核对哪些是必需项。</p><p><b>返工后重新核对</b>对新候选复跑必需检查，确认批准仍然有效，再由有权者决定合入。</p></aside>
</div>

<!--
同一页的评审结果和检查状态分别提供证据。检查失败或跳过的处理取决于适用规则。进入合并队列后还要核验当前组合候选。旧记录用于解释返工，获准合入后再更新工作项。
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
<figure><ProjectionImage src="/figures/references/github-artifact-deployments.png" alt="左上显示制品和存储库，右侧列出源仓库与摘要，橙框标出关联的部署记录。" /><figcaption><a href="https://docs.github.com/en/code-security/concepts/supply-chain-security/linked-artifacts" target="_blank" rel="noopener">原图 · GitHub Docs · 制品与部署记录</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>按摘要追到环境</b>从受检提交追到构建制品，核对右下角 Digest，再从左下橙框找到关联部署。</p><p><b>课程补充 · 核对效果</b>确认目标环境实际运行的版本，再查观察窗口内的业务结果和验收决定。</p></aside>
</div>

<!--
执行者登记产物与检查，合并授权者登记获准提交。部署方核对构建、摘要和实际运行版本。图中的关联记录只能帮助定位部署。验收人仍须查观察窗口、基线和实测，登记决定与剩余影响。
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

<div class="atlas wide paired-charts">
<figure><ProjectionImage src="/figures/references/google-sre-rollout.webp" alt="直接发布后，整体 HTTP 500 错误比例上升至约两成。" /><figcaption><a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">原图 · Google SRE Workbook · 图 16-2</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a> · 直接发布</figcaption></figure><figure><ProjectionImage src="/figures/references/google-sre-canary.webp" alt="同一纵轴尺度下，金丝雀发布的整体错误比例接近底部。" /><figcaption><a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">原图 · Google SRE Workbook · 图 16-3</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a> · 金丝雀发布</figcaption></figure>
<aside><p><b>总体错误率</b>左图直接发布后升至约 20%，右图小流量发布时接近 0。还要按版本检查候选本身。</p><p><b>课程补充 · 结案条件</b>触及停止线先按授权止损。恢复证据不足就暂缓结案，登记剩余影响与接手人。</p></aside>
</div>

<!--
两图横轴为时间，纵轴均为每秒 HTTP 500 错误所占百分比。限制暴露范围能压低总体错误率，候选版本本身仍可能有问题。回到第三课的分版本口径，按约定窗口对照版本、基线和实测。符合结案条件后，由授权者决定关闭。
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
<aside><p><b>上方 · 触发与执行</b>事件触发 Playbooks，工作流与隔离沙箱交互。</p><p><b>下方 · 网关的四个分支</b>从左到右依次是资料、代码与系统、部署、报告与通知。沿各分支另查实际授权。</p></aside>
</div>

<!--
架构图说明共享职责，采用量反映使用规模，二者都无法单独证明效率提升。迁移前核对平台能接手哪些工作流、环境和授权管理，明确身份与维护责任。固定任务构成、权限和评价标准，再按约定目标比较质量、等待和成本，计入本地维护与异常接手投入。
-->

---
layout: full-figure
class: integrated-slide folio
title: "在干净工作区验证复用资格"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 在干净工作区<br>验证复用资格

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/reproducible-quickstart.png" alt="先规定哪些产物需要一致，再构建两次。结果不同则排查，相同则改变条件再次验证。" /><figcaption><a href="https://reproducible-builds.org/docs/getting-started/" target="_blank" rel="noopener">原文截图 · Reproducible Builds · Quickstart</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>沿回路看两次构建</b>先定义要比较的产物。结果不同就定位差异，一致后再改变条件复测。</p><p><b>课程补充 · 跨团队复用</b>在干净工作区固定输入复跑，核实依赖版本、执行身份、数据权限和实际结果。</p></aside>
</div>

<!--
可复现构建对指定产物要求逐字节相同。复用工作流要事先约定适合它的验收标准。原项目通过后，目标团队还要独立验证，并指定维护者、变更通知范围与复验责任人。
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

<div class="atlas gate-pair">
<figure><ProjectionImage src="/figures/references/github-run-gate.png" alt="拉取请求中的两项工作流等待批准，另一个状态显示分支没有冲突。" /><figcaption><a href="https://github.blog/open-source/maintainers/github-actions-update-helping-maintainers-combat-bad-actors/" target="_blank" rel="noopener">原图 · GitHub · 首次贡献的运行审批</a></figcaption></figure>
<figure><ProjectionImage src="/figures/references/github-deploy-gate.png" alt="部署保护规则列出等待的环境及 Start all waiting jobs 旁路操作。" /><figcaption><a href="https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments" target="_blank" rel="noopener">原图 · GitHub Docs · 部署保护规则</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>上图 · 允许运行</b>两项工作流等待审批。分支没有冲突，仍须核对运行权限、资源和预算。</p><p><b>下图 · 允许部署</b>橙框可启动全部等待中的作业。绕过等待前核验候选、必需检查及批准范围，单独记录例外。</p><ProjectionDetail source="/figures/references/github-deploy-gate.png" :region="[1461, 19, 355, 110]" alt="下图中的 Start all waiting jobs 按钮" /></aside>
</div>

<!--
两图来自不同文档。第一张展示特定配置下首次贡献的审批，第二张显示具有旁路权限时可见的操作。按项目规则记录负责人和依据，分别追查规则制定、例外批准和平台执行。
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

<div class="atlas wide paired-charts">
<figure><ProjectionImage src="/figures/references/azure-cfd-metrics.png" alt="横轴是时间，纵轴是工作项数量。垂直箭头表示在制数量，水平箭头表示周期和前置时间。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cumulative-flow-cycle-lead-time-guidance" target="_blank" rel="noopener">原图 · Microsoft Learn · 累积流图</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<figure><ProjectionImage src="/figures/references/azure-cfd-bulge.png" alt="浅蓝色活动区间先变厚后变薄，箭头指向积压区域。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cumulative-flow-cycle-lead-time-guidance" target="_blank" rel="noopener">原图 · Microsoft Learn · 在制积压</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>左图 · 看纵向厚度</b>同一时点沿纵轴数在制项。验收吞吐另算，用窗口内新增验收件数除以窗口时长。</p><p><b>右图 · 找变厚的区间</b>积压增加时先查评审容量。单项等待要查进入待验收和开始验收的时间戳。</p></aside>
</div>

<!--
两图是不同示意，关闭与验收的映射须先约定。期末待验收量等于期初积压加进入量，减去验收量与其他退出量。未开验的单列截至当前的等待。任务构成、负载和判据可比时，调整并行度再比较吞吐、等待与质量。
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
layout: explain
class: lesson-page
title: "用状态、推进条件与决定权连接六组职责"
---

::header::

<p class="course-topic">第 04 课　/　跨团队平台</p>

# 用状态、推进条件与决定权连接六组职责

::default::

<div class="delivery-page concise">
<table class="delivery-table duty-index">
<thead><tr><th scope="col">职责与回查页</th><th scope="col">同一工作项中查什么</th><th scope="col">谁能决定下一步</th></tr></thead>
<tbody>
<tr><th scope="row"><Link :to="6">本地入口<small>06 ↗</small></Link></th><td>会话输入与工具返回</td><td>开发者核对改动，决定是否继续</td></tr>
<tr><th scope="row"><Link :to="10">工作流<small>10 ↗</small></Link></th><td>规格版本与检查结果</td><td>工作流按规则推进，争议交责任人</td></tr>
<tr><th scope="row"><Link :to="20">跨会话编排<small>20 ↗</small></Link></th><td>有效尝试与接手人</td><td>协调者确认归属后转交推进权</td></tr>
<tr><th scope="row"><Link :to="25">在线运行<small>25 ↗</small></Link></th><td>事件、检查点与外部效果</td><td>工作进程确认唤醒条件，再安全接续</td></tr>
<tr><th scope="row"><Link :to="35">工单验收<small>35 ↗</small></Link></th><td>组合候选、报告与审批</td><td>获授权者依据当前证据作出决定</td></tr>
<tr><th scope="row"><Link :to="40">共享平台<small>40 ↗</small></Link></th><td>身份、资源与例外记录</td><td>平台执行既定规则，有权者批准例外</td></tr>
</tbody></table>
<p class="delivery-take">从工作项找到有效尝试，再核对产物版本、检查证据和最新决定。六组职责可以按需组合。</p>
</div>

<!--
下一课把这些职责放回实际产品，分开看人从哪里接入、代码在哪里执行、任务由谁推进，再沿着逐轮协作、单项委托和持续委托，说明工作流如何演进、团队该怎样选型和建设。
-->
