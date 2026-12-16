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
layout: explain
class: course-cover
title: "Agent 的演进与选型"
---

::header::

<p class="course-topic">第 05 课</p>

# Agent 的演进与选型

::default::

<div class="cover-copy"><p>人从哪里介入？<br>系统能接手多少工作？</p><p>看入口、执行环境和任务编排。<br>人能交出一轮修改、一项任务，<br>还是一类工作？</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/lesson-05-sources/t3-code.webp" alt="T3 Code 桌面端显示多条会话和改动，手机端显示另一条会话的命令审批请求。" /><figcaption><span>左侧桌面查看改动，右侧手机审批命令。</span><a href="https://github.com/pingdotgg/t3code" target="_blank" rel="noopener">原图 · T3 Code</a></figcaption></figure>

<!--
图中桌面和手机显示不同的会话。一个入口可以查看改动，另一个入口可以处理授权。入口、执行环境和任务编排可以分别变化。沿用第四课的分工，先看代码在哪里运行、谁负责接续，再判断人交出多少决定权。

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
先拆开入口、运行与编排，再判断委托范围。第 9 至 14 页讲 ADE 工作台，第 19 页对照产品架构。第三节的第 29、30 页讲工作台选型，第四节的第 43 页按委托范围查建设重点和人的接手点。
-->

---
layout: explain
class: course-section
title: "从运行入口到 ADE 与任务编排"
---

::header::

<p class="course-topic">第 01 节</p>

# 从运行入口到 ADE 与任务编排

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
人给出一次指令，Agent 可以多次收集上下文、执行动作和核验结果。图中的绿色回路在一次运行内展开，下方连线表示人可以中途补充信息、纠正方向或打断。要跨运行继续，还须由人或系统保存进度并决定何时再次启动。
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
入口决定人能看到和补充什么。这里的执行环境指读写仓库、运行命令的位置，模型推理可以在别处。编排决定谁保存进度、派工、等待和停止。三者可独立选择，工作台和团队平台可兼有多项职责。点击左列可查看相应依据。
-->

---
layout: explain
class: lesson-page folio
title: "CLI、IDE 和 App 改变人的操作入口"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# CLI、IDE<br>和 App 改变<br>人的操作入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/claude-code-ide.jpg" alt="VS Code 左侧列出项目文件，中间打开源码，右侧 Claude Code 会话显示关联文件与读写动作。" /><figcaption>原图 · <a href="https://code.claude.com/docs/en/vs-code" target="_blank" rel="noopener">Anthropic · Claude Code for VS Code</a></figcaption></figure>
<aside><p><b>图中 · IDE</b>从左向右看文件树、源码和对话。编辑器把修改位置与 Agent 的读写动作放在一起。</p><p><b>其他入口</b>命令行（CLI）便于追踪命令输出，桌面 App 便于切换项目、会话和待审差异。</p></aside>
</div>

<!--
先按人需要查看的信息选入口。集成开发环境（IDE）把会话放在代码旁边，开发者能沿关联文件回到编辑位置。同一工具可以提供多个入口。能否看到未提交的内容、能否继承会话以及命令在哪个目录执行，都要分别确认。

