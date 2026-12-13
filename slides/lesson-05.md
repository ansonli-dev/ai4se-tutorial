---
theme: ./theme
routerMode: hash
presenter: true
wakeLock: false
remoteAssets: false
favicon: /favicon.png
duration: 45min
htmlAttrs:
  lang: zh-CN
layout: explain
class: course-cover
title: "开发 Agent 的演进与选型"
---

::header::

<p class="course-topic">第 05 课</p>

# 开发 Agent 的演进与选型

::default::

<div class="cover-copy"><p>人从哪里介入？<br>系统能接手多少工作？</p><p>从一轮修改，到一项任务，再到按规则持续处理一类工作。</p></div>

<img class="chapter-sketch" src="/figures/lesson-05-sources/t3-code.webp" alt="T3 Code 在桌面和手机上提供工作入口。">

<!--
第四课拆开了编排、运行与验收。这一课把它们放回产品里。界面上多了一个入口，可能仍然是原来的执行机在处理同一份代码。界面看起来没有变化，背后却可能已经有一套系统在接单和派工。

判断变化有多大，先看谁在做决定。人每次要指明下一步，和人只在有待决事项时才回来，对工程条件的要求相差很大。

资料　[T3 Code](https://github.com/pingdotgg/t3code)
-->

---
layout: explain
class: lesson-page
title: "目录"
---

::header::

<p class="course-topic">第 05 课</p>

# 目录

::default::

<CourseContents />

<!--
先拆一套系统，再解释它能接受多大范围的委托。第三节按约束选工具、补工程条件，第四节沿一次交接看工作怎样推进。

第 5 页按架构问题检索，第 15 页按产品横向对照，第 37 页把委托范围与建设项、人的接手点连在一起。数字指向相应讲解页。
-->

---
layout: explain
class: course-section
title: "入口、执行与编排"
---

::header::

<p class="course-topic">第 01 节</p>

# 入口、执行与编排

<p class="course-lead">人从哪里介入，代码在哪里运行，下一步由谁决定？</p>

<AgentForms section="system" />

<!--
先从最小的一次运行开始，定位人、Agent 和工具。再把会话保存、任务分派和多人验收接上去。三个问题可以问任何一种产品，同一产品也可能只负责其中的一部分。
-->

---
layout: explain
class: lesson-page
title: "一条指令可以引出多轮行动"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 一条指令可以引出多轮行动

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/claude-code-agentic-loop.svg" alt="开发者给出指令，Agent 在读取上下文、行动和验证之间循环，人可以中途干预。" /><figcaption>原图 · <a href="https://code.claude.com/docs/en/how-claude-code-works#the-agentic-loop" target="_blank" rel="noopener">Anthropic · Claude Code</a></figcaption></figure>
<aside><p><b>人给出方向</b>入口把目标和当前上下文交给 Agent。</p><p><b>Agent 在一次运行内多次行动</b>工具返回检查结果，Agent 据此继续、暂停或交还。</p></aside>
</div>

<!--
图里有两种节奏。绿色回路是 Agent 在一次运行内读取资料、行动和核验。下方的线表示人可以补充信息、纠正方向或中断运行。用户的一轮对话可以覆盖很多次工具调用。

单次运行结束后，仍然有一个问题没有解决。谁保存这项工作的进度，等外部条件满足后再启动下一次运行？这正是从一个 Agent 走向系统时需要补的一层能力。
-->

---
layout: explain
class: lesson-page
title: "看懂一个产品，先问三个问题"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 看懂一个产品，先问三个问题

::default::

<AgentForms table="architecture" />

<!--
第一列列出三个可以分别选择的维度。入口影响人能看到和补充什么。执行环境在本课专指读写仓库、运行命令的位置。模型推理、界面和工具调用可能分布在不同的机器上。编排则决定谁保存进度、派发工作、等待外部结果并决定何时停止。

工作台、常驻助手和团队平台都是这些能力的组合。软件工厂描述整套系统怎样长期处理一类工作。把产品放进同一张表时，每一列只比较同一维度。

点击左列，可以跳到对应的原图和取舍依据。
-->

---
layout: explain
class: lesson-page
title: "CLI、IDE 和 App 改变人的操作入口"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# CLI、IDE 和 App 改变人的操作入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/claude-code-ide.jpg" alt="编辑器左侧显示文件与代码，右侧是 Claude Code 的交互区域。" /><figcaption>原图 · <a href="https://code.claude.com/docs/en/vs-code" target="_blank" rel="noopener">Anthropic · Claude Code for VS Code</a></figcaption></figure>
<aside><p><b>在代码旁判断</b>CLI 直接使用目录和命令输出。IDE 扩展把文件、选区与对话放在一起。</p><p><b>在任务之间切换</b>桌面 App 可以集中查看多个项目、会话和待审差异。</p></aside>
</div>

<!--
CLI 指命令行界面，IDE 指集成开发环境。终端适合沿着构建命令和检查结果往下看，编辑器便于随时接手某段修改。桌面客户端能聚合多个会话。三种入口的差别首先在人的注意力放在哪里。

同一个开发工具可以提供多种入口。入口能看到哪些未提交内容、是否继承当前会话、命令在哪个目录执行，需要分别确认。

资料　[Codex CLI](https://developers.openai.com/codex/cli/) · [Codex App](https://developers.openai.com/codex/app/)
-->

---
layout: explain
class: lesson-page
title: "换到手机，代码可以留在原来的电脑上"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 换到手机，代码可以留在原来的电脑上

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/lesson-05-sources/codex-remote-worktree.jpg" alt="移动端的工作区选择器同时显示已连接的机器、项目和工作树。" /><figcaption>原图 · <a href="https://developers.openai.com/blog/mastering-codex-remote-for-engineering" target="_blank" rel="noopener">OpenAI · Codex Remote</a> · <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener">Claude Code Remote Control</a></figcaption></figure>
<aside><p><b>入口换了</b>手机可以发出指令、查看进度或批注差异。</p><p><b>执行位置可以不变</b>选择已连接的电脑，命令仍在那台电脑的工作区执行。它需要保持可用。</p></aside>
</div>

<!--
从手机能看到开发进度，只能证明有一条远程交互通道。图中选择的机器、目录、工作树，才决定了命令接触哪份文件。Claude Code Remote Control 同样支持从其他设备继续本机上的会话。

如果实际诉求是外出时方便做决定，远程控制就有价值。如果要求开发机关机后仍能继续，必须另有可独立工作的执行环境，并交接所需的代码和依赖。
-->

---
layout: explain
class: lesson-page folio process
title: "云端负责协调，内网负责执行"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 云端负责协调，内网负责执行

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/cursor-agent-loop.png" alt="左侧 Cursor 云端运行 Agent 循环，右侧客户网络中的工作进程执行终端、文件和浏览器操作。" /><figcaption>原图 · <a href="https://cursor.com/blog/self-hosted-machines" target="_blank" rel="noopener">Cursor · Self-Hosted Machines</a></figcaption></figure>
<aside><p><b>左侧负责决策</b>模型和 Agent 循环产生工具请求，界面显示进度。</p><p><b>右侧负责执行</b>自托管工作进程在团队网络里操作文件、终端和浏览器，再返回结果。</p></aside>
</div>

<!--
这里读的是 Cursor 自托管机器的部署结构。沿蓝色线看工具请求怎么到达执行端，沿绿色线看结果怎么回来。模型推理、Agent 循环和工具运行分别占据图中不同的位置。

判断一项云服务是否适用，需要分别确认代码在哪台机器检出、命令在哪运行、哪些信息会随推理请求或工具结果离开该环境。执行机位于团队网络内，仍然要核对后两条数据路径。
-->

---
layout: explain
class: lesson-page
title: "工作台把分散的会话放在一起"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 工作台把分散的会话放在一起

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/herdr-tui.png" alt="Herdr 终端工作台同时显示会话列表、终端窗格和正在工作的 Agent。" /><figcaption>官网截图 · <a href="https://herdr.dev/tui/" target="_blank" rel="noopener">Herdr TUI</a> · <a href="https://herdr.dev/tui/docs/agent-automation/" target="_blank" rel="noopener">Herdr 会话控制</a> · <a href="https://github.com/pingdotgg/t3code" target="_blank" rel="noopener">T3 Code</a></figcaption></figure>
<aside><p><b>Herdr 管终端现场</b>用窗格查看状态，也可由脚本启动、等待和收集结果。</p><p><b>T3 Code 管会话与改动</b>线程可以使用独立工作树，便于逐项查看差异和提交。</p></aside>
</div>

<!--
当一个开发者往返于多个任务，最先增长的成本往往是寻找上下文。Herdr 保留终端现场，T3 Code 把线程、工作树和差异审查联系起来。工作树是同一 Git 仓库下可独立编辑的一份工作目录。

并排显示多个会话提高了可见性。若两项工作互相依赖，仍要有一方判断哪项先开始、谁来接收结果。这个决定可以留给人，也可以明确交给协调者。
-->

---
layout: explain
class: lesson-page
title: "Orca 把一次派发和任务本身分开"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# Orca 把一次派发和任务本身分开

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-orchestration.jpg" alt="Orca 的协调会话旁列出多个工作区，协调者在同一处汇总执行结果。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · <a href="https://orca.dev/docs/cli/orchestration#core-model" target="_blank" rel="noopener">Orca 编排模型</a></figcaption></figure>
<aside><p><b>任务可以延续</b>Task 记录目标、依赖和状态。前置结果可用后，协调者再派发。</p><p><b>一次派发可以结束</b>Dispatch 对应一次执行。执行中断后，协调者依据已有结果决定是否重派。</p></aside>
</div>

<!--
同一个工作台可以跨越界面和编排两项职责。图上可见的是工作区与协调会话。任务和派发之间的关系来自 Orca 实验性编排接口的定义。

Run 归集一组任务和消息。协调者查找已就绪的 Task，再把它派到具体终端。失败重派时保留任务身份，另记一次 Dispatch。这样才能区分同一项工作的两次尝试与两项独立工作。

采用前要核对当前版本能否使用这组实验功能，以及发生阻塞时谁负责继续协调。
-->

---
layout: explain
class: lesson-page
title: "常驻助手在两次对话之间跟进工作"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 常驻助手在两次对话之间跟进工作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/chatgpt-dots-follow-up.png" alt="ChatGPT dots 说明会在对话之间追踪进展，并在需要人决定时发回消息。" /><figcaption>官网截图 · <a href="https://learn.chatgpt.com/docs/dots" target="_blank" rel="noopener">OpenAI · ChatGPT dots</a> · <a href="https://docs.grok.com/grok-bot/faq" target="_blank" rel="noopener">Grok Bot</a></figcaption></figure>
<aside><p><b>入口背后的职责</b>Grok Bot 可借助持续可用的云电脑工作。ChatGPT dots 可以把编码任务交给 Codex。</p><p><b>要分清两件事</b>谁记得跟进这件事，谁真正运行代码？</p></aside>
</div>

<!--
常驻描述的是委托关系可以跨越对话。助手保留要关注什么、该向谁报告、遇到什么需要人决定。底下的执行进程可以按需启动和结束。

Grok Bot 可以使用云电脑上的工具与文件。ChatGPT dots 可以继续跟进，并把开发工作委派给 Codex。换掉消息渠道不一定改变执行端，接入执行工具也不会自动确定验收责任。
-->

---
layout: explain
class: lesson-page
title: "Multica 把团队记录和执行机连接起来"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# Multica 把团队记录和执行机连接起来

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-architecture.png" alt="Multica 多种客户端接入同一服务，服务连接数据库，并经守护进程调用开发工具。" /><figcaption>官网截图 · <a href="https://multica.ai/docs/developers/architecture" target="_blank" rel="noopener">Multica · Project architecture</a></figcaption></figure>
<aside><p><b>从上向下看</b>网页、桌面、手机和 CLI 访问同一服务。服务在数据库里保存协作记录。</p><p><b>再看底部</b>执行机上的守护进程领取任务，调用已安装的开发工具并回报进度。</p></aside>
</div>

<!--
沿图读一遍，可以同时定位三个维度。上方是入口，中间的 API 和数据库保存团队共享的状态，底部执行机上的守护进程负责启动工具。守护进程是持续在线、等待领取工作的后台程序。

前端关掉后，团队仍能查看工单记录。真正执行任务还需要有合适的执行机在线。团队协作平台和托管执行环境分别解决了两个问题。
-->

---
layout: explain
class: lesson-page folio process
title: "Paperclip 把责任和审批放进任务流"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# Paperclip 把责任和审批放进任务流

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/paperclip-pillars.png" alt="Paperclip 官方能力图将任务管理、组织关系、能力维护和运行支持分开。" /><figcaption>原图 · <a href="https://github.com/paperclipai/paperclip" target="_blank" rel="noopener">Paperclip</a> · <a href="https://docs.paperclip.ing/guides/power/execution-policy/" target="_blank" rel="noopener">Paperclip 评审策略</a></figcaption></figure>
<aside><p><b>谁可以接单</b>角色、汇报关系和预算约束可执行的工作。</p><p><b>谁能确认完成</b>工单可以配置评审与批准阶段。评审人能要求修改，批准人决定是否通过。</p></aside>
</div>

<!--
工单记录回答进展在哪里。团队扩大后，还要明确谁有权把工单改成完成。Paperclip 把任务管理与组织关系连接起来，并可在工单上配置评审、批准或两者。

组织关系、预算和评审策略各有职责。预算限制投入，评审判断质量，批准记录责任人的决定。具体启用哪些阶段要看团队配置。这些决定可以由平台保存，执行端仍可独立选择。

资料　[Paperclip 预算](https://docs.paperclip.ing/guides/day-to-day/costs/)
-->

---
layout: explain
class: lesson-page folio process
title: "软件工厂如何接单与派工"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 软件工厂如何接单与派工

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/openai-performance-factory-architecture.png" alt="任务服务保存进度，调度循环分派到云端执行，外部事件唤醒等待中的工作。" /><figcaption>原图 · <a href="https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/#the-performance-factory-systems-four-parts" target="_blank" rel="noopener">OpenAI · Performance Factory</a></figcaption></figure>
<aside><p><b>一次运行结束后</b>任务服务保存状态，调度器把就绪工作交给执行端。</p><p><b>新任务到来时</b>同一套规则能接收后续事项，按外部反馈继续推进，遇到例外再找人。</p></aside>
</div>

<!--
图左侧是工作来源，中间是任务服务和调度器，右侧是一批可独立启动的执行环境。下方的订阅机制能在外部结果到达后唤醒等待中的任务。一次运行退出，工作仍然有记录可供接续。

本课把软件工厂放在整套研发流程上理解。它组合工作来源、处理规则、执行资源、检查和交接。图中重点是调度架构。验收规则和最终放行责任还要结合具体流程确认。

一个 CLI 可以是工厂调用的工具，App 可以供人处理例外，云环境可以承载其中一次执行。三者完全可以同时出现。

资料　[Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->

---
layout: explain
class: lesson-page
title: "按同一组问题比较产品"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 按同一组问题比较产品

::default::

<AgentForms table="products" />

<!--
按行读，能看到一种部署怎样把入口、执行和编排接起来。按列读，才知道一个新工具会替换掉原来的什么。表中列的是产品支持的配置，具体版本和启用条件要分开确认。

OpenHands 的 Agent Canvas 提供浏览器入口，Agent Server 或接入的命令行工具负责执行，后端的工作区限定文件和进程范围。自动化服务还能把相同的执行能力接到事件上。后面再看何时值得把这些工序连起来。

人的委托范围还没有出现在表里。相同的产品组合，既能让人逐轮调整，也能按预先定义的条件持续处理工作。

资料　[OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [本地定时任务](https://learn.chatgpt.com/docs/automations?surface=app) · [OpenAI · Codex Cloud](https://learn.chatgpt.com/docs/cloud) · [Orca 编排模型](https://orca.dev/docs/cli/orchestration#core-model) · [Multica · Project architecture](https://multica.ai/docs/developers/architecture) · [OpenHands · Agent Canvas](https://docs.openhands.dev/openhands/usage/agent-canvas/architecture)
-->

---
layout: explain
class: course-section
title: "从逐轮协作到持续委托"
---

::header::

<p class="course-topic">第 02 节</p>

# 从逐轮协作到持续委托

<p class="course-lead">人每次交给系统的，是一轮修改、一项任务，还是一类工作？</p>

<AgentForms section="change" />

<!--
技术变化有好几条线。终端到手机改变人从哪里接入，本地到云端改变工具在哪里执行，多开会话改变同时处理多少事。本节单独追踪人一次授权系统持续推进到哪里。
-->

---
layout: explain
class: lesson-page
title: "人一次把多少工作交给系统"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 人一次把多少工作交给系统

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>委托范围</th><th>人事先说清什么</th><th>系统推进到哪里</th></tr></thead>
<tbody>
<tr><td>逐轮协作</td><td>本轮目标、可改范围和要看的结果。</td><td>完成一轮修改或分析，等人判断下一步。</td></tr>
<tr><td>单项委托</td><td>一项任务的目标、完成条件和停止条件。</td><td>自主推进多个步骤，交回候选结果或待决问题。</td></tr>
<tr><td>持续委托</td><td>一类工作的准入、分流、验收和例外规则。</td><td>按规则接收后续事项，每项都有独立的处理结果。</td></tr>
</tbody>
</table>
<p class="delivery-take">判断依据是每次都需要人重新下达什么指令。一个团队可以同时保留三种方式。</p>
</div>

<!--
逐轮协作时，人根据中间结果不断修正方向。一轮内可以有很多工具调用。单项委托时，人把任务的终点说清楚，系统负责安排中间步骤。持续委托时，人预先规定哪些新事项可以进入，之后不必逐项重新下令。

这三个范围是为了比较人的介入方式。交出一类工作也可以保留每次合入的批准权。运行时长、会话数量和使用哪一种界面都不能单独决定委托范围。
-->

---
layout: explain
class: lesson-page
title: "并行增加同时开工的数量"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 并行增加同时开工的数量

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-parallel-worktrees.jpg" alt="Orca 的创建工作树窗口把运行主机、代码基线与 Agent 分别列出。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener">Git worktree</a></figcaption></figure>
<aside><p><b>一个人可以同时盯多项</b>独立工作树让不同会话分别修改文件，人仍可逐项决定下一轮。</p><p><b>一项委托也可以串行完成</b>当步骤有依赖，按顺序执行更容易核对前置结果。</p></aside>
</div>

<!--
从一条会话开到多条会话，人的工作可能从打字变成频繁切换和集成。并行度增加，人在每条线上做决定的频率未必降低。只有把目标、边界和检查条件交给执行者，才有机会减少逐轮干预。

能否并行取决于改动之间的依赖，以及评审者能否及时接收结果。能否异步取决于人离开后，执行者是否仍有条件往下走。
-->

---
layout: explain
class: lesson-page
title: "执行位置和启动方式可以交叉选择"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 执行位置和启动方式可以交叉选择

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>代码执行位置</th><th>由人逐项发起</th><th>由预设规则发起</th></tr></thead>
<tbody>
<tr><td>当前开发机</td><td>人从 CLI 或 App 发起工作，使用当前目录。</td><td>桌面定时任务在本地目录或工作树执行，依赖本机和应用在线。</td></tr>
<tr><td>团队自管主机</td><td>人从客户端发起任务，由团队的执行机领取。</td><td>团队的调度服务按事件派工，在线的执行机按队列领取。</td></tr>
<tr><td>服务商托管环境</td><td>人向 Codex Cloud 提交一项任务，稍后查看结果。</td><td>Claude Code 云端计划任务可按时间或外部事件启动。</td></tr>
</tbody>
</table>
<p class="delivery-take">异步意味着人可以稍后接手。开发机关机后还能否继续，要看执行端和依赖服务是否仍然可用。</p>
</div>

<!--
横着看，同一位置既能由人点击启动，也能按规则启动。竖着看，人工委托既可留在本机，也可交到云端。中间一行的事件派工需要另行接通调度服务。

定时任务可以在一个本地目录里反复运行。反过来，云端也可以只接受一次人工请求，执行结束后就停止。这两种交叉关系说明，执行位置与系统能接手多少工作需要分别判断。

触发方式描述谁启动本次运行。启动后能推进多远，还取决于完成条件和等待期间保存的状态。

资料　[Codex CLI](https://developers.openai.com/codex/cli/) · [本地定时任务](https://learn.chatgpt.com/docs/automations?surface=app) · [Multica · Project architecture](https://multica.ai/docs/developers/architecture) · [OpenAI · Codex Cloud](https://learn.chatgpt.com/docs/cloud) · [Claude Code 云端计划任务](https://code.claude.com/docs/en/routines)
-->

---
layout: explain
class: lesson-page
title: "持续跟进依靠保存进度和按需唤醒"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 持续跟进依靠保存进度和按需唤醒

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/anthropic-always-on-agent-cycle.gif" alt="定时器或收件箱唤醒一次运行，运行读取已有记忆与权限，经发件箱向用户回报。" /><figcaption>原图 · <a href="https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together" target="_blank" rel="noopener">William Hu / Anthropic · Building always-on agents</a></figcaption></figure>
<aside><p><b>运行可以结束</b>把进展、等待的条件和需要人决定的事项留在会话之外。</p><p><b>委托仍然有效</b>新的消息或定时器唤醒运行，读取记录后再判断要做什么。</p></aside>
</div>

<!--
图中间的一次运行有起点和终点。左侧收件箱和定时器负责在适当的时刻重新启动，右侧发件箱把结果交还给人。人与系统的委托关系可以比任何一个进程都长。

这里还要区分两种范围。等一个检查返回再唤醒，仍然可以只服务于一项任务。只有规则允许接收后续新事项，才进入持续委托。
-->

---
layout: explain
class: lesson-page
title: "从自动触发到软件工厂，还差哪些连接"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 从自动触发到软件工厂，还差哪些连接

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>自动化范围</th><th>系统已经接手的工作</th><th>接到下一步需要什么</th></tr></thead>
<tbody>
<tr><td>触发一次运行</td><td>定时器或事件按规则启动一个 Agent。</td><td>记录处理对象、运行结果和失败原因，避免重复处理。</td></tr>
<tr><td>连接多道工序</td><td>OpenHands 可将工单分流、生成变更和评审接成工序。</td><td>明确检查门槛、退回位置、重试上限和人工接手人。</td></tr>
<tr><td>持续处理一类工作</td><td>Vercel 的 AI SDK Factory 按工单类型分流，最后由人合入。</td><td>维护准入与验收规则，跟踪例外和交付后的反馈。</td></tr>
</tbody>
</table>
<p class="delivery-take">一条定时规则也能构成持续委托。软件工厂还要协调多道工序，对每项工作的交付负责。</p>
</div>

<!--
以组件职责看 OpenHands，Agent Canvas 负责展示会话和自动化，Agent Server 或已连接的 CLI 执行工具，工作区提供运行环境。其软件工厂配置可以组合工单分流、从工单生成变更和评审等工序。

一条自动化可以长期接单，却只承担一道工序。要把多道工序接成系统，上一道必须交出足以供下一道判断的结果。若不能可靠地识别该重做、等待还是交给人，就应当在这里保留人工交接。

下一节从这些依赖反推团队先要建设什么。

资料　[OpenHands · Agent Canvas](https://docs.openhands.dev/openhands/usage/agent-canvas/architecture) · [OpenHands · Software Factory](https://github.com/OpenHands/extensions/blob/main/skills/software-factory/SKILL.md) · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->

---
layout: explain
class: course-section
title: "按工作条件选型与建设"
---

::header::

<p class="course-topic">第 03 节</p>

# 按工作条件选型与建设

<p class="course-lead">先看人还在哪些环节反复介入，再决定怎么选、怎么接、需要自己建什么。</p>

<AgentForms section="adoption" />

<!--
按委托范围选工作方式，按架构维度补缺失能力。仍在探索方向时，保留便于人接手的入口。需要离开会话时，先补执行环境和验收依据。需要接收后续工作时，再补事件和恢复规则。
-->

---
layout: explain
class: lesson-page folio process
title: "方向还在变，缩短反馈周期"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 方向还在变，缩短反馈周期

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/fowler-harness-overview.png" alt="项目指引在行动前提供信息，检查与观察在行动后返回反馈，开发者维护两者。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback" target="_blank" rel="noopener">Birgitta Böckeler · Harness engineering</a></figcaption></figure>
<aside><p><b>把入口放在手边</b>常读代码就保留编辑器，依赖脚本就保留终端。</p><p><b>仓库先补两项</b>把约束写进版本库，给常用检查提供稳定命令和可读的失败信息。</p></aside>
</div>

<!--
这张图在第二课解释过项目 Harness。现在用它判断建设顺序。上方的指引让 Agent 在动手前找到边界，下方的检查让它在改动后知道哪些地方仍需修正。

核验时从干净检出的代码开始，确认准备依赖、运行检查和读取错误都能按仓库说明完成。检查必须能指出失败位置和原因。若仍然每次都要开发者口头补充同一条规则，优先把它写进项目。

资料　[Codex CLI](https://developers.openai.com/codex/cli/) · [Anthropic · Claude Code for VS Code](https://code.claude.com/docs/en/vs-code)
-->

---
layout: explain
class: lesson-page
title: "同时改多处，先隔离工作区，再安排集成"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 同时改多处，先隔离工作区，再安排集成

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/codex-worktree-handoff.png" alt="工作树中的分支可以交回本地工作区，交接时需要确认分支和接收目录。" /><figcaption>官网截图 · <a href="https://learn.chatgpt.com/docs/environments/git-worktrees" target="_blank" rel="noopener">OpenAI · Git worktrees</a> · <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener">Git worktree</a></figcaption></figure>
<aside><p><b>写入可能互相覆盖</b>工作台为每项改动保留独立目录、分支和基线。端口、缓存和测试数据另行隔离。</p><p><b>集成时重新验证</b>确定合入顺序。前一项改变了基线，后一项要在合并后的版本上重跑相关检查。</p></aside>
</div>

<!--
Git 工作树把工作目录分开，仍然共享仓库历史。独立目录不会自动隔离进程、数据库或外部服务。并行执行前要确认哪些资源只读共享，哪些需要单独分配，任务结束时由谁回收。

工作台可以帮人查看差异与转交分支。集成判断还要看改动是否依赖同一接口。若隔离后仍频繁互相覆盖，或者结果总在等待同一位评审者，缩小同时开工的范围更合适。
-->

---
layout: explain
class: lesson-page folio vertical
title: "脱离开发机运行，先确认环境能否重建"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 脱离开发机运行，先确认环境能否重建

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/cursor-hosting-decision.png" alt="Cursor 的部署决策图依次检查代码位置、内网服务和特殊运行资源，再选择自管或托管环境。" /><figcaption>原图 · <a href="https://cursor.com/blog/self-hosted-machines" target="_blank" rel="noopener">Cursor · Self-Hosted Machines</a> · <a href="https://learn.chatgpt.com/docs/cloud" target="_blank" rel="noopener">OpenAI · Codex Cloud</a></figcaption></figure>
<aside><p><b>需要自管的条件</b>代码存放位置受限、依赖内部服务，或需要特定系统与硬件。</p><p><b>选择托管的前提</b>仓库、依赖和必要服务都可到达，能从指定版本重新准备环境并保存产物。</p></aside>
</div>

<!--
从上往下读这张决策图。先确认代码和工具执行允许发生在哪里，再核对依赖的网络、系统与硬件。若托管服务符合要求，可以减少执行机运维。若选择自管，团队要承担镜像、容量、更新和故障恢复。

验证方式是用全新环境按固定版本准备项目，运行同一组检查，确认日志、差异和测试报告可以在环境销毁后取回。任务依赖的本机文件、临时凭证和未提交改动都需要单独处理。
-->

---
layout: explain
class: lesson-page
title: "选择常驻助手，先约定它能跟进到哪里"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 选择常驻助手，先约定它能跟进到哪里

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>要约定的内容</th><th>团队需要配置什么</th><th>如何确认约定有效</th></tr></thead>
<tbody>
<tr><td>消息与身份</td><td>接入指定渠道，保留委托人、所属项目和回报对象。</td><td>能追溯原始请求，结果只回到获准接收的范围。</td></tr>
<tr><td>工具与执行端</td><td>区分读取、修改和对外操作，指定允许使用的环境。</td><td>执行端离线或缺少授权时，任务明确暂停并说明原因。</td></tr>
<tr><td>回报与终止</td><td>约定进度更新、待决事项、超时和取消后的处理方式。</td><td>能找到最后状态。委托撤回后不会继续发起新动作。</td></tr>
</tbody>
</table>
<p class="delivery-take">只需换设备操作时，远程入口就够用。需要有人跨对话追踪目标时，再接入常驻助手。</p>
</div>

<!--
消息渠道决定谁能把工作送进来，助手承担跟进，执行工具承担实际动作。三者可能来自不同产品，因此要把发起人、可调用的执行端和负责回报的对象关联起来。

团队需要能识别任务还在运行、等待批准、缺少资源或已经取消。主动提醒也要有明确条件，避免重复通知掩盖真正需要人决定的事项。

资料　[OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [OpenAI · ChatGPT dots](https://learn.chatgpt.com/docs/dots) · [Grok Bot](https://docs.grok.com/grok-bot/faq)
-->

---
layout: explain
class: lesson-page folio process
title: "跨人交接，把工单、运行和版本对齐"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 跨人交接，把工单、运行和版本对齐

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-issue.webp" alt="Multica 工单在同一界面展示活动、负责人和关联的拉取请求。" /><figcaption>原图 · <a href="https://github.com/multica-ai/multica" target="_blank" rel="noopener">Multica</a> · <a href="https://multica.ai/docs/github-integration" target="_blank" rel="noopener">Multica 与 GitHub</a></figcaption></figure>
<aside><p><b>工单保存目标和责任</b>记录负责人、完成条件和当前等待谁处理。</p><p><b>运行留下版本和证据</b>把运行记录、拉取请求和检查结果关联到同一工单。重新提交后更新对应版本。</p></aside>
</div>

<!--
一项工单可能经过多次运行，一次运行也可能留下多个提交。工单回答要解决什么，运行记录回答做过什么，提交标识回答目前究竟在检查哪份代码。

核对交接是否可靠，可以从工单找到候选版本和该版本的检查结果，也能从拉取请求回到工单和责任人。若团队已有工单与评审系统，优先接通这几条关联，减少重复维护状态。
-->

---
layout: explain
class: lesson-page folio vertical
title: "持续接单，先让中断和重复投递有去向"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 持续接单，先让中断和重复投递有去向

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-event-inbox.png" alt="事件先进入持久收件箱，重复投递被识别，工作进程读取待处理项并在运行结束后登记完成。" /><figcaption>原图 · <a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">William Hu / Anthropic · Event inbox</a></figcaption></figure>
<aside><p><b>接单时</b>保存事件标识、关联任务和处理状态。重复通知先查原记录。</p><p><b>恢复时</b>对照已产生的结果，再决定续跑、重试或转人工。超过限额要停下来。</p></aside>
</div>

<!--
图上的收件箱把收到事件和执行工作分开。先留下可查的记录，再唤醒执行端。重复投递可以通过事件标识识别。相同工单的后续新事件则应跟进原有工作，不能一概丢弃。

如果外部操作已经成功而本地状态还没来得及写回，只看收件箱可能再次执行同一个操作。恢复前要核对外部结果，无法判定时交给人。上线前应核验重复通知、工作进程中断和迟到结果三种情况。
-->

---
layout: explain
class: lesson-page
title: "采用现成工具、接入已有系统，还是自建"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 采用现成工具、接入已有系统，还是自建

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>选择</th><th>适用条件</th><th>长期由团队维护什么</th></tr></thead>
<tbody>
<tr><td>采用现成工具</td><td>缺少合适的入口或运行资源，已有流程能接收输出。</td><td>项目指引、环境配置、权限和验收方式。</td></tr>
<tr><td>接入已有系统</td><td>多个工具各自能用，任务和结果还需要人来回搬运。</td><td>标识关联、状态同步、失败恢复和接口变化。</td></tr>
<tr><td>自建部分工序</td><td>工作反复出现，专有分流或验收逻辑已有稳定依据。</td><td>规则、调度与值守。还要有人处理误判和规则变更。</td></tr>
</tbody>
</table>
<p class="delivery-take">先看反复消耗人力的环节。接入后若等待和返工没有减少，就重新检查交接方式。</p>
</div>

<!--
三种选择可以组合。工作台和执行环境可以直接采用，工单沿用已有系统，只为缺失的判断规则编写自有工序。OpenHands 提供可选的自动化工序，Vercel 则公开了围绕自身项目维护的流程。

决策时同时计算接入和日常维护。如果新的平台只是增加一个要同步状态的地方，现有记录仍然可能是更合适的协作入口。

资料　[OpenHands · Software Factory](https://github.com/OpenHands/extensions/blob/main/skills/software-factory/SKILL.md) · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->

---
layout: explain
class: course-section
title: "三种委托方式的工作流"
---

::header::

<p class="course-topic">第 04 节</p>

# 三种委托方式的工作流

<p class="course-lead">沿着工作从哪里开始、由谁继续、最后交给谁，看人的职责怎样变化。</p>

<AgentForms section="workflow" />

<!--
下面只用委托范围划分工作流。一个人可以在同一款 App 里采用三种方式。先看每轮要做的决定，再看怎样把一项工作交完整，最后看新事项怎样按规则持续进入系统。
-->

---
layout: explain
class: lesson-page
title: "逐轮协作，人在看到差异后决定下一步"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 逐轮协作，人在看到差异后决定下一步

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-inline-review.jpg" alt="开发者能在代码差异上定位到具体行，并把修改意见交回当前会话。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · <a href="https://learn.chatgpt.com/docs/code-review?surface=app" target="_blank" rel="noopener">OpenAI · Code review</a></figcaption></figure>
<aside><p><b>开始和推进</b>人给出当前目标。Agent 读代码、修改、运行检查并展示差异。</p><p><b>接手和结束</b>人结合差异与检查结果，选择补充要求、接手编辑或接受本轮修改。</p></aside>
</div>

<!--
人在这里保留方向判断。最有用的反馈是能定位到某段修改的差异和能解释行为的检查结果。批注和代码放在一起，下一轮就能沿用同一上下文。

如果目标随着中间结果变化，保持短回合可以减少走偏后的返工。等到后续步骤和验收依据都清楚，再考虑一次交出整项任务。
-->

---
layout: explain
class: lesson-page
title: "单项委托，先约定交回什么"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 单项委托，先约定交回什么

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/github-copilot-assign.png" alt="GitHub 的工单指派窗口把已有描述、补充说明、目标仓库与 Agent 选择放在一起。" /><figcaption>原图 · <a href="https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github" target="_blank" rel="noopener">GitHub · Copilot cloud agent</a></figcaption></figure>
<aside><p><b>人交出一项有终点的工作</b>工单写清目标、允许修改的范围、基线、完成条件和需要暂停的问题。</p><p><b>执行端接手</b>读取任务，在指定环境中实施并检查。完成时提交差异、版本和验证记录。</p></aside>
</div>

<!--
从工单发起时，说明和讨论可以成为 Agent 的输入。这里用 PR 表示拉取请求，它把候选修改送入代码评审。团队需要提前确定是交回调查结论、可评审的代码，还是已经满足特定条件的变更。

执行可以跨越多个回合。遇到范围变化、关键资料缺失或授权不足时，执行端带着已确认的部分和待决问题回报。人可以在另一个入口作决定。
-->

---
layout: explain
class: lesson-page folio process
title: "单项委托，验收时从结果追到证据"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 单项委托，验收时从结果追到证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-run.webp" alt="Multica 的运行详情将工具操作、命令和检查记录放在同一条时间线上。" /><figcaption>原图 · <a href="https://github.com/multica-ai/multica" target="_blank" rel="noopener">Multica</a> · <a href="https://docs.paperclip.ing/guides/power/execution-policy/" target="_blank" rel="noopener">Paperclip 评审策略</a></figcaption></figure>
<aside><p><b>先核对版本</b>从工单进入当前变更，核对检查针对的是哪次提交。需要解释失败时再展开运行记录。</p><p><b>再作决定</b>符合条件就验收。证据不足就退回同一任务，保留原因并要求新版本重新验证。</p></aside>
</div>

<!--
运行状态说明执行是否结束。验收还需要把目标、差异和检查结果对到同一份代码。日志能解释发生了什么，验收依据来自事先约定的行为与检查。

退回时不需要重新建立一项工作。保留任务身份，补充未通过的条件，记录新的尝试。换了提交以后，旧结果只能说明旧版本。涉及合入和发布时，继续遵循各自的授权规则。
-->

---
layout: explain
class: lesson-page
title: "持续委托，系统按规则接单和分流"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 持续委托，系统按规则接单和分流

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/vercel-ai-sdk-factory.png" alt="Vercel 的工厂按工单类型分流，分别经过实现、验证和返修，多条路径汇合到人工合入节点。" /><figcaption>原图 · <a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">Vercel · AI SDK Factory</a></figcaption></figure>
<aside><p><b>看左侧和中间</b>新工单触发分类。各条路径有自己的检查条件，评审意见可以把改动退回实现。</p><p><b>看右侧</b>多条路径在人工合入处汇合。团队维护规则，并保留关键决定。</p></aside>
</div>

<!--
这是 Vercel 公开的 AI SDK Factory 流程原图。左侧由人提交工单，分类之后，不同工序根据工作性质决定需要哪些前置判断。中间回线表示评审反馈可以驱动修订。右侧黑色节点明确由人决定合入，后面还可以接续版本回移。

持续委托的变化在于，人不必为每项工作重新安排同一组步骤。每项工作仍有独立结果，系统也可以在某个节点等待人的判断。这里展示的是一套已公布的工作流程，其他团队需要根据自身验证能力决定保留哪些节点。
-->

---
layout: explain
class: lesson-page
title: "检查、审批和合入是三个决定"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 检查、审批和合入是三个决定

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/github-workflow-approval.png" alt="GitHub 页面同时显示变更已通过评审、工作流等待批准，以及分支冲突检查状态。" /><figcaption>原图 · <a href="https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github" target="_blank" rel="noopener">GitHub · Copilot cloud agent</a></figcaption></figure>
<aside><p><b>读懂等待原因</b>代码已获评审通过，仍可能有工作流等待授权。分支没有冲突也只说明可合并性。</p><p><b>把决定交给对应的人</b>缺少执行授权就等待批准。检查失败就退回修订。条件齐备后再按规则合入。</p></aside>
</div>

<!--
图中绿色的评审状态与黄色的等待状态可以同时出现。允许某次工作流启动，只代表它可以开始运行。检查成功、代码评审通过和允许合入是分别记录的决定。

系统应当把当前版本、阻塞原因和需要作出的决定一起交给对应负责人。已知且可纠正的失败可以有限次重试。目标冲突、权限不足或结果不明时，由人决定是否继续。
-->

---
layout: explain
class: lesson-page
title: "工厂参与得更多，能证明什么"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 工厂参与得更多，能证明什么

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/vercel-factory-pull-requests.png" alt="按周统计合入主分支的拉取请求中由工厂创建的比例，图上标注一周为 35%。" /><figcaption>原图 · <a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">Vercel · AI SDK Factory</a></figcaption></figure>
<aside><p><b>先看分母</b>分母是这一周合入主分支的全部 PR。标注的 35% 是其中由工厂创建的占比。</p><p><b>再看证据边界</b>它能反映工厂参与了多少合入工作。判断交付是否改善，还要看等待、返工和缺陷。</p></aside>
</div>

<!--
这张图衡量一个仓库中已经合入的改动来自哪里。分子是其中由工厂创建的 PR，分母是同一周合入主分支的全部 PR。这个比例无法回答工厂发出的 PR 有多少被接受，也不能直接换算成节省的人力。

曲线覆盖有限时期，后面也有回落。判断团队是否应该扩大委托，可以在同类工作、相近风险和一致观察窗口下，同时比较人工介入时间、评审等待、返工和交付后的问题。单个项目的比例不足以推断行业采用速度。
-->

---
layout: explain
class: lesson-page
title: "按委托范围选择建设项和工作流"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 按委托范围选择建设项和工作流

::default::

<AgentForms table="delegation" />

<!--
第一列只按委托范围比较。横读一行，从工作条件走到建设重点和人下一次接手的位置。每个单元格都可跳转。入口和执行环境随团队约束组合，三行都可以用终端、App 或远程入口，也都能按需并行。

当方向开始变化，单项任务可以退回逐轮协作。持续处理遇到规则之外的事项，可以保留已有记录，转成单项委托。缩小委托范围是处理不确定性的一种正常方式。
-->

---
layout: explain
class: lesson-page
title: "入口、执行和编排各自怎样演进"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 入口、执行和编排各自怎样演进

::default::

<div class="delivery-page">
<table class="delivery-table three">
<thead><tr><th>变化方向</th><th>已有能力</th><th>下一步取决于什么</th></tr></thead>
<tbody>
<tr><td>入口跨设备接续</td><td>人可以从手机接回原会话，常驻助手可以把待决问题送回来。</td><td>身份、会话和版本能否跨工具关联，让人换了入口也能继续判断。</td></tr>
<tr><td>执行脱离开发机</td><td>自管主机或托管环境独立完成工作，人稍后接收结果。</td><td>环境能否重建、结果能否复验，决定了哪些任务可以异步交回。</td></tr>
<tr><td>编排从单项到持续</td><td>规则接收新事项，调度器保存进度，收到反馈后继续推进。</td><td>分流和验收是否稳定、出错能否恢复，决定了哪些工序可以持续运行。</td></tr>
</tbody>
</table>
<p class="delivery-take">人可以把一轮修改、一项任务或一类工作交给系统。方向不清或规则失效时，仍能回到逐轮协作。</p>
</div>

<!--
三条变化可以独立发生。跨设备接续降低人回来做决定的成本，独立环境让人不必守在开发机旁，保存进度与按规则分派则减少反复安排同类工作的负担。

最初人反复说明下一步，后来人可以只定义任务的终点，再往后还能把同一类工作的判断条件交给系统。入口、执行环境和编排能力各有自己的变化速度。

能够稳定验证、恢复和交接的部分，才有条件扩大委托。目标仍在变化、错误代价高或反馈来得很晚的部分，保留直接协作依然合理。团队可以在同一套研发系统中长期使用三种方式。

回到前四课，模型和工具让行动成为可能，项目 Harness 和规格让结果可判断，编排使工作可以接续。选型的依据是团队愿意交出的那部分判断，以及支撑它的工程条件。

资料　[OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [OpenAI · Codex Cloud](https://learn.chatgpt.com/docs/cloud) · [William Hu / Anthropic · Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together) · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->
