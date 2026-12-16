---
theme: ./theme
routerMode: hash
presenter: true
wakeLock: false
remoteAssets: false
favicon: /favicon.png
duration: 100min
htmlAttrs:
  lang: zh-CN
layout: explain
class: course-cover
title: "用 Agent 做规格驱动开发"
---

::header::

<p class="course-topic">第 03 课</p>

# 用 Agent 做规格驱动开发

::default::

<div class="cover-copy"><p>从一条验收条件<br>追到上线结果。</p><p>先写清行为和验收条件，再选用终端、Skill 和工作流，核对每次交付的版本与结果。</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/anthropic-sdlc-bottleneck.png" alt="上下两排沿六个阶段对照。作者将引入 Agent 后缩短的构建阶段标为橙色，前后仍保留需求、评审和发布。" /><figcaption><span>对照橙色构建段。构建提速后，需求、评审和发布仍需交接。</span><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#code-is-no-longer-the-bottleneck" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>

<!--
第二课留下了项目规则、授权范围和能复跑的检查。现在要回答的是，规格里承诺的行为，上线后怎样确认它真的发生了？沿图比较两行，构建变快以后，哪些环节仍然要等人确认？阶段宽度表达作者判断，不能直接估算项目提速比例。
-->

---
layout: explain
class: lesson-page
title: "目录"
---

::header::

<p class="course-topic">第 03 课</p>

# 目录

::default::

<CourseContents :entries="[{ no: 3, title: '写出可验收的规格' }, { no: 9, title: '终端 Agent 与 Skill' }, { no: 13, title: '拆任务、排障与复验' }, { no: 17, title: '四套开发工作流' }, { no: 22, title: '评审与质量保障' }, { no: 29, title: '合入、上线与反馈' }, { no: 38, title: '从验收条件追到上线结果', label: '结' }]" :shortcut="{ no: 10, title: '命令与 Skill 总表', label: '查' }" />

<!--
规格 15 分钟，终端与总表 14 分钟，开发 Skill 12 分钟，工作流 14 分钟，评审 20 分钟，发布与反馈 19 分钟，回顾 6 分钟。按顺序讲一遍。第 10 页可单独回查，选定用途后再看具体命令、适用条件和原始资料。
-->

---
layout: explain
class: lesson-page folio
title: "跨阶段交接的产物"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 跨阶段<br>交接的产物

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/anthropic-software-development-lifecycle.png" alt="左侧依次列出六个阶段，右侧从维护回到计划，形成下一轮工作。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#plays" target="_blank" rel="noopener">原图 · Anthropic · The AI-native SDLC Playbook</a></figcaption></figure>
<aside><p><b>沿右侧顺时针读</b>计划确认意图，设计写明规格，构建产生候选。测试交回证据，部署记录版本，维护发现的问题进入下一轮计划。</p><p><b>如何理解周期</b>图中的时间对比是作者判断。实际周期需从交接、等待和返工记录中测量。</p></aside>
</div>

<!--
规格驱动开发（SDD）用获批的行为要求指导计划、实现和验证。沿图认清哪些产物需要交接。小改动可把规格和设计记在同一工单。跨团队、有争议或高风险时，单独维护规格与变更记录。先从一项变更由谁确认说起。
-->

---
layout: explain
class: lesson-page folio
title: "待决问题与确认人"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 待决问题与<br>确认人

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/anthropic-intent-draft.png" alt="意图文档标为草稿。约束限定认证方式，末尾另列第三方定损员是否需要访问权限。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s1:~:text=Capture%20as%20intent.md" target="_blank" rel="noopener">原文截图 · Anthropic · intent.md</a></figcaption></figure>
<aside><p><b>从上往下读</b>开头标明草稿。已限定沿用现有认证，第三方定损员是否需要访问仍待确认。</p><p><b>课程补充 · 谁来定</b>已确认且独立的部分可继续设计。受影响部分等授权人裁定，记录依据与生效版本。</p></aside>
</div>

<!--
先写现状、目标行为和成功口径。涉及指标时明确观察窗口、分母和排除项。文档作者未必是裁决人。查明哪些工作依赖待决规则，记录影响范围、确认人和生效版本。其余独立部分可以先推进。
-->

---
layout: explain
class: course-section wide-art
title: "确认行为规格"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 确认行为规格

<p class="course-lead">把受理意图转成可复查、<br>可引用的行为边界。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/spec/speckit-story.png" alt="GitHub Spec Kit 模板列出优先级、独立测试和 Given、When、Then 验收条件。" /><figcaption><span>先找独立测试，再读验收条件里的<br>起始状态、动作和预期结果。</span><a href="https://github.com/github/spec-kit/blob/main/templates/spec-template.md" target="_blank" rel="noopener">原文截图 · GitHub Spec Kit</a></figcaption></figure>

<!--
先读模板中的优先级和独立测试，再把起始条件、触发动作、预期结果连起来。条件确定后，要让实现和测试始终能找到相同的条款。
-->

---
layout: explain
class: lesson-page
title: "验收条件与规格标识"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 验收条件与规格标识

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/spec/bdd.png" alt="从行为发现、表述与自动化到可运行软件，反馈可以回到前面的活动。" /><figcaption><a href="https://cucumber.io/docs/bdd/" target="_blank" rel="noopener">Cucumber Ltd · BDD 实践原图</a> · <a href="./figures/spec/CUCUMBER-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>沿橙色路径读，从发现行为、写清条件到自动检查。绿色回路表示运行结果也能推动修订。</p>
<p>给每项条件保留稳定标识、观察位置和规格版本，让候选检查能回指依据。</p></aside>
</div>

<!--
AC 指验收条件。选定一处权威记录，区分草案与获批版本。用稳定标识追踪同一条行为，找出最早能观察到它的检查。必须等集成或上线的条件单列。同一标识的定义变化时，重核计划、实现和检查。

资料　[Anthropic · 规格与设计](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2) · [Anthropic · 权威来源](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Legacy%20systems%20and%20the%20source%20of%20truth) · [GitHub · 委托范围](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped)
-->

---
layout: explain
class: lesson-page folio report
title: "契约、状态转换与恢复"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 契约、<br>状态转换与恢复

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/aws-idempotent-response.png" alt="首次响应未送达。客户端用相同标识 123 重试，服务端查到已完成的操作并返回语义等价的结果。" /><figcaption><a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/" target="_blank" rel="noopener">原图 · AWS Builders’ Library · 幂等请求</a></figcaption></figure>
<aside><p><b>沿红叉向下读</b>首次响应丢失。重试沿用标识 123，服务端核对记录，返回等价结果。</p><p><b>课程补充 · 恢复前</b>先查目标端。已生效就补记，效果未知且防重无保障就暂停查证。</p></aside>
</div>

<!--
契约要写明操作标识、防重期限和核验入口。暂时查不到结果仍属未知。判定未生效还要排除原请求迟到生效。

仅在已确认未生效，或效果未知但目标防重仍有效时，再核对可恢复性、授权和重试额度。无法核实时交有权者处理。

资料　[Anthropic · 收件箱](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives)
-->

---
layout: explain
class: lesson-page
title: "一次委托的输入、范围与证据"
---

::header::

<p class="course-topic">第 01 节　/　规格与验收</p>