资料　[Codex CLI](https://developers.openai.com/codex/cli/) · [Codex App](https://developers.openai.com/codex/app/)
-->

---
layout: explain
class: lesson-page folio vertical
title: "换到手机，代码可以留在原来的电脑上"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 换到手机，代码可以<br>留在原来的电脑上

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/codex-remote-worktree.jpg" alt="移动端的工作区选择器同时显示已连接的机器、项目和工作树。" /><figcaption>原图 · <a href="https://developers.openai.com/blog/mastering-codex-remote-for-engineering" target="_blank" rel="noopener">OpenAI · Codex Remote</a> · 另见 <a href="https://code.claude.com/docs/en/remote-control" target="_blank" rel="noopener">Claude Code Remote Control</a></figcaption></figure>
<aside><p><b>从上往下看</b>手机连到 Office 电脑，再选项目 codex-apps 和新工作树。</p><p><b>执行位置可以不变</b>手机用来发指令、看进度。命令在所选电脑的工作区执行，那台电脑须保持可用。</p></aside>
</div>

<!--
Git 工作树是同一仓库下可独立编辑的工作目录。手机提供远程入口，所选主机、仓库与工作树决定实际修改哪份代码。Claude Code Remote Control 也能从其他设备继续本机会话。若要求开发机关机后仍能执行，必须另有可独立运行的环境，并交接代码与依赖。
-->

---
layout: explain
class: lesson-page folio report
title: "云端负责协调，内网负责执行"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 云端负责协调，<br>内网负责执行

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/cursor-worker-original.png" alt="左侧云端执行推理与规划，右侧内网工作进程执行工具。中间的通道连接云端桥接服务和内网工作进程。" /><figcaption><a href="https://cursor.com/blog/self-hosted-machines" target="_blank" rel="noopener">原图 · Cursor · Self-Hosted Machines</a></figcaption></figure>
<aside><p><b>左侧云端，右侧内网</b>云端规划，内网 Worker 操作终端、文件和浏览器。工具请求和结果沿同一通道往返。</p><p><b>正文说明 · 谁先建连</b>内网 Worker 主动向外建连。图中的调用方向与建立连接的方向要分开读。</p></aside>
</div>

<!--
Cursor 正文明确由工作进程向云端发起出站 HTTPS 长连接。云端通过已建立的连接下发工具调用。即使代码在内网检出，仍须核实推理请求和工具结果中有哪些信息离开团队网络。
-->

---
layout: explain
class: lesson-page folio report
title: "ADE 如何管理多个编程 Agent"
---

::header::

<p class="course-topic">第 05 课　/　Agent Development Environment</p>

# ADE 如何管理<br>多个编程 Agent

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/herdr-tui.png" alt="Herdr 在左下列出各 Agent 的工作、空闲、阻塞和完成状态。中间是所选会话，右侧是另一个终端。" /><figcaption>官网截图 · <a href="https://herdr.dev/tui/" target="_blank" rel="noopener">Herdr TUI</a> · 另见 <a href="https://herdr.dev/tui/docs/agent-automation/" target="_blank" rel="noopener">Herdr 会话控制</a> · <a href="https://github.com/pingdotgg/t3code" target="_blank" rel="noopener">T3 Code</a></figcaption></figure>
<aside><p><b>Herdr · 查状态</b>左下依次是工作中、空闲、受阻、完成。中间看会话，右侧看服务输出。</p><ProjectionDetail source="/figures/lesson-05-sources/herdr-tui.png" :region="[0, 817, 335, 87]" alt="web-dashboard 的 Agent 处于受阻状态" /><p><b>T3 Code · 查改动</b>线程关联工作区。选用独立工作树后，可按线程核对差异和提交。</p></aside>
</div>

<!--
入口和执行位置可以分开。并行工作时，人需要从每条会话找到执行位置和对应改动。集中管理它们的开发环境称为 ADE，英文有 Agent Development Environment 和 Agentic Development Environment 两种写法。任务依赖和验收还要另定负责人。

资料　[Orca · Agent Development Environment](https://orca.dev/) · [Paseo · 工作台与工作树](https://github.com/getpaseo/paseo)
-->

---
layout: explain
class: lesson-page folio report
title: "Orca 把一次派发和任务本身分开"
---

::header::

<p class="course-topic">第 05 课　/　ADE 工作台</p>

# Orca 把一次派发<br>和任务本身分开

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-orchestration.jpg" alt="Orca 左侧列出工作区和两个执行者，右侧协调会话先后收到两条工作回报。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · 另见 <a href="https://orca.dev/docs/cli/orchestration#core-model" target="_blank" rel="noopener">Orca 编排模型</a></figcaption></figure>
<aside><p><b>图中 · 执行与汇总</b>左侧有两名执行者。右侧先收到 tax-rules 的回报，再收到 promo-tests 的回报。</p><p><b>编排文档 · 实验功能</b>Task 保留任务身份，每次派发另记一条 Dispatch。文档标明实验开关暂不可用。</p></aside>
</div>

<!--
Orca 用 Run 归集任务和消息。Task 记录目标、依赖和状态，协调者把就绪任务派到具体终端。中断后先核对外部效果和授权，再决定是否重派。图中能看到执行回报，派发次数需查编排记录。实施前须核实运行时可用且功能已启用。
-->

---
layout: explain
class: lesson-page
title: "同一条对话里，换 Agent 能带走什么？"
---

::header::

<p class="course-topic">第 05 课　/　ADE 工作台</p>

# 同一条对话里，换 Agent 能带走什么？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/portable-history.svg" alt="长对话优先交接原始请求、重要结果与近期消息，遗漏部分留有回查引用。新提示单独保留。原始工具状态、历史附件和推理轨迹不随历史复制。" /><figcaption><a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/portable-handoffs.md" target="_blank" rel="noopener">AI4SE 教案图 · T3 Code · Context in portable handoffs</a></figcaption></figure>
<aside><p><b>上 → 下 · 历史筛选</b>短对话可完整转交。长对话按预算选取历史，接手方能通过引用回查未选入的消息。</p><p><b>课程补充 · 交接前</b>先确认跨提供方授权，再核对项目规则、当前提交、未提交改动和后台操作的实际状态。</p></aside>
</div>

<!--
换模型、换 Agent 和迁移主机分别判断。图中预算是 T3 Code 初始历史额度，导入历史还有 64,000 字节的上限。新请求本身超窗要另行处理。工具调用状态未复制时，后台任务可能仍在运行，先核对原主机及外部效果。

资料　[T3 Code · 上下文交接](https://github.com/pingdotgg/t3code/blob/main/docs/user/portable-handoffs.md) · [T3 Code · 线程迁移](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-migration.md) · [Paseo · 同一聊天的历史与交接](https://github.com/getpaseo/paseo/pull/11410)
-->

---
layout: explain
class: lesson-page
title: "三款 ADE 的八项能力对照"
---

::header::

<p class="course-topic">第 05 课　/　ADE 工作台</p>

# 三款 ADE 的八项能力对照

::default::

<div class="delivery-page concise">
<table class="delivery-table ade-matrix">
<thead><tr><th scope="col">核对项</th><th scope="col">T3 Code</th><th scope="col">Orca</th><th scope="col">Paseo</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-cpu" aria-hidden="true"></i>Agent 与模型</th><td>Claude Code、Codex 等</td><td>Claude、Codex、Cursor 等</td><td>Codex、Copilot、Pi 等</td></tr>
<tr><th scope="row"><i class="i-ph-arrows-left-right" aria-hidden="true"></i>对话中换 Agent</th><td>按上下文容量选取历史</td><td>当前回复结束后切换</td><td>保留聊天标识，截取近期历史</td></tr>
<tr><th scope="row"><i class="i-ph-device-mobile" aria-hidden="true"></i>移动端接续</th><td>连接同一服务，查看或审批</td><td>配对看进度与差异（测试版）</td><td>直连主机或经中继</td></tr>
<tr><th scope="row"><i class="i-ph-clock-counter-clockwise" aria-hidden="true"></i>历史与恢复</th><td>V1 → V2 保留消息，重建会话</td><td>重启后按设置恢复</td><td>主机存历史，迁移另查</td></tr>
<tr><th scope="row"><i class="i-ph-users-three" aria-hidden="true"></i>跨 Agent 协作</th><td>可跨提供方委派子任务</td><td>依赖派工开关暂不可用</td><td>按标识通信、汇总结果</td></tr>
<tr><th scope="row"><i class="i-ph-timer" aria-hidden="true"></i>自动调度</th><td>定时或外部事件触发</td><td>定时启动前可先查条件</td><td>定时新建 Agent，心跳续聊</td></tr>
<tr><th scope="row"><i class="i-ph-git-branch" aria-hidden="true"></i>并行与隔离</th><td>原目录或独立工作树</td><td>复用或新建工作树</td><td>可按改动分配工作树</td></tr>
<tr><th scope="row"><i class="i-ph-git-diff" aria-hidden="true"></i>界面与审阅</th><td>按轮次或分支看差异</td><td>桌面审阅，手机查看</td><td>分窗对照，发起拉取请求</td></tr>
</tbody>
</table>
<p class="delivery-take">可用模型和功能取决于版本、主机与账号。比较恢复能力时，分别核对升级、重启和换主机。</p>
</div>

<!--
切换依据为 Orca 1.4.304 和 Paseo 0.19.0。Orca 须安装目标 Agent。Paseo 需两端支持，按条数与字符上限传递近期历史。定时计划新建 Agent。T3 Code 可在线程内换模型，跨提供方委派由工作台处理。V1 迁至 V2 后，续聊时新建底层会话。

资料　[T3 Code · 客户端与审阅](https://github.com/pingdotgg/t3code) · [T3 Code · 上下文交接](https://github.com/pingdotgg/t3code/blob/main/docs/user/portable-handoffs.md) · [T3 Code · 线程迁移](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-migration.md) · [T3 Code · 子任务委派](https://github.com/pingdotgg/t3code/blob/main/docs/user/subagents.md) · [T3 Code · 定时与事件触发](https://github.com/pingdotgg/t3code/blob/main/docs/user/project-settings.md) · [T3 Code · 开发环境与线程](https://github.com/pingdotgg/t3code/blob/main/docs/user/README.md) · [Orca · 聊天模式与重启恢复](https://orca.dev/docs/agents/native-chat) · [Orca · 1.4.304 版本说明](https://orca.dev/changelog/1-4-304) · [Orca · 移动端](https://orca.dev/docs/mobile) · [Orca · 实验性编排](https://orca.dev/docs/cli/orchestration) · [Orca · 定时运行](https://orca.dev/docs/cli/automations) · [Orca · 工作树](https://orca.dev/docs/model/worktrees) · [Paseo · 工作台与工作树](https://github.com/getpaseo/paseo) · [Paseo · 跨 Agent 委派](https://github.com/getpaseo/paseo/blob/main/public-docs/orchestration.md) · [Paseo · 客户端连接](https://paseo.sh/docs/connectivity) · [Paseo · 0.19.0 版本说明](https://paseo.sh/changelog) · [Paseo · 同一聊天的历史与交接](https://github.com/getpaseo/paseo/pull/11410) · [Paseo · 定时与心跳](https://paseo.sh/docs/schedules)
-->

---
layout: explain
class: lesson-page folio process
title: "另外四款 ADE，从哪里查工作进度？"
---

::header::

<p class="course-topic">第 05 课　/　ADE 工作台</p>

# 另外四款 ADE，<br>从哪里查工作进度？

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/tarobird-agent-network-zh.png" alt="TaroBird 左图为同机委派，右图为跨主机协作。实线传递任务，虚线返回结果。" /><figcaption>原图 · <a href="https://github.com/cloveric/tarobird/blob/main/README.zh-CN.md" target="_blank" rel="noopener">TaroBird · Bot 协作路径</a> · <a href="./figures/lesson-05-sources/TAROBIRD-AGPL-3.0.txt" target="_blank" rel="noopener">AGPL-3.0</a></figcaption></figure>
<aside><p><b>Herdr · 终端</b>从进程状态查到本轮输出。</p><p><b>Mira · 窗格</b>从会话找到工作目录或工作树。</p><p><b>Paradev · 分支</b>查代码差异和拉取请求。</p><p><b>TaroBird · 消息</b>左图同机，右图跨主机。沿实线查委派，沿虚线查回传。</p></aside>
</div>

<!--
Herdr 可用脚本等待状态并取得输出。Mira 指 mira.pro 的 Workbench。Superset 于 2026 年 10 月更名为 Paradev。TaroBird 原图说明消息路径，实际进度要查会话记录。跨主机时分别核对两个方向的授权，回传后再查受检版本与接手人。

资料　[Herdr · 终端控制](https://herdr.dev/tui/docs/agent-automation/) · [Paradev · 更名公告](https://paradev.com/blog/a-new-name) · [Paradev · 工作区与审阅](https://github.com/ParadevAI/Paradev/blob/main/README.md) · [Mira · 工作空间与主机](https://mira.pro/docs/concepts) · [Mira · 会话管理](https://mira.pro/docs/sessions) · [TaroBird · 多主机协作](https://github.com/cloveric/tarobird/blob/main/README.zh-CN.md)
-->

---
layout: explain
class: lesson-page
title: "从工作台接手任务，要核对哪些记录？"
---

::header::

<p class="course-topic">第 05 课　/　ADE 工作台</p>

# 从工作台接手任务，要核对哪些记录？

::default::

<AdeHandoff />

<!--
工作台能帮人找到记录。先对照第一课的实际输入、第二课的受检候选、第三课的有效规格和第四课的推进权。只恢复会话时，旧检查未必仍然适用。若要在人离开对话后继续跟进，需另行委托并指定回报对象。
-->

---
layout: explain
class: lesson-page folio report
title: "常驻助手在两次对话之间跟进工作"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 常驻助手在<br>两次对话之间<br>跟进工作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/chatgpt-dots-follow-up.png" alt="ChatGPT dots 的对话说明助手会在两次交流之间追踪进度、回报结果，需要决定时再询问用户。" /><figcaption>官网截图 · <a href="https://learn.chatgpt.com/docs/dots" target="_blank" rel="noopener">OpenAI · ChatGPT dots</a> · 另见 <a href="https://docs.grok.com/grok-bot/faq" target="_blank" rel="noopener">Grok Bot</a></figcaption></figure>
<aside><p><b>图中 · 跟进约定</b>看下方两条回复。助手追踪进度、回报结果，需要人决定时再发消息。</p><p><b>另查 · 执行位置</b>dots 可把任务交给已连接电脑上的 Codex。Grok Bot 可使用云电脑。</p></aside>
</div>

<!--
人可以在 ADE 里查进度。若要助手在两次对话间主动跟进，委托关系就得跨越对话，执行进程仍可按需启停。让 dots 使用本机须授权连接，电脑须在线，ChatGPT 应用须保持运行。还要约定可用的执行端、进度回报对象和验收责任。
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

<div class="atlas wide compact">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-architecture.png" alt="Multica 多种客户端接入同一服务，服务连接数据库，并经守护进程调用开发工具。" /><figcaption>官网截图 · <a href="https://multica.ai/docs/developers/architecture" target="_blank" rel="noopener">Multica · Project architecture</a> · <a href="https://multica.ai/docs/tasks" target="_blank" rel="noopener">运行与领取</a></figcaption></figure>
<aside><p><b>共享记录</b>网页、桌面、手机和 CLI 连接同一服务。数据库保留工单和协作记录。</p><p><b>派发与领取</b>服务将一次运行排入队列。执行机上的守护进程领取后，启动开发工具并回报进度。</p></aside>
</div>

<!--
工单状态由服务端保存，关闭客户端后仍可查询。守护进程是执行机上等待领取工作的后台程序。服务创建运行记录后，需要有匹配的执行端在线领取，工具才会启动。团队采用协作平台时，仍要另行确认谁提供执行环境。
-->

---
layout: explain
class: lesson-page folio report
title: "Paperclip 把责任和审批放进任务流"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# Paperclip 把责任<br>和审批放进任务流

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/paperclip-pillars.png" alt="Paperclip 官方能力图将任务管理、组织关系、能力维护和运行支持分开。" /><figcaption>原图 · <a href="https://github.com/paperclipai/paperclip" target="_blank" rel="noopener">Paperclip</a> · <a href="https://docs.paperclip.ing/guides/power/execution-policy/" target="_blank" rel="noopener">Paperclip 评审策略</a></figcaption></figure>
<aside><p><b>右上 · 谁可以接单</b>在组织图里按角色、权限和分工核对接单范围。</p><p><b>左上 · 谁能确认完成</b>工单可以配置评审与批准阶段。评审人能要求修改，批准人决定是否通过。</p><ProjectionDetail source="/figures/lesson-05-sources/paperclip-pillars.png" :region="[206, 715, 869, 235]" alt="任务、审批、审阅与可审计记录" /></aside>
</div>

<!--
工单记录工作进度，谁能确认完成取决于授权。Paperclip 可按配置启用评审、批准或两者。预算约束投入，评审判断质量，批准记录责任人的决定。平台可以保存这些决定，执行端仍可独立选择。

资料　[Paperclip 预算](https://docs.paperclip.ing/guides/day-to-day/costs/)
-->

---
layout: explain
class: lesson-page folio
title: "软件工厂如何接单与派工"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 软件工厂如何<br>接单与派工

::default::

<div class="atlas">
<figure><ProjectionImage :labels="['工作来源', '任务服务', '调度与订阅', '云端执行']" src="/figures/openai-performance-factory-architecture.png" alt="任务服务保存进度，调度循环分派到云端执行，外部事件唤醒等待中的工作。" /><figcaption>原图 · <a href="https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/#the-performance-factory-systems-four-parts" target="_blank" rel="noopener">OpenAI · Performance Factory</a></figcaption></figure>
<aside><p><b>中间主线 · 接单与派工</b>任务服务接收工作，调度器把就绪任务交给执行端。</p><p><b>上方回写 · 下方唤醒</b>执行端回写进度。外部事件经订阅机制唤醒等待中的任务。审批和例外交给人。</p></aside>
</div>

<!--
任务服务保留进度，调度器分派就绪任务，订阅机制在外部结果到达时唤醒等待中的工作。图中只展示调度架构。本课所说的软件工厂还要持续接收新事项，衔接检查和交接，并明确验收规则与放行责任。

资料　[Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->

---
layout: explain
class: lesson-page
title: "按入口、执行环境和任务编排比较四款产品"
---

::header::

<p class="course-topic">第 05 课　/　入口、执行与编排</p>

# 按入口、执行环境和任务编排比较四款产品

::default::

<AgentForms table="products" />

<!--
比较任务编排时，核对谁保存进度、何时派发、何时交还。表中按配置列出职责，跨运行的接续能力须另查。Orca 的实验开关暂不可用。Multica 的领取流程见第 16 页。OpenHands 由 Agent Server 或接入的 CLI 执行工具，自动化服务另管调度。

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

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">委托范围</th><th scope="col">人事先说清什么</th><th scope="col">系统推进到哪里</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-chat-circle-dots" aria-hidden="true"></i>逐轮协作</th><td>本轮目标、可改范围和预期结果</td><td>交回本轮结果，等人决定下一轮</td></tr>
<tr><th scope="row"><i class="i-ph-clipboard-text" aria-hidden="true"></i>单项委托</th><td>一项任务的目标、完成与停止条件</td><td>自主安排步骤，交回候选或待决问题</td></tr>
<tr><th scope="row"><i class="i-ph-infinity" aria-hidden="true"></i>持续委托</th><td>一类工作的准入、分流、验收和例外规则</td><td>按规则接收新事项，逐项交回结果</td></tr>
</tbody>
</table>
<p class="delivery-take">看人每次还要重新决定什么。同一团队可以并用三种方式。</p>
</div>

<!--
判定委托范围时，先找必须等人作决定的地方。人可以保留每项工作的合入批准权，同时授权系统按既定规则接收后续事项。运行时长、会话数量和操作界面都不足以区分这三种方式。
-->

---
layout: explain
class: lesson-page folio report
title: "并行增加同时开工的数量"
---

::header::

<p class="course-topic">第 05 课　/　从逐轮协作到持续委托</p>

# 并行增加同时<br>开工的数量

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-parallel-worktrees.jpg" alt="Orca 的新建工作树窗口显示项目、运行主机、创建来源和可选的 Agent。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · 另见 <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener">Git worktree</a></figcaption></figure>
<aside><p><b>图中 · 分配工作区</b>上方选择项目，运行主机为 mac-mini。下方可选创建来源和执行者，图中为 Claude Code。</p><p><b>并行条件</b>先核对基线，再用独立工作树隔离写入。人仍可逐项决定下一轮。有依赖时须等前置结果。</p></aside>
</div>

<!--
并行度取决于依赖关系、写入是否相容和评审容量。独立目录可以减少文件覆盖，合并前仍须核验组合结果。异步工作另有条件。人离开以后，执行端和依赖要持续可用，执行者也要有权继续。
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

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">执行位置</th><th scope="col">由人发起</th><th scope="col">由规则发起</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-desktop" aria-hidden="true"></i>开发机</th><td>从 CLI 或 App 在当前目录启动</td><td>定时任务要求电脑和 ChatGPT 在线</td></tr>
<tr><th scope="row"><i class="i-ph-hard-drives" aria-hidden="true"></i>自管主机</th><td>人提交任务，执行机领取</td><td>调度服务按事件派工，执行机在线领取</td></tr>
<tr><th scope="row"><i class="i-ph-cloud" aria-hidden="true"></i>托管环境</th><td>向 Codex Cloud 提交单项任务</td><td>Claude Code 可按时间、API 或事件启动</td></tr>
</tbody>
</table>
<p class="delivery-take">异步工作允许人稍后接手。开发机关机后能否继续，取决于执行端与依赖是否仍可用。</p>
</div>

<!--
第四课区分了发起方和执行位置。横向看同一主机能接收哪些请求，纵向查需要保持哪些资源在线。ChatGPT 定时处理本地 Git 项目可用原目录或新工作树，须能访问项目。自管需接通调度服务。托管环境也可只处理单项委托。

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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-05-sources/anthropic-agent-timeline.gif" alt="时间轴中每次短运行由事件唤醒。会话读取保存的状态，执行后写回，供下一次运行接续。" /><figcaption>原图 · <a href="https://claude.com/resources/articles/building-always-on-agents" target="_blank" rel="noopener">William Hu / Anthropic · Building always-on agents</a></figcaption></figure>
<aside><p><b>看上方时间轴</b>事件到达才唤醒运行，两次运行之间可以休眠。</p><p><b>看下方读写</b>启动时读回任务状态，结束前写回进度、等待条件和待决事项。</p></aside>
</div>

<!--
第四课讲收件箱怎样唤醒运行。这里沿时间轴看同一任务在等待期间留下什么。收到答复后，先找到原任务，核对版本、授权和答复是否仍适用。反复唤醒同一任务不会扩大委托范围。
-->

---
layout: explain
class: lesson-page folio
title: "从自动触发到软件工厂，还差哪些连接"
---

::header::

<p class="course-topic">第 05 课　/<br>从逐轮协作到持续委托</p>

# 从自动触发<br>到软件工厂，<br>还差哪些连接

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/vercel-factory-panel.png" alt="Vercel 的工厂面板左侧列出工单与状态，右上按版本展示复现、修复和关联的拉取请求。" /><figcaption>原图 · <a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">Vercel · AI SDK Factory</a></figcaption></figure>
<aside><p><b>左侧 · 持续接单</b>按规则接收工单。选中项标为 Done。</p><p><b>右上 · 工厂衔接工序</b>SDK 7 已合入修复，6 和 5 仍待复现。各工序要约定接手和放行条件。</p><ProjectionDetail source="/figures/lesson-05-sources/vercel-factory-panel.png" :region="[1998, 838, 428, 93]" alt="AI SDK 6 的修复仍在等待复现" /></aside>
</div>

<!--
定时或事件触发决定何时启动一次运行，持续委托还要按规则接收后续工作。图中各版本分别记录复现和修复进度。软件工厂要把多道工序接起来，核对候选和检查结果后，再决定继续、等待、返工或转交。OpenHands 由自动化服务调度、执行端运行会话。Vercel 按工单类型分流，由人决定合入。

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
class: lesson-page folio
title: "方向还在变，缩短反馈周期"
---

::header::

<p class="course-topic">第 05 课　/<br>按工作条件选型与建设</p>

# 方向还在变，<br>缩短反馈周期

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/openai-codex-cli.png" alt="Codex 终端上方列出模型与当前目录，下方列出创建 AGENTS.md、查询状态、设置权限和审查改动的命令。" /><figcaption><a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener">原文截图 · OpenAI · Codex CLI</a></figcaption></figure>
<aside><p><b>上方 · 确认工作位置</b>directory 显示工作目录。常读代码可从编辑器进入，常跑脚本可用终端。</p><p><b>下方 · 快速检查</b>/init 创建项目说明，/review 审查改动。仓库还需提供检查命令和可读的失败报告。</p></aside>
</div>

<!--
沿用第二课的 Harness 分工，项目说明提供指引，检查结果提供反馈。先在干净工作区按仓库说明准备依赖、运行检查、定位失败。若每次仍需开发者口头补充同一规则，应更新项目说明并复验检查入口。

资料　[Codex CLI](https://developers.openai.com/codex/cli/) · [Anthropic · Claude Code for VS Code](https://code.claude.com/docs/en/vs-code)
-->

---
layout: explain
class: lesson-page folio report
title: "同时改多处，先隔离工作区，再安排集成"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 同时改多处，<br>先隔离工作区，<br>再安排集成

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/codex-worktree-handoff.png" alt="工作树中的分支可以交回本地工作区，交接时需要确认分支和接收目录。" /><figcaption>官网截图 · <a href="https://learn.chatgpt.com/docs/environments/git-worktrees" target="_blank" rel="noopener">OpenAI · Git worktrees</a> · 另见 <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener">Git worktree</a></figcaption></figure>
<aside><p><b>交回本地前</b>图中先核对分支，再确认接收目录。各项改动用独立工作树，端口、缓存和测试数据另行隔离。</p><p><b>集成时重新验证</b>记录起始提交和合入顺序。前一项改变了基线，后一项要在新组合上重跑必需检查。</p></aside>
</div>

<!--
Git 工作树分隔文件目录，仍共享仓库历史。Codex 默认从指定提交开始工作，不绑定分支。图中已有分支，交回本地时要核对分支和接收目录。并行前约定共享范围、隔离方式和资源回收人。改动反复冲突或评审积压时，先减少并行量。
-->

---
layout: explain
class: lesson-page
title: "选择 ADE 前，先核对准入条件"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 选择 ADE 前，先核对准入条件

::default::

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">准入条件</th><th scope="col">核对什么</th><th scope="col">何时暂停或排除</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-hard-drives" aria-hidden="true"></i>Agent 与主机</th><td>Agent、模型权限、版本、功能开关</td><td>必需功能不可用，排除该配置</td></tr>
<tr><th scope="row"><i class="i-ph-shield-check" aria-hidden="true"></i>数据与授权</th><td>代码、会话、遥测和工具结果的去向</td><td>去向不明或超出授权，暂停接入</td></tr>
<tr><th scope="row"><i class="i-ph-key" aria-hidden="true"></i>许可与恢复</th><td>部署条款、会话、工作树和操作记录</td><td>许可待确认或恢复缺证，补证后重审</td></tr>
</tbody>
</table>
<p class="delivery-take">只给通过准入的配置评分。若要脱离开发机运行，还须验证环境能否重建。</p>
</div>

<!--
根据委托范围确定必需条件和核验人。分别记录客户端、主机和 Agent 版本及启用方式。按第 31 页验证环境重建。查主机和目标服务记录，核对执行身份、读写权限及数据保留期限。自托管也需核对外发数据。以实际恢复的记录和文件为准。

资料　[Paseo · 客户端连接](https://paseo.sh/docs/connectivity) · [T3 Code · 线程迁移](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-migration.md) · [Orca · 工作树](https://orca.dev/docs/model/worktrees)
-->

---
layout: explain
class: lesson-page
title: "怎样给 ADE 的八项能力加权评分"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 怎样给 ADE 的八项能力加权评分

::default::

<div class="delivery-page ade">
<div class="ade-score">
<div><b><Link :to="12">八项能力<small>第 12 页</small></Link></b><span>同一委托范围，统一各档判据和权重。每项打 0 至 5 分。</span></div>
<div><b>证据与缺项</b><span>记录版本、配置及实测结果。已确认不满足记 0 分，缺证时暂缓排名。</span></div>
</div>
<div class="ade-formula">
<b>百分制总分</b><strong>Σ（单项权重 × 单项得分 ÷ 5）× 100</strong>
<span>八项权重均非负，合计为 1。小幅调整权重后再比较排序。</span>
</div>
<p class="delivery-take">若排序改变，说明哪些偏好影响选择。交付成效仍看质量、用时与成本。</p>
</div>

<!--
第 12 页给出核对项，第 13 页的工具也须按相同条件取证。完全达到要求记 5 分。由同一组人按相同标准审阅难度相当的改动，记录从通知到审完的用时、操作次数和误操作，单列未收到通知、未完成和漏检。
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
<figure><ProjectionImage src="/figures/lesson-05-sources/cursor-hosting-decision.png" alt="Cursor 选型图依次询问内部执行要求、内网依赖可达性和特殊系统、硬件或磁盘需求。任一项要求自管就转向右侧，否则向下评估托管。" /><figcaption>原图 · <a href="https://cursor.com/blog/self-hosted-machines" target="_blank" rel="noopener">Cursor · Self-Hosted Machines</a> · <a href="https://learn.chatgpt.com/docs/cloud" target="_blank" rel="noopener">OpenAI · Codex Cloud</a></figcaption></figure>
<aside><p><b>按图中三个问题筛选</b>政策要求内部执行、托管环境无法访问内网服务，或需要特殊系统、硬件或持久磁盘时，沿右侧评估自管。三项均否，向下评估托管。</p><p><b>再验证能否重建</b>从固定版本重建环境，复跑同一组检查。销毁环境后，仍要能取回差异、日志和报告。</p></aside>
</div>

<!--
若 ADE 必须在开发机关机后继续执行，就把环境重建纳入准入条件。依赖内网服务时要查获准的连接能否到达。内网执行仍需核对代码检出和数据回传政策。托管和自管都可行时，比较维护成本、容量和恢复责任。都不满足就暂缓迁移。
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

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">约定</th><th scope="col">配置范围</th><th scope="col">验证依据</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-identification-card" aria-hidden="true"></i>消息与身份</th><td>渠道、委托人、项目、回报对象</td><td>能回查原请求，结果只发给获准对象</td></tr>
<tr><th scope="row"><i class="i-ph-plugs" aria-hidden="true"></i>工具与执行端</th><td>授权读写、对外操作与执行环境</td><td>主机离线或授权不足时暂停并说明原因</td></tr>
<tr><th scope="row"><i class="i-ph-stop-circle" aria-hidden="true"></i>回报与终止</th><td>进度、待决事项、超时和取消规则</td><td>可查最终状态，撤回后停止发起新动作</td></tr>
</tbody>
</table>
<p class="delivery-take">只换设备，使用远程入口即可。需要跨对话追踪目标时，再接入常驻助手。</p>
</div>

<!--
委托人、执行端和接收结果的人须可追查。团队要能区分运行中、等待批准、缺少资源和已取消。撤回委托后应停止发起新动作，并核对已发请求的实际效果。主动提醒也要约定条件，避免重复通知掩盖待决事项。

资料　[OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [OpenAI · ChatGPT dots](https://learn.chatgpt.com/docs/dots) · [Grok Bot](https://docs.grok.com/grok-bot/faq)
-->

---
layout: explain
class: lesson-page folio
title: "跨人交接，把工单、运行和版本对齐"
---

::header::

<p class="course-topic">第 05 课　/<br>按工作条件选型与建设</p>

# 跨人交接，<br>把工单、运行<br>和版本对齐

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-issue.webp" alt="Multica 工单中部记录活动，右侧依次列出负责人、关联的拉取请求和执行日志。" /><figcaption>原图 · <a href="https://github.com/multica-ai/multica" target="_blank" rel="noopener">Multica</a> · 另见 <a href="https://multica.ai/docs/github-integration" target="_blank" rel="noopener">Multica 与 GitHub</a></figcaption></figure>
<aside><p><b>图中 · 从工单查运行</b>讨论与右栏同指 #482，右下可查执行日志。</p><ProjectionDetail source="/figures/lesson-05-sources/multica-issue.webp" :region="[1204, 108, 240, 92]" alt="工单仍在评审中，由 Frontend 负责" /><p><b>交接时 · 核对版本</b>从拉取请求查到提交和检查报告。重新提交后更新关联，保留旧记录。</p></aside>
</div>

<!--
工单保存目标、负责人、规格版本、完成条件和待决事项。一项工单可有多次运行，一次运行也可产生多个提交。沿拉取请求回查工单与责任人。规格变更后，即使提交未变，也要复核受影响的检查与批准。优先接通已有工单和评审系统。
-->

---
layout: explain
class: lesson-page folio vertical
title: "持续接单，先处理中断和重复投递"
---

::header::

<p class="course-topic">第 05 课　/　按工作条件选型与建设</p>

# 持续接单，先处理<br>中断和重复投递

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/anthropic-event-inbox.png" alt="表中第二行的重复事件为 dropped，底部两行对应同一会话但各自为 pending，工作进程等本轮运行结束后标记 done。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">原图 · William Hu / Anthropic · Event inbox</a></figcaption></figure>
<aside><p><b>看第二行 · 重复投递</b>同一标识再次送达，记为 dropped。底部两行都标为 Chat ID，仍是两件待办。</p><p><b>课程补充 · 对应工单</b>按业务关联查找工单。唯一匹配才核对推进条件，关联不明先待查。</p><p><b>中断后 · 查外部效果</b>已生效就补记。确认未生效或目标端仍能防重，才可评估重试。</p></aside>
</div>

<!--
无匹配且满足订阅条件才新建。确认未生效须排除迟到生效。效果未知时核对同一操作标识、参数、范围和防重期限，无法核实就暂停并查证。错误不可恢复则终止留证。可恢复、安全且有授权和额度才自动重试，否则移交。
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

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">方式</th><th scope="col">适用条件</th><th scope="col">长期维护责任</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-toolbox" aria-hidden="true"></i>采用现成工具</th><td>缺入口或运行资源，现有流程能接收结果</td><td>项目指引、环境、权限与验收</td></tr>
<tr><th scope="row"><i class="i-ph-plugs" aria-hidden="true"></i>接入已有系统</th><td>工具各自可用，交接仍靠人工搬运</td><td>标识关联、状态同步、故障恢复与接口</td></tr>
<tr><th scope="row"><i class="i-ph-hammer" aria-hidden="true"></i>自建部分工序</th><td>工作反复出现，专有分流或验收规则稳定</td><td>规则更新、调度、值守与误判处置</td></tr>
</tbody>
</table>
<p class="delivery-take">先找出反复消耗人力的环节。接入后若等待和返工没有减少，复查交接方式。</p>
</div>

<!--
采用、接入和自建可以组合。优先保留能承担交接的现有记录，只为缺失且稳定的规则开发工序。OpenHands 提供可选自动化，Vercel 公开了自身维护的流程。评估时要同时计入接入和长期维护成本。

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
class: lesson-page folio report
title: "逐轮协作，人在看到差异后决定下一步"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 逐轮协作，<br>人在看到差异后<br>决定下一步

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/orca-inline-review.jpg" alt="Orca 左侧显示代码差异和行内批注，右侧会话收到文件、行号和意见，并显示后续编辑。" /><figcaption>原图 · <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">Orca</a> · 另见 <a href="https://learn.chatgpt.com/docs/code-review?surface=app" target="_blank" rel="noopener">OpenAI · Code review</a></figcaption></figure>
<aside><p><b>图中 · 从差异到下一轮</b>左侧批注指向第 27 行，右侧收到文件、行号和意见，继续修改 validators.ts。</p><p><b>人保留方向判断</b>按受检版本核对差异与检查结果，再决定补充要求、接手编辑或接受本轮修改。</p></aside>
</div>

<!--
目标会随中间结果变化时，短回合让人及时调整方向。审查意见要指向相应版本和修改位置，后续会话才能复查依据。接受本轮修改后，合入仍要遵守项目的检查和批准规则。
-->

---
layout: explain
class: lesson-page folio report
title: "单项委托，先约定交回什么"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 单项委托，<br>先约定交回什么

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/github-copilot-assign.png" alt="GitHub 指派窗口说明将使用工单描述和评论。可选仓库与 Agent，也可补充指令。" /><figcaption>原图 · <a href="https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github" target="_blank" rel="noopener">GitHub · Copilot cloud agent</a></figcaption></figure>
<aside><p><b>上方 · 交出工单</b>工单描述和评论会传给 Agent，可在输入框补充指令。</p><p><b>下方 · 核对仓库</b>指派前明确基线、可改范围和完成条件。交回时核对差异、版本和验证记录。</p></aside>
</div>

<!--
单项委托先约定交付物、可改范围和完成条件。工单描述与讨论可以成为输入，拉取请求（PR）将候选改动送审。若范围变化、关键资料缺失或授权不足，执行端应暂停，交回已确认的部分和待决问题。
-->

---
layout: explain
class: lesson-page folio
title: "单项委托，验收时从结果追到证据"
---

::header::

<p class="course-topic">第 05 课　/<br>三种委托方式的工作流</p>

# 单项委托，<br>验收时从<br>结果追到证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/multica-run.webp" alt="Multica 运行详情上方显示时间线，左边选中命令，右边显示该次命令的输入和失败输出。" /><figcaption>原图 · <a href="https://github.com/multica-ai/multica" target="_blank" rel="noopener">Multica</a> · 另见 <a href="https://docs.paperclip.ing/guides/power/execution-policy/" target="_blank" rel="noopener">Paperclip 评审策略</a></figcaption></figure>
<aside><p><b>图中 · 从步骤查输出</b>左侧选中第 8 分 15 秒启动的测试。右侧 FAIL 显示 Retry-After 预期为 1，实际为 0。</p><ProjectionDetail source="/figures/lesson-05-sources/multica-run.webp" :region="[1132, 616, 208, 20]" alt="Retry-After 的实际值为 0，预期值为 1" /><p><b>验收时 · 再核对候选</b>核对当前提交和独立检查报告。满足完成条件后，由获授权者验收。</p></aside>
</div>

<!--
图中选中的命令失败，后面还有修改和检查。单步结果只能说明当时的执行。沿用原工单，缺证先查原报告，阻塞先解除。预期有争议时交规则责任人。确认行为偏差、获准且有额度后返修，复验新提交的必需检查和相关回归。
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
<figure><ProjectionImage label-side="right" :labels="['缺陷修复 · 可返修', '功能开发 · 可返修', '文档变更 · 直接送审']" src="/figures/lesson-05-sources/vercel-ai-sdk-factory.png" alt="工单按类型分流，缺陷修复和功能开发有评审返修回路，文档变更直接连接人工合入。三条路径均由人决定合入。" /><figcaption>原图 · <a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">Vercel · AI SDK Factory</a></figcaption></figure>
<aside><p><b>上、中两路</b>缺陷修复和功能开发都有评审回路。评审发现问题，可以退回实现环节。</p><p><b>下方一路</b>文档变更直接连到人工合入环节。三条路径都由人决定是否合入。</p></aside>
</div>

<!--
在 Vercel 公布的流程中，人逐项提交工单，既定规则负责接收和分流。人工合入后还能将改动回移到其他版本。这里持续委托的是接单与处理，放行权仍由人保留。各团队应按自身验证能力确定放行条件。
-->

---
layout: explain
class: lesson-page folio report
title: "检查、审批和合入是三个决定"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 检查、审批和合入<br>是三个决定

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/github-workflow-approval.png" alt="GitHub 页面同时显示变更已通过评审、工作流等待批准，以及分支无合并冲突。" /><figcaption>原图 · <a href="https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github" target="_blank" rel="noopener">GitHub · Copilot cloud agent</a></figcaption></figure>
<aside><p><b>评审通过，执行仍待批准</b>两处绿勾表示评审通过、分支无冲突。51 项检查成功、14 项跳过，仍有 1 项工作流等待批准。</p><p><b>按证据决定能否合入</b>缺证就补查，阻塞就等待处理，确认偏差才返修。条件齐备后按规则合入。</p></aside>
</div>

<!--
图中已有评审批准，工作流还在等待有权者批准启动。获准后要查当前候选的必需检查是否实际执行，分别核对跳过依据和原始报告。证据不足时由检查维护者补查。合入授权者还须确认批准仍覆盖当前版本。
-->

---
layout: explain
class: lesson-page folio report
title: "工厂参与得更多，能证明什么"
---

::header::

<p class="course-topic">第 05 课　/　三种委托方式的工作流</p>

# 工厂参与得更多，<br>能证明什么

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-05-sources/vercel-factory-pull-requests.png" alt="每根柱子表示一周合入主分支的拉取请求中由工厂创建的占比。标注周为 35%，随后几周回落。" /><figcaption>原图 · <a href="https://vercel.com/blog/building-a-software-factory-for-ai-sdk" target="_blank" rel="noopener">Vercel · AI SDK Factory</a></figcaption></figure>
<aside><p><b>每根柱子代表一周</b>标注周合入主分支的全部 PR 中，35% 由工厂创建。占比只说明改动来源。</p><p><b>扩大采用另需比较</b>先约定主要目标、质量底线与总投入上限。比较同类工作的完成率、用时、返工和成本。</p></aside>
</div>

<!--
图中按周统计 1 至 8 月的占比，标注周后回落，无法推断接受率、工时或行业趋势。按同等风险和窗口比较，未交付计入分母和成本，用时只计完成项。负责人在达标且满足约束时扩用，触及底线则停止扩用或撤回。未达标暂缓扩用，不可比、证据不足或取舍未定先补证。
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
规则未覆盖时保留记录，暂停并交人判断。目标明确、范围获准且结果可验收，才可转单项委托。方向未定时退回逐轮协作。将接手所需的记录和恢复能力列入第 29 页的准入条件，再按第 30 页评分。得分高也不能扩大授权。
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

<div class="delivery-page concise">
<table class="delivery-table three">
<thead><tr><th scope="col">演进方向</th><th scope="col">已有能力</th><th scope="col">下一步取决于什么</th></tr></thead>
<tbody>
<tr><th scope="row"><i class="i-ph-devices" aria-hidden="true"></i>跨设备接续</th><td>部分 ADE 可在手机接回对话</td><td>身份、会话和版本能否跨工具关联</td></tr>
<tr><th scope="row"><i class="i-ph-cloud" aria-hidden="true"></i>脱离开发机</th><td>自管或托管主机独立运行，稍后交回结果</td><td>环境能否重建、结果能否复验</td></tr>
<tr><th scope="row"><i class="i-ph-git-fork" aria-hidden="true"></i>持续接单</th><td>按规则接单、存进度、派发就绪任务</td><td>分流与验收是否稳定、中断能否恢复</td></tr>
</tbody>
</table>
<p class="delivery-take">人可以交出一轮修改、一项任务或一类工作。方向不清或规则失效时，回到逐轮协作。</p>
</div>

<!--
扩大委托需要稳定的验证、恢复和交接能力。方向未定、失误代价高或反馈过慢时，保留逐轮协作。入口、执行和编排可以分别演进。模型提出请求，运行层按授权调度工具。项目 Harness 和规格提供判断依据，编排让工作跨运行接续。三种委托可长期并存。

资料　[OpenAI · Codex Remote](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) · [OpenAI · Codex Cloud](https://learn.chatgpt.com/docs/cloud) · [William Hu / Anthropic · Building always-on agents](https://claude.com/resources/articles/building-always-on-agents#how-everything-fits-together) · [Vercel · AI SDK Factory](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)
-->