# 一次委托的输入、范围与证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/anthropic-verifier.png" alt="核验者可用 Bash 和 Read。任务要求核对行为，报告实际运行、观察结果和偏差，并明确禁止修复。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Parallel%20sessions%20and%20subagents" target="_blank" rel="noopener">原文截图 · Anthropic · verifier.md</a></figcaption></figure>
<aside><p><b>先看工具，再看末句</b>可用 Bash 和 Read。报告执行步骤、实测结果和偏差，不做修复。</p><p><b>课程补充 · 交回证据</b>把差异、复跑入口和实测绑定到同一候选。若要越界，先停下确认。</p></aside>
</div>

<!--
按可核验的结果拆批，先查上一批的产物和依赖。委托前核对规格、基线、环境和权限。给出可读资料与检查入口，约定停下的条件。工具可用不代表有权修改。新会话接手时复核旧结果是否仍然适用。
-->

---
layout: explain
class: lesson-page
title: "终端 Agent 怎样读取项目 Skill？"
---

::header::

<p class="course-topic">第 02 节　/　终端 Agent</p>

# 终端 Agent 怎样读取项目 Skill？

::default::

<div class="atlas wide paired-charts skill-files">
<figure><ProjectionImage src="/figures/spec/opencode-skill.png" alt="OpenCode 官方目录中，一个 Skill 包含 SKILL.md、可选脚本和参考文档。" /><figcaption><a href="https://opencode.ai/docs/skills/" target="_blank" rel="noopener">原文截图 · OpenCode · Skill 目录</a> · <a href="./figures/spec/OPENCODE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure><figure><ProjectionImage src="/figures/spec/opencode-file.png" alt="OpenCode 官方发布技能先读取发布规则，再提出版本建议。用户批准版本后才能运行变更日志脚本。" /><figcaption><a href="https://opencode.ai/docs/skills/" target="_blank" rel="noopener">原文截图 · OpenCode · SKILL.md</a> · <a href="./figures/spec/OPENCODE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>左图找文件</b>项目或插件可带多项 Skill。图中这项把步骤写进 <code>SKILL.md</code>，脚本和参考资料分目录存放。</p><p><b>右图找批准条件</b>第 1 步读取发布规则，第 4 步要求用户批准版本后才运行脚本。实际执行权限另查宿主配置。</p></aside>
</div>

<!--
先看 description 描述的适用任务，再看 Workflow 写的顺序。区分终端命令、随附 Skill 和外装 Skill，斜杠不能证明来源。拿到一个入口后，先查它从哪里加载、会做什么，再按记录核对授权与结果。

资料　[OpenCode · Skills](https://opencode.ai/docs/skills/) · [Superpowers](https://github.com/obra/superpowers) · [Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack)
-->

---
layout: explain
class: lesson-page skill-catalog
title: "命令与 Skill 总表"
---

::header::

<p class="course-topic">第 02 节　/　终端 Agent</p>

# 命令与 Skill 总表

::default::

<SkillCatalog />

<!--
先按用途横读。点一行，逐项核对来源、类型、作用和限制。Codex 用 /plan 规划、/review 选范围。OpenCode 在 /agents 中选 Plan，实施切回 Build。查 code-review 时留意同名覆盖，查 /loop 时区分宿主和停止条件。
-->

---
layout: explain
class: lesson-page
title: "Claude Code 怎样判断 /goal 已完成？"
---

::header::

<p class="course-topic">第 02 节　/　终端 Agent</p>

# Claude Code 怎样判断 /goal 已完成？

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/cc-goal.png" alt="Claude Code 官方示范把指定目录下的测试和 lint 是否通过一起写入目标。" /><figcaption><a href="https://code.claude.com/docs/en/goal" target="_blank" rel="noopener">原文截图 · Claude Code · Goal</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:24%"><col style="width:37%"><col style="width:39%"></colgroup>
<thead><tr><th scope="col">Claude Code</th><th scope="col">做什么</th><th scope="col">怎样判断</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/plan</code> 定范围</th><td>先用 <code>/memory</code> 核对项目约定</td><td>确认测试目录、lint 步骤和运行条件</td></tr>
<tr><th scope="row"><code>/goal</code> 定目标</th><td>要求交回命令、输出和版本</td><td>权限不足或判据冲突时停下交人处理</td></tr>
<tr><th scope="row">停下后复核</th><td>查停止原因，列出未验项</td><td>复跑同一检查，查是否跳过或删改测试</td></tr>
</tbody>
</table>
<p class="delivery-take">评估器只读会话记录。用 <code>/diff</code> 查改动，核实测试和 lint 的输出，再用 <code>/code-review</code> 查缺陷。</p>
</div>

<!--
先查信任和钩子。禁用全部钩子或仅允许托管钩子时 /goal 不可用。设目标不会扩权。/run 启动应用，/verify 可能写入同名技能，验完复查工作区。先查 /code-review 来源，内置版加 --fix 会改代码。/batch 可能开 PR，先核对授权。

资料　[Claude Code · Goal](https://code.claude.com/docs/en/goal) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [Claude Code](https://code.claude.com/docs/en/commands) · [Claude · 运行与验证](https://code.claude.com/docs/en/skills#run-and-verify-your-app) · [Claude · 同名技能](https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name) · [Claude · 本地评审](https://code.claude.com/docs/en/code-review-local)
-->

---
layout: explain
class: lesson-page
title: "Oh My Pi 的 /goal 和 /loop 怎样停止"
---

::header::

<p class="course-topic">第 02 节　/　终端 Agent</p>

# Oh My Pi 的 /goal 和 /loop 怎样停止

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/omp-loop.png" alt="Oh My Pi 官方文档对比按次数、时间、until 和 while 重复执行的写法。" /><figcaption><a href="https://omp.sh/docs/goal" target="_blank" rel="noopener">原文截图 · Oh My Pi · Goals & loops</a> · <a href="./figures/spec/OMP-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:30%"><col style="width:34%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">执行入口</th><th scope="col">判断依据</th><th scope="col">停止和接手</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/goal</code> 加目标</th><td>核对交付项，用 <code>/goal show</code> 查进度</td><td><code>/goal budget &lt;N&gt;</code> 设总预算，耗尽后查未完成项</td></tr>
<tr><th scope="row"><code>/loop</code> 加次数或时长</th><td>重复同一条指令</td><td>次数或时间用完就停，另查质量</td></tr>
<tr><th scope="row"><code>/loop --until</code> 加检查</th><td>检查返回 0 则停，1 则继续</td><td>其他退出码或超时会报错停下</td></tr>
</tbody>
</table>
<p class="delivery-take">原图末行是相反的条件。<code>--while</code> 在检查返回 0 时继续，返回 1 时停止。先单独核对检查的退出码。</p>
</div>

<!--
在计划模式用 /plan-review 重审，完全退出再设目标。/goal 默认无令牌上限，预算含已用量，暂停保留用量。图中 5 指首轮后再重复 5 次。执行中 Escape 只中断本轮，再用 /loop 才关闭。/git 查差异，/green 会推送修复，还可能移动并推送标签。

资料　[Oh My Pi · Goal](https://omp.sh/docs/goal) · [Oh My Pi](https://omp.sh/docs/best-practices) · [omp · 评审](https://omp.sh/docs/review) · [omp · 计划](https://omp.sh/docs/plan) · [omp · 命令](https://omp.sh/docs/slash)
-->

---
layout: explain
class: lesson-page
title: "用 to-tickets 拆出可独立验收的任务"
---

::header::

<p class="course-topic">第 03 节　/　开发 Skill · Matt Pocock</p>

# 用 to-tickets 拆出可独立验收的任务

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/matt-slices.png" alt="Matt Pocock 要求每项任务贯穿必要层次，能单独验证，适合一次会话。" /><figcaption><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md" target="_blank" rel="noopener">原文截图 · Matt Pocock · to-tickets</a> · <a href="./figures/spec/MATT-POCOCK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:25%"><col style="width:37%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">从规格到工单</th><th scope="col">操作</th><th scope="col">拆完后问一句</th></tr></thead>
<tbody>
<tr><th scope="row">选一条行为</th><td>沿入口、实现和检查纵向拆分</td><td>只交付这一项，能观察到结果吗？</td></tr>
<tr><th scope="row">标明依赖</th><td>写明验收条件和阻塞它的工单</td><td>上游未交付时，哪些工作还能做？</td></tr>
<tr><th scope="row">控制单次范围</th><td>先单独安排必要的重构</td><td>一次会话能完成并验证吗？</td></tr>
</tbody>
</table>
<p class="delivery-take">只有依赖已满足的任务才进入候选列表。能否并行，还要核对写入范围。</p>
</div>

<!--
用 grill-with-docs 澄清决策。to-spec 会写工单，已有获批规格就直接引用。to-tickets 沿入口、实现和验收纵向拆分，交回父项和依赖。发单前确认写入授权。每项都能验收，仍可能争用同一文件。

资料　[to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) · [Matt Pocock · Skills](https://github.com/mattpocock/skills) · [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) · [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) · [to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "Matt Pocock 的任务图如何决定并行顺序"
---

::header::

<p class="course-topic">第 03 节　/　开发 Skill · Matt Pocock</p>

# Matt Pocock 的任务图如何决定并行顺序

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/matt-parallel.png" alt="Matt Pocock 为每张工单分配独立工作区，以集成分支为基线，用 TDD 实施并同步最新集成提交。" /><figcaption><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md" target="_blank" rel="noopener">原文截图 · Matt Pocock · implement-spec</a> · <a href="./figures/spec/MATT-POCOCK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:28%"><col style="width:34%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">实施范围</th><th scope="col">谁来做</th><th scope="col">交回前核对</th></tr></thead>
<tbody>
<tr><th scope="row"><code>implement</code></th><td>按约定的接口实现和验证</td><td>在当前分支提交，再评审和补交修复</td></tr>
<tr><th scope="row"><code>implement-spec</code></th><td>每项由子代理在独立工作区实施</td><td>交回前同步最新集成提交</td></tr>
<tr><th scope="row">集成分支</th><td>合入后重查哪些工单已就绪</td><td>汇合后审完整差异，复验组合行为</td></tr>
</tbody>
</table>
<p class="delivery-take">图中要求每张工单有独立分支。并行前再查共享状态，相互依赖的任务串行。</p>
</div>

<!--
单项用 tdd 对一条行为先验失败，再做最小实现并复跑。implement 提交到当前分支。implement-spec 会新开工作区，可能创建 PR、合并和更新工单。确认授权，交接时标明实际合入的上游版本。

资料　[implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) · [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) · [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) · [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "用 pstack 排查缺陷，先把失败跑出来"
---

::header::

<p class="course-topic">第 03 节　/　开发 Skill · pstack</p>

# 用 pstack 排查缺陷，先把失败跑出来

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/pstack-setup.png" alt="pstack 官方说明先选推理预算和模型，再用 poteto-mode。" /><figcaption><a href="https://github.com/cursor/plugins/tree/main/pstack" target="_blank" rel="noopener">原文截图 · Cursor · pstack</a> · <a href="./figures/spec/PSTACK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:30%"><col style="width:29%"><col style="width:41%"></colgroup>
<thead><tr><th scope="col">操作或 Skill</th><th scope="col">何时用</th><th scope="col">用什么结果决定下一步</th></tr></thead>
<tbody>
<tr><th scope="row">复现准备</th><td>先核对受影响路径</td><td>保留输入、运行环境和失败信号</td></tr>
<tr><th scope="row"><code>/poteto-mode</code></th><td>提交症状和复现入口</td><td>先从用户实际遇到问题的入口复现</td></tr>
<tr><th scope="row">逐项排除假设</th><td>根因仍不明确</td><td>加观测点，找能区分不同解释的证据</td></tr>
<tr><th scope="row"><code>/tdd</code></th><td>根因明确且有快速本地测试</td><td>先写失败测试，再做最小修复并复测</td></tr>
</tbody>
</table>
<p class="delivery-take">要比较同一问题的不同解法，用 <code>/arena</code>。要分派多份工作并汇总结果，用 <code>/swarm</code>。</p>
</div>

<!--
处理既有缺陷，先用 /how 查调用路径，/why 查已有决定，/blast-radius 查影响范围。再从原入口复现。若改用更快的检查，先确认触发同一问题。修复后清理临时观测代码，回原入口复测。

资料　[Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack) · [Bug Fix](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/bug-fix.md) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) · [swarm](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md) · [how](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md) · [why](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md) · [blast-radius](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) · [architect](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md) · [Cursor · 自定义模式](https://cursor.com/docs/skills#using-a-skill-as-a-custom-mode)
-->

---
layout: explain
class: lesson-page
title: "对抗评审怎样证明一条缺陷成立"
---

::header::

<p class="course-topic">第 03 节　/　开发 Skill · pstack</p>

# 对抗评审怎样证明一条缺陷成立

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/pstack-proof.png" alt="pstack 的对抗评审要求用真实运行证明问题，提交精确命令与输出，允许没有发现。" /><figcaption><a href="https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md" target="_blank" rel="noopener">原文截图 · pstack · interrogate</a> · <a href="./figures/spec/PSTACK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:31%"><col style="width:30%"><col style="width:39%"></colgroup>
<thead><tr><th scope="col">pstack · <code>/interrogate</code></th><th scope="col">动作</th><th scope="col">保留什么</th></tr></thead>
<tbody>
<tr><th scope="row">定范围</th><td>固定差异，复述预期行为</td><td>比较起点、未提交改动、目标行为</td></tr>
<tr><th scope="row">独立找反例</th><td>在各自工作区尝试触发失败</td><td>命令、实际输出和预期结果</td></tr>
<tr><th scope="row">换人复跑</th><td>独立重跑，确认违反约定</td><td>同根因合并。无法证实的说明原因</td></tr>
</tbody>
</table>
<p class="delivery-take">只报告能复验的缺陷。没有找到反例也可结束。未覆盖的风险另列，修复交给实现者。</p>
</div>

<!--
在获准的环境中复跑。先区分环境问题、断言错误与产品偏差，只有违反约定的行为才算产品缺陷。记录未覆盖范围。若争议集中在预期行为，就要回到生效的规格。多次迭代后应当读哪一份？

资料　[interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) · [babysit](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md) · [shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md) · [reflect](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "交付后还要维护规格吗？"
---

::header::

<p class="course-topic">第 04 节　/　规格与开发工作流</p>

# 交付后还要<br>维护规格吗？

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/fowler-sdd-levels.png" alt="按图中自上而下三行比较规格的创建、维护与权威来源" /><figcaption><a href="https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html#definition" target="_blank" rel="noopener">原图 · Birgitta Böckeler</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>上 · Spec-first</b>变更前写规格，交付后可结束维护。</p>
<p><b>中 · Spec-anchored</b>规格与实现都长期保留，变更时同步。</p>
<p><b>下 · Spec-as-source</b>长期维护权威规格，据此重新生成代码。</p></aside>
</div>

<!--
拿到工单和检查记录后，下一轮改动还要依据哪份规格？图中三种做法说明规格保留多久、如何维护。规格与实现冲突时，由责任人裁定，更新权威来源后同步或重新生成并复验。接下来比较四套可选工作流。
-->

---
layout: explain
class: lesson-page
title: "Spec Kit 怎么在写代码前发现漏项"
---

::header::

<p class="course-topic">第 04 节　/　Spec Kit</p>

# Spec Kit 怎么在写代码前发现漏项

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:30%"><col style="width:34%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">Claude Code 中的 Skill</th><th scope="col">此时检查什么</th><th scope="col">核对与补漏</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/speckit-specify</code></th><td>读 <code>spec.md</code> 的行为和验收条件</td><td><code>/speckit-clarify</code> 写回答案</td></tr>
<tr><th scope="row"><code>/speckit-plan</code></th><td>查 <code>plan.md</code> 的接口和技术约束</td><td><code>/speckit-checklist</code> 查需求质量</td></tr>
<tr><th scope="row"><code>/speckit-tasks</code></th><td>用 <code>tasks.md</code> 逐条回查规格</td><td><code>/speckit-analyze</code> 找遗漏和冲突</td></tr>
<tr><th scope="row"><code>/speckit-implement</code></th><td>核对实现和测试覆盖了哪些条款</td><td><code>/speckit-converge</code> 追加剩余工作</td></tr>
</tbody>
</table>
<p class="delivery-take">Codex 用 <code>$speckit-specify</code> 起草规格。要求相互冲突时先修规格，再更新计划与任务。</p>
<div class="delivery-credit">资料　<a href="https://github.github.com/spec-kit/reference/agentic-sdd.html" target="_blank" rel="noopener">Spec Kit · Agentic SDD</a> · <a href="https://github.github.com/spec-kit/" target="_blank" rel="noopener">Spec Kit</a> · <a href="https://github.github.com/spec-kit/integrations/claude.html" target="_blank" rel="noopener">Claude 集成</a> · <a href="https://github.github.com/spec-kit/integrations/codex.html" target="_blank" rel="noopener">Codex 集成</a></div>
</div>

<!--
用 uv tool install specify-cli 安装。运行 specify init --here 时选实际宿主。Claude 用 /speckit-constitution 记录项目原则。每步先审产物。清单查需求表述，测试查实际行为。已有系统还要区分现行要求与本次增量。

资料　[Spec Kit · Agentic SDD](https://github.github.com/spec-kit/reference/agentic-sdd.html) · [Spec Kit](https://github.github.com/spec-kit/) · [Spec Kit · 安装与调用](https://github.github.com/spec-kit/quickstart.html) · [Spec Kit · Claude Code](https://github.github.com/spec-kit/integrations/claude.html) · [Spec Kit · Codex](https://github.github.com/spec-kit/integrations/codex.html)
-->

---
layout: explain
class: lesson-page
title: "OpenSpec 2.x 如何改动已有行为"
---

::header::

<p class="course-topic">第 04 节　/　OpenSpec</p>

# OpenSpec 2.x 如何改动已有行为

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/os-proposal.png" alt="OpenSpec 官方提案目录列出 proposal.md、specs、可选的 design.md 和 tasks.md。" /><figcaption><a href="https://openspec.dev/docs/quickstart" target="_blank" rel="noopener">原文截图 · OpenSpec · Propose</a> · <a href="./figures/spec/OPENSPEC-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:35%"><col style="width:30%"><col style="width:35%"></colgroup>
<thead><tr><th scope="col">Claude Code 中的 Skill</th><th scope="col">操作</th><th scope="col">继续前核对</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/openspec-explore</code></th><td>查现行规格和代码</td><td>明确这次哪些行为保持不变</td></tr>
<tr><th scope="row"><code>/openspec-propose</code></th><td>生成图中的变更目录</td><td>逐项审新增、修改和删除的要求</td></tr>
<tr><th scope="row"><code>/openspec-apply-change</code></th><td>按任务实施并标记进度</td><td>把每项变更对应到实测结果</td></tr>
</tbody>
</table>
<p class="delivery-take">用 <code>openspec init</code> 选宿主。Codex 提案用 <code>$openspec-propose</code>。Claude 修订用 <code>/openspec-update-change</code>。</p>
</div>

<!--
图中 proposal 解释动机，specs 记录增量。实施后可用可选的 verify 流程核对计划。验收后再归档。确认增量同步到现行规格，跳过同步会让后续工作沿用旧要求。2.2 起更新技能后可用 /openspec 选择流程。

资料　[OpenSpec](https://openspec.dev/docs/quickstart) · [OpenSpec · 2.x](https://openspec.dev/docs/upgrade-to-2) · [OpenSpec · Skills](https://openspec.dev/docs/skills) · [OpenSpec · 2.2](https://github.com/Fission-AI/OpenSpec/blob/main/CHANGELOG.md#220) · [OpenSpec · 可选流程](https://openspec.dev/docs/profiles)
-->

---
layout: explain
class: lesson-page
title: "Superpowers 怎样把设计交给实现者"
---

::header::

<p class="course-topic">第 04 节　/　Superpowers</p>

# Superpowers 怎样把设计交给实现者

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/superpowers-steps.png" alt="Superpowers 原文依次列出写失败测试、执行确认失败、最小实现、复跑通过和提交。" /><figcaption><a href="https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md" target="_blank" rel="noopener">原文截图 · Superpowers · writing-plans</a> · <a href="./figures/spec/SUPERPOWERS-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:32%"><col style="width:34%"><col style="width:34%"></colgroup>
<thead><tr><th scope="col">Skill</th><th scope="col">输入与产物</th><th scope="col">何时停下来</th></tr></thead>
<tbody>
<tr><th scope="row"><code>brainstorming</code></th><td>追问目标和取舍，写出设计文档</td><td>设计尚未确认，先不改代码</td></tr>
<tr><th scope="row"><code>writing-plans</code></th><td>指定文件、测试、命令和预期结果</td><td>任务无法独立验证就重新拆分</td></tr>
<tr><th scope="row"><code>using-git-worktrees</code></th><td>隔离工作目录，验证起始状态</td><td>基线已失败，先记录并确定处理方式</td></tr>
</tbody>
</table>
<p class="delivery-take">原文把写测试、看它失败、做最小实现、验证通过和提交分开。交接时同时给出获批设计和计划。</p>
</div>

<!--
分出对话不会隔离文件。在独立工作区先查基线。任务可独立核验时，可按计划连续执行，也可逐项委派并复查，最后审完整分支。交接前重跑检查，核对版本、退出码和完整输出。授权后再处置分支。

资料　[writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) · [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) · [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md) · [Superpowers](https://github.com/obra/superpowers) · [executing-plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md) · [subagent-driven-development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) · [test-driven-development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md) · [verification-before-completion](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) · [finishing-a-development-branch](https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "BMad 什么时候需要多角色协作？"
---

::header::

<p class="course-topic">第 04 节　/　BMad Method</p>

# BMad 什么时候需要多角色协作？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/bmad-delivery-loop.png" alt="BMad v7 原图中，明确的小改动直达 Build & Verify，复杂工作经澄清、设计、拆分再进入构建，复盘回到计划。" /><figcaption><a href="https://github.com/bmad-code-org/BMAD-METHOD" target="_blank" rel="noopener">原图 · BMad Method v7</a> · <a href="./figures/spec/BMAD-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>上方 · 小改动</b><code>bmad-build</code> 计划、实施和验证，通过后会本地提交。</p><p><b>下方 · 复杂需求</b>产品经理定需求，架构师定接口，产品负责人按依赖拆工单。</p></aside>
</div>

<!--
先用 bmad setup 配置模块。每张工单都要能追到需求、架构决定和验收条件。推送与开 PR 另需授权。第四课第 31 页再讲 BMad Loop 如何接续工单。无论选哪种工作流，交付候选都要复核。

资料　[BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) · [BMad · 工作流](https://docs.bmad-method.org/start/how-bmad-works/) · [BMad · 安装](https://docs.bmad-method.org/start/install-bmad/) · [BMad · 角色与技能](https://docs.bmad-method.org/reference/skills-and-agents/) · [bmad-build](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build/SKILL.md) · [bmad-build-auto](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md) · [BMad · 构建与提交](https://docs.bmad-method.org/build/build-a-change/)
-->

---
layout: explain
class: lesson-page
title: "评审为什么要分层"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 评审为什么要分层

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/code-review-layers.png" alt="橙点代表缺陷。不同检查层分别拦下部分缺陷，穿过全部层的缺陷需要快速回退。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#layer-by-layer" target="_blank" rel="noopener">原图截图 · Anthropic · 分层检查</a></figcaption></figure>
<aside><p><b>沿橙色虚线读</b>本地验证、必需 CI、AI 评审和安全评审各有盲区。人工审批与合入队列再查风险和组合版本。</p><p><b>课程补充 · 查漏</b>先问哪一层能观察到偏差。若所有检查都漏掉了，还要能止损和回退。</p></aside>
</div>

<!--
按验收条件检查本次承诺的行为，用完成定义约束全项目的必需检查。Claude Code 团队先让多位评审者独立找错，再由核验者复查。单看某一层通过，不能说明整个候选达标。先确认评审者看到了哪些改动。

资料　[Anthropic · 分层检查](https://claude.dev/blog/solving-code-review-at-anthropic/#layer-by-layer) · [Anthropic · PR 评审](https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request)
-->

---
layout: explain
class: lesson-page
title: "发起 PR 前，先查评审者究竟会看到什么"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 发起 PR 前，先查评审者究竟会看到什么

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:22%"><col style="width:38%"><col style="width:40%"></colgroup>
<thead><tr><th scope="col">检查对象</th><th scope="col">本地操作</th><th scope="col">先排除什么问题</th></tr></thead>
<tbody>
<tr><th scope="row">工作区</th><td><code>git status --short -uall</code><br><code>git diff</code> 与 <code>git diff --cached</code></td><td>漏掉新文件，或只查了未暂存部分</td></tr>
<tr><th scope="row">分支已提交的改动</th><td><code>git diff &lt;base&gt;...HEAD</code></td><td>核对目标分支和共同祖先，排除无关改动</td></tr>
<tr><th scope="row">自检结果</th><td>按仓库说明运行测试、构建和 lint</td><td>确认检查实际执行，标出跳过项和失败项</td></tr>
<tr><th scope="row">独立复核</th><td>独立评审者根据规格和差异寻找反例</td><td>换人复跑触发命令。只报告能验证的问题，附位置、命令和输出</td></tr>
</tbody>
</table>
<p class="delivery-take">把 <code>&lt;base&gt;</code> 换成已更新的目标分支引用。三点比较只包含从共同祖先到 HEAD 的已提交差异。</p>
<div class="delivery-credit">资料　<a href="https://git-scm.com/docs/git-status" target="_blank" rel="noopener">git status</a> · <a href="https://git-scm.com/docs/git-diff" target="_blank" rel="noopener">git diff</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md" target="_blank" rel="noopener">interrogate</a> · <a href="https://claude.dev/blog/solving-code-review-at-anthropic/#1-the-work-is-verified-before-anyone-else-looks" target="_blank" rel="noopener">Anthropic · 提交前验证</a></div>
</div>

<!--
独立审查前给出基线、目标、验收条件和复跑入口。Matt 的两路评审分别查规范与行为。BMad 深查分为独立找错、边界、验证缺口和意图四路。只需报告时选 no-code。权限允许修改时也要记录新候选。

资料　[git status](https://git-scm.com/docs/git-status) · [git diff](https://git-scm.com/docs/git-diff) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [Anthropic · 提交前验证](https://claude.dev/blog/solving-code-review-at-anthropic/#1-the-work-is-verified-before-anyone-else-looks) · [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) · [Claude Code](https://code.claude.com/docs/en/commands) · [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) · [retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) · [BMad · 代码评审](https://docs.bmad-method.org/build/review-a-change/) · [bmad-code-review](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-code-review/SKILL.md) · [bmad-retrospective](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-retrospective/SKILL.md)
-->

---
layout: explain
class: lesson-page folio
title: "用运行轨迹核对反例"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 用运行轨迹<br>核对反例

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/playwright-failed-test.png" alt="左侧选中出错的点击操作，中央显示当时页面，底部列出定位器错误及匹配的元素。" /><figcaption>原图 · <a href="https://playwright.dev/docs/trace-viewer-intro#viewing-the-trace" target="_blank" rel="noopener">Playwright · Trace Viewer</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先看左侧失败动作</b>底部报错显示定位器匹配了 5 个元素，点击失败。对照中间快照核对目标。</p><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[116, 902, 756, 151]" alt="左侧红色 Click 对应出错的定位操作" /><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[2366, 1791, 614, 50]" alt="定位器匹配了五个元素" />
<p><b>查看失败时的现场</b><code>npx playwright show-trace</code> 打开记录，核对失败前实际发出的请求。</p></aside>
</div>

<!--
核验者按同一预期、环境和候选复跑。每轮测试会清空输出目录，先另存旧轨迹，再用 npx playwright test --trace on 录制。打开 trace.zip，查清是测试脚本、环境还是产品出了问题。

资料　[Playwright · CLI](https://playwright.dev/docs/test-cli) · [Playwright · Trace Viewer](https://playwright.dev/docs/trace-viewer) · [Playwright · 输出目录](https://playwright.dev/docs/api/class-testconfig#test-config-output-dir)
-->

---
layout: explain
class: lesson-page
title: "PR 评审如何从一条评论走到复验"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# PR 评审如何从一条评论走到复验

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:16%"><col style="width:41%"><col style="width:43%"></colgroup>
<thead><tr><th scope="col">环节</th><th scope="col">Claude Code 团队的做法</th><th scope="col">课程建议 · 具体操作</th></tr></thead>
<tbody>
<tr><th scope="row">写规则</th><td>负责人在 <code>REVIEW.md</code> 写明必查和忽略项</td><td>写清高风险路径、触发条件和影响。可机械判定的规则移入 lint</td></tr>
<tr><th scope="row">核查发现</th><td>并行找缺陷，独立核验后标出严重性和既有问题</td><td>标出文件和行号，复核触发路径，判断是否由本次改动引入</td></tr>
<tr><th scope="row">处理意见</th><td>未解决的代码或安全评审问题会阻止合入</td><td>修复后附提交和复测结果。决定不改时，留下理由和证据</td></tr>
<tr><th scope="row">控制轮次</th><td>后续轮次聚焦新改动，限制反复讨论</td><td>排查同类问题。对新提交重跑受影响的检查</td></tr>
</tbody>
</table>
<p class="delivery-take">先核对仓库实际启用的评审工具和分支规则。单独提交 <code>REVIEW.md</code> 不会自动阻止合入。</p>
<div class="delivery-credit">资料　<a href="https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request" target="_blank" rel="noopener">Anthropic · PR 评审</a> · <a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">Anthropic · 评审改进</a></div>
</div>

<!--
确认的偏差写进 PR 意见，附触发条件与实测记录。有争议时先复述问题，再用反证或复测结果回应。托管评审从基线或默认分支读取 REVIEW.md，更新后要到后续 PR 核实。

资料　[Anthropic · PR 评审](https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request) · [Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better) · [Claude Code · 托管评审](https://code.claude.com/docs/en/code-review) · [receiving-code-review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md) · [requesting-code-review](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "多轮评审怎样决定复查范围和停止条件"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 多轮评审怎样决定复查范围和停止条件

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:20%"><col style="width:34%"><col style="width:46%"></colgroup>
<thead><tr><th scope="col">课程建议</th><th scope="col">这一轮读什么</th><th scope="col">怎样处理</th></tr></thead>
<tbody>
<tr><th scope="row">首轮 · 全量</th><td>冻结基线、候选、验收条件</td><td>各自独立评审，按根因去重，为每项记录触发方式和关闭条件</td></tr>
<tr><th scope="row">修复后 · 增量</th><td>读上次候选到新提交的差异</td><td>复跑原反例，查修复引入的回归，已关闭项有新证据才重开</td></tr>
<tr><th scope="row">范围变化 · 重审</th><td>比较新旧规格、基线和受影响路径</td><td>标明失效结论，重审受影响范围，组合版本重跑必需检查</td></tr>
<tr><th scope="row">退出 · 明确结果</th><td>看阻塞项、验证缺口和剩余预算</td><td>证据齐全才交审批。反复争议、无进展或耗尽预算，停下交人裁决</td></tr>
</tbody>
</table>
<p class="delivery-take">Claude Code 团队在三轮后提示重新评估方案。轮次上限负责停止循环，验收条件决定能否放行。</p>
<div class="delivery-credit">资料　<a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">Anthropic · 评审改进</a> · <a href="https://docs.bmad-method.org/build/review-a-change/" target="_blank" rel="noopener">BMad · 代码评审</a> · <a href="https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md" target="_blank" rel="noopener">receiving-code-review</a></div>
</div>

<!--
将每条反馈绑定根因、受审提交、依据、处理人和复测结果。下一轮先核对旧结论，再查新改动。若争议在意图，退回规格。若两个修复反复抵消，保留证据并重评设计。第三轮的处理来自原文，表格是课程建议。

资料　[Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better) · [BMad · 代码评审](https://docs.bmad-method.org/build/review-a-change/) · [receiving-code-review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "评审轮次减少，漏掉的问题有没有增加？"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 评审轮次减少，漏掉的问题有没有增加？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/code-review-convergence.png" alt="灰色为调整前，橙色为调整后。一轮通过从 65% 到 78%，至少五轮从 8.9% 到 1.5%，平均轮数从 2.08 到 1.32。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">原图截图 · Anthropic · 评审改进</a></figcaption></figure>
<aside><p><b>先对照灰色和橙色</b>一轮通过从 65% 升至 78%。至少五轮从 8.9% 降至 1.5%。平均轮数降至 1.32。</p><p><b>再查图外的结果</b>同时追踪回退、事故和误报。只看轮次，无法判断评审质量是否提高。</p></aside>
</div>

<!--
图中是 Claude Code 团队调整评审方式前后的对比。平均值从 2.08 变为 1.32，仍要单看多轮返工的比例。项目规模、改动类型和风险分布也会影响结果。接着用已知事故检查评审究竟漏了什么。

资料　[Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
-->

---
layout: explain
class: lesson-page
title: "把线上漏检变成评审者的回归检查"
---

::header::

<p class="course-topic">第 05 节　/　评审与验收</p>

# 把线上漏检变成评审者的回归检查

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/code-review-incident-eval.png" alt="事故或回退由专家确认后加入评测集，修改评审者后每日重跑评测，按结果决定保留或放弃调整。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">原图截图 · Anthropic · 评审改进</a></figcaption></figure>
<aside><p><b>沿上排建立评测集</b>从事故或回退追到出错改动，由专家确认缺陷、位置和触发条件。</p><p><b>沿下排比较版本</b>改提示、工具或模型后，重放同一批改动。既查漏报，也用已知无问题的改动查误报。</p></aside>
</div>

<!--
产品回归测试检查修复后的行为。评审评测则重放引入问题的差异，隐藏事后答案，看评审者能否识别缺陷。原文用每日评测比较变化。即使能检出历史缺陷，当前候选与其他改动合在一起会怎样，仍要实际验证。

资料　[Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
-->

---
layout: explain
class: lesson-page
title: "在 GitHub 上核对 PR 的版本和必需检查"
---

::header::

<p class="course-topic">第 06 节　/　合入与部署</p>

# 在 GitHub 上核对 PR 的版本和必需检查

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:62%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">在关联 PR 的分支上运行</th><th scope="col">怎样读结果</th></tr></thead>
<tbody>
<tr><th scope="row"><code>gh pr view --json baseRefOid,headRefOid,reviewDecision</code></th><td>分别记下目标和来源分支的提交标识，核对评审结论</td></tr>
<tr><th scope="row"><code>gh pr checks --required --watch</code></th><td>跟踪必需项，区分失败、待定和跳过</td></tr>
<tr><th scope="row"><code>gh pr checks --required --json name,state,link</code></th><td>按失败项的链接找到对应的 Actions 运行，外部 CI 转去其平台</td></tr>
<tr><th scope="row"><code>gh run view &lt;run-id&gt; --log-failed</code></th><td>查失败步骤，改用 <code>--log</code> 核对实际检出的提交</td></tr>
</tbody>
</table>
<p class="delivery-take">合入队列生成新的组合提交时，另查该提交的检查结果。原 PR 的绿色状态只覆盖原受检对象。</p>
<div class="delivery-credit">资料　<a href="https://cli.github.com/manual/gh_pr_view" target="_blank" rel="noopener">gh pr view</a> · <a href="https://cli.github.com/manual/gh_pr_checks" target="_blank" rel="noopener">gh pr checks</a> · <a href="https://cli.github.com/manual/gh_run_view" target="_blank" rel="noopener">gh run view</a></div>
</div>

<!--
先登录 GitHub CLI。评审状态为空或没有必需项时，回查仓库规则。从 Actions 链接中取 runs 后的运行 ID。工作流可能检出临时合并提交，按完整日志确认。目标或来源更新后重新核对。

资料　[gh pr view](https://cli.github.com/manual/gh_pr_view) · [gh pr checks](https://cli.github.com/manual/gh_pr_checks) · [gh run view](https://cli.github.com/manual/gh_run_view) · [GitHub Actions · pull_request](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request)
-->

---
layout: explain
class: lesson-page folio process
title: "谁来批准这次合入"
---

::header::

<p class="course-topic">第 06 节　/　合入与部署</p>

# 谁来批准<br>这次合入

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/code-review-life-of-a-change.png" alt="Claude Code 团队的变更从提交前自检经过必需检查、评审、人工审批和合入队列，到灰度发布和回退。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#the-life-of-a-change" target="_blank" rel="noopener">原图截图 · Anthropic · 变更全程</a></figcaption></figure>
<aside><p><b>找到橙色菱形</b>Claude Code 团队对可信作者的改动按风险分档。低、中、高风险分别需 0、1、2 人审批。</p><ProjectionDetail source="/figures/spec/code-review-life-of-a-change.png" :region="[0, 697, 537, 84]" alt="橙色菱形标注按风险审批" /><p><b>再看合入队列</b>敏感路径会提高门槛，Agent 不计入人数。获批后仍要复验组合版本。</p></aside>
</div>

<!--
原图是这个仓库的策略。非可信作者需要他人批准，部分路径有最低审批要求。批准要对应受审提交，后续改动无法确认仍在授权内时就重新审批。项目可先从严格规则开始，再依据事故和回退记录调整。

资料　[Anthropic · 变更全程](https://claude.dev/blog/solving-code-review-at-anthropic/#the-life-of-a-change) · [Anthropic · 按风险审批](https://claude.dev/blog/solving-code-review-at-anthropic/#5-human-approval-scaled-by-risk)
-->

---
layout: explain
class: lesson-page
title: "候选组合变化后的证据"
---

::header::

<p class="course-topic">第 06 节　/　合入与部署</p>

# 候选组合变化后的证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/gitlab-combined-pipelines.png" alt="三条流水线在目标分支上分别检查 A、A 加 B、A 加 B 加 C，各自的候选组合不同。" /><figcaption><a href="https://docs.gitlab.com/ci/pipelines/merge_trains/#merge-train-workflow" target="_blank" rel="noopener">原图截图 · GitLab · Merge train</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>对照三条流水线</b>同一目标分支上分别检查 A、A＋B、A＋B＋C。每份结果绑定各自的组合。</p><p><b>课程补充 · 组合变化</b>基线或前序变更改变时，核对接口与依赖，在新候选上重跑必需检查。</p></aside>
</div>

<!--
各分支单独通过，组合仍可能失败。移除前序改动后，重建候选并复跑必需检查。缺结果先补证，环境受阻先排障，行为偏离规格才返修。记录规格、受检提交和制品摘要。部署另查环境保护规则和目标授权。

资料　[GitHub · 合入队列](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) · [Anthropic · 产品检查与配置评测](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s4)
-->

---
layout: explain
class: lesson-page
title: "在 Kubernetes 上核对实际运行的版本"
---

::header::

<p class="course-topic">第 06 节　/　合入与部署</p>

# 在 Kubernetes 上核对实际运行的版本

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:70%"><col style="width:30%"></colgroup>
<thead><tr><th scope="col">在已授权的环境中只读核验</th><th scope="col">对照发布记录</th></tr></thead>
<tbody>
<tr><th scope="row"><code>kubectl config current-context</code></th><td>读出上下文名称，另查集群地址和命名空间</td></tr>
<tr><th scope="row"><code>kubectl rollout status deployment/&lt;name&gt; -n &lt;ns&gt; --revision=&lt;n&gt;</code></th><td>跟踪指定修订。若已被替代，停下核对最新发布决定</td></tr>
<tr><th scope="row"><code>kubectl get rs,pods -n &lt;ns&gt; -l '&lt;selector&gt;' -o yaml</code></th><td>按修订号定位副本集，再查 Pod 归属</td></tr>
<tr><th scope="row"><code>kubectl get pod &lt;pod&gt; -n &lt;ns&gt; -o yaml</code></th><td>逐容器核对状态里的 <code>imageID</code> 和制品记录</td></tr>
</tbody>
</table>
<p class="delivery-take">用实际值替换尖括号占位符。副本就绪、制品核对无误后，从实际入口做冒烟检查，失败就暂停放量。</p>
<div class="delivery-credit">资料　<a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/" target="_blank" rel="noopener">kubectl config current-context</a> · <a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/" target="_blank" rel="noopener">kubectl rollout status</a> · <a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/" target="_blank" rel="noopener">kubectl get</a> · <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" target="_blank" rel="noopener">Deployment</a></div>
</div>

<!--
用 kubectl config view --minify 核对集群。查 Deployment 的 UID、修订注解和选择器。指定获批修订号，0 代表最新修订。沿两级 ownerReferences 核对归属，多平台镜像再查平台摘要。无法对应就暂停开放。

资料　[kubectl config current-context](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/) · [kubectl rollout status](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/) · [kubectl get](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/) · [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [kubectl config view](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_view/) · [标签选择器](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/) · [对象归属](https://kubernetes.io/docs/concepts/overview/working-with-objects/owners-dependents/)
-->

---
layout: explain
class: lesson-page folio process
title: "灰度与对照决定放量范围"
---

::header::

<p class="course-topic">第 06 节　/　合入与部署</p>

# 灰度与对照<br>决定放量范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/google-sre-canary-by-version.webp" alt="同一时间轴上，紫线为候选版本，绿线为线上版本。纵轴按对数刻度显示 HTTP 500 错误占比。" /><figcaption>原图 · <a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">Google SRE Workbook · 图 16-4</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>按版本比较</b>纵轴为 HTTP 500 错误占比，按对数刻度读。紫色候选版升至约 20%，绿色线上版低于 1%。小流量异常易被总量掩盖。</p>
<p><b>先查停止条件</b>触发就按授权暂停。两组可比、信息量足够且达标，才可扩大范围。</p></aside>
</div>

<!--
按同一窗口和口径分别核对流量构成、分母和错误率。分母为零时错误率不可估计。停止条件各自独立判断，无需等待放量所需的信息量。证据不足不放量，仍满足观察条件才继续观察。登记窗口、分母、决定、批准人和恢复记录。
-->

---
layout: explain
class: lesson-page folio
title: "关联同一次操作的证据"
---

::header::

<p class="course-topic">第 06 节　/　线上调查与反馈</p>

# 关联同一次<br>操作的证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/google-trace-explorer.png" alt="左侧显示追踪标识与调用层级，右侧蓝条对应各次调用的起止时间，下方列出所选调用的属性。" /><figcaption>原图 · <a href="https://docs.cloud.google.com/trace/docs/finding-traces#explore" target="_blank" rel="noopener">Google Cloud · Trace Explorer</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>同一条追踪</b>用 Trace ID 查整条链。图中共 8 个 Span，耗时 2.207 秒。沿蓝条找调用，再查下方属性。</p><ProjectionDetail source="/figures/spec/google-trace-explorer.png" :region="[286, 5, 245, 54]" alt="追踪共 8 个 Span，历时 2.207 秒" />
<p><b>跨追踪关联</b>用业务标识关联同一次操作。版本和时间窗口只能缩小范围。</p></aside>
</div>

<!--
达到停止条件先按授权控制影响。记录异常版本、窗口和影响范围，提出可反驳的假设。只读调查也有授权范围和时间预算。按业务标识关联追踪，核对请求与最终状态。能稳定复现时再按提交二分。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Spec Kit](https://github.github.com/spec-kit/) · [Spec Kit · Agentic SDD](https://github.github.com/spec-kit/reference/agentic-sdd.html) · [Spec Kit · Claude Code](https://github.github.com/spec-kit/integrations/claude.html)
-->

---
layout: explain
class: lesson-page
title: "用可重复的检查定位首次异常提交"
---

::header::

<p class="course-topic">第 06 节　/　线上调查与反馈</p>

# 用可重复的检查定位首次异常提交

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:23%"><col style="width:41%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">调查阶段</th><th scope="col">已知一个正常版本和一个异常版本</th><th scope="col">何时继续</th></tr></thead>
<tbody>
<tr><th scope="row">固定复现条件</th><td>调用 Matt Pocock 的 <code>diagnosing-bugs</code>，记录版本、输入和失败信号</td><td>同一入口在两端稳定得到相反结果</td></tr>
<tr><th scope="row">在干净工作区二分</th><td><code>git bisect start &lt;bad&gt; &lt;good&gt;</code></td><td>先填异常提交，再填正常提交</td></tr>
<tr><th scope="row">逐次判定</th><td><code>git bisect run &lt;script&gt;</code></td><td>约定脚本正常返回 0，异常返回 1，不可测返回 125 跳过</td></tr>
<tr><th scope="row">核实并退出</th><td>记录候选提交，<code>git bisect reset</code></td><td>复核候选和相邻版本，确认触发机制并补回归检查</td></tr>
</tbody>
</table>
<p class="delivery-take">只有能稳定区分好坏、区间内变化方向明确时才做二分。遇到随机失败，先稳定复现条件。</p>
<div class="delivery-credit">资料　<a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md" target="_blank" rel="noopener">diagnosing-bugs</a> · <a href="https://git-scm.com/docs/git-bisect" target="_blank" rel="noopener">git bisect</a></div>
</div>

<!--
可执行脚本放在工作区外，先在好坏两端试跑。仅当前修订不可测时返回 125。命令缺失或权限不足时，让脚本返回 128 中止自动二分，直接传回 127 或 126 可能把脚本故障算作产品回归。跳过临界提交可能只得到候选集合。

资料　[diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) · [git bisect](https://git-scm.com/docs/git-bisect)
-->

---
layout: explain
class: lesson-page
title: "调查结论的分流"
---

::header::

<p class="course-topic">第 06 节　/　线上调查与反馈</p>

# 调查结论的分流

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/anthropic-incident-review.png" alt="故障频道先报告错误率升高，随后提出原因假设并请求回滚。获得同意后报告已回滚，指标恢复并写入复盘。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s6:~:text=Claude%20on%20call%20with%20Claude%20Tag" target="_blank" rel="noopener">原图 · Anthropic · Claude Tag</a></figcaption></figure>
<aside><p><b>沿消息读处理过程</b>22:07 提出原因假设并请示回滚。22:08 获准，22:12 报告已回滚、错误率恢复并写下复盘。</p><p><b>课程补充 · 分流</b>行为符合规格但目标未达，回查意图。规格有误则退回设计，由规格责任人确认。</p></aside>
</div>

<!--
实现偏差按规格修复，环境偏差校正配置，漏检交给 Harness 维护者。修复和补查可以并行，分别登记决定人、复验对象与关闭依据。若规格责任人修订了条款，之前的验收结论还适用吗？
-->

---
layout: explain
class: lesson-page folio
title: "规格变化后复核哪些证据"
---

::header::

<p class="course-topic">第 06 节　/　线上调查与反馈</p>

# 规格变化后<br>复核哪些证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/azure-work-item-links.png" alt="工作项从左侧关联分支、提交和拉取请求，右侧显示构建关联，底部标明发布阶段的关联。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops#traceability-and-linking" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure DevOps</a></figcaption></figure>
<aside><p><b>从左侧工作项出发</b>沿中间三行找分支、提交和拉取请求。向右查构建记录，沿底线查发布阶段。</p><p><b>课程补充 · 条款变化</b>规格责任人确认新边界，追查受影响的计划、候选和检查。授权人复核放行依据。</p></aside>
</div>

<!--
条款变化时，追查关联计划、受检候选和发布记录。判断哪些结果仍有效，哪些必须重跑。再看改进前后的返工、交付时间、失败率和恢复时间。任务范围不同，不能只用往返次数评价质量。

资料　[Anthropic · 跨阶段产物](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
-->

---
layout: explain
class: lesson-page lifecycle-recap
title: "每条验收条件都有对应的任务吗？"
---

::header::

<p class="course-topic">全课回顾　/　规格与任务</p>

# 每条验收条件都有对应的任务吗？

::default::

<LifecyclePath path="spec" />

<div class="recap-links">回看本课　<Link :to="4">确认人（第 4 页）</Link>　·　<Link :to="6">验收条件（第 6 页）</Link>　·　<Link :to="8">委托范围（第 8 页）</Link>　·　<Link :to="14">任务依赖（第 14 页）</Link></div>

<!--
从一条已确认的行为出发，沿图找到规格版本、实施任务和验收方法。预期有歧义，找责任人裁定。计划漏了实现步骤，就补计划。只漏列任务，补齐后复核依赖。待决项只暂停受影响的部分。
-->

---
layout: explain
class: lesson-page lifecycle-recap
title: "提交审批前，要拿出哪些验证证据？"
---

::header::

<p class="course-topic">全课回顾　/　实现与复验</p>

# 提交审批前，要拿出哪些验证证据？

::default::

<LifecyclePath path="proof" />

<div class="recap-links">回看本课　<Link :to="16">独立复现（第 16 页）</Link>　·　<Link :to="23">评审范围（第 23 页）</Link>　·　<Link :to="25">处理意见（第 25 页）</Link>　·　<Link :to="26">多轮复查（第 26 页）</Link></div>

<!--
实施者交回受检提交、复跑入口和实测结果。评审者按同一条验收条件独立检查。发现偏差就记录触发步骤，修复后在新提交上复跑，复查受影响的路径。环境受阻就标为未验证。争议没有进展时交人裁决。
-->

---
layout: explain
class: lesson-page lifecycle-recap
title: "上线后的实际行为符合规格吗？"
---

::header::

<p class="course-topic">全课回顾　/　发布与维护</p>

# 上线后的实际行为符合规格吗？

::default::

<LifecyclePath path="release" />

<div class="recap-links">回看本课　<Link :to="31">候选组合（第 31 页）</Link>　·　<Link :to="32">运行版本（第 32 页）</Link>　·　<Link :to="33">灰度对照（第 33 页）</Link>　·　<Link :to="36">异常分流（第 36 页）</Link></div>

<!--
从受检提交追到实际制品，按同一条验收条件查线上结果。观察不足就维持当前范围，触发停止条件先控制影响。行为符合规格但目标未达，回查意图。第四课接着问，换人或换会话后，怎样判断工单里哪次结果仍然有效？
-->
