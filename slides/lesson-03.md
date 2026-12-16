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

<div class="cover-copy"><p>从一条验收条件<br>追到上线结果。</p><p>按开发步骤选用 CLI 命令和 Skill。把需求拆成任务，用运行结果验收，发布后追查漏检。</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/anthropic-sdlc-bottleneck.png" alt="上下两排沿六个阶段对照。作者将引入 Agent 后缩短的构建阶段标为橙色，前后仍保留需求、评审和发布。" /><figcaption><span>对照橙色构建段。构建提速后，需求、评审和发布仍需交接。</span><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#code-is-no-longer-the-bottleneck" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>

<!--
第二课给出了项目的检查入口。本课让同一条验收条件贯穿任务、测试和发布。每一步都要能说清输入、操作、结果和停下来的条件。图中的阶段宽度表达作者的判断，不能据此估算项目提速比例。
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

<CourseContents />

<!--
计划 14 分钟、设计 19 分钟、构建 18 分钟、测试与评审 24 分钟、部署 12 分钟、维护与回顾 13 分钟。每个阶段按任务选入口，三张流程图串起交接。末尾可以按阶段或工具回查。
-->

---
layout: explain
class: lesson-page folio
title: "跨阶段交接的产物"
---

::header::

<p class="course-topic">第 03 课　/　课程概览</p>

# 跨阶段<br>交接的产物

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/anthropic-software-development-lifecycle.png" alt="左侧依次列出六个阶段，右侧从维护回到计划，形成下一轮工作。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#plays" target="_blank" rel="noopener">原图 · Anthropic · The AI-native SDLC Playbook</a></figcaption></figure>
<aside><p><b>沿右侧顺时针读</b>计划交出意图，设计交出规格，构建产生候选。测试留下验收结论，部署记录版本，维护发现回到计划。</p><p><b>如何理解周期</b>图中的时间对比是作者判断。实际周期需从交接、等待和返工记录中测量。</p></aside>
</div>

<!--
计划确认意图与责任人，设计交出有效规格和决定，构建提交候选差异。测试给出验收结论，部署记录制品、环境与开放决定，维护将调查发现送回计划。小改动可合并记录规格和设计。跨团队、行为有争议或风险高时，单独维护规格和变更记录。
-->

---
layout: explain
class: course-section
title: "Plan · 确认变更意图"
---

::header::

<p class="course-topic">第 01 节　/　Plan</p>

# 确认变更意图

<p class="course-lead">明确现状、目标，<br>以及有权确认边界的人。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/azure-user-story.png" alt="用户故事顶部显示标题和经办人。描述、验收条件及讨论分别记录在左侧。" /><figcaption><span>左上方已有标题，下方的描述<br>和验收条件仍为空白。</span><a href="https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow?view=azure-devops#define-user-stories" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure Boards</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>

<!--
受理意图后，将已确认部分和仍需决定的问题分别交给设计阶段。经办人和有权确认变更的人需要分别核实。
-->

---
layout: explain
class: lesson-page
title: "变更意图与成功口径"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# 变更意图与成功口径

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/sre-availability-window.png" alt="可用性一行按七天计算。分子排除 5xx，分母包含全部 API 请求。下一行给出两种延迟分位数。" /><figcaption><a href="https://sre.google/workbook/implementing-slos/#calculations-for-slis" target="_blank" rel="noopener">原文截图 · Google SRE Workbook · 表 2-2</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>上行 · 可用性</b>七天内，分母统计全部 API 请求，分子排除 5xx。下行另测延迟。</p><p><b>课程补充 · 受理前</b>写清现状、影响范围和目标行为，确认统计窗口与所需事件。</p></aside>
</div>

<!--
第二课讨论了服务指标。这里先确认变更的目标和不涉及的范围，再请受理人核对事件来源。

表中用同一窗口的请求速率求比值。原表分母末尾少一个右括号，只读统计口径。发布后分别核验行为和目标。
-->

---
layout: explain
class: lesson-page
title: "同一个斜杠，背后可能是命令或 Skill"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# 同一个斜杠，背后可能是命令或 Skill

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:17%"><col style="width:27%"><col style="width:29%"><col style="width:27%"></colgroup>
<thead><tr><th scope="col">终端</th><th scope="col">内置命令做什么</th><th scope="col">Skill 从哪里来</th><th scope="col">怎样分辨来源</th></tr></thead>
<tbody>
<tr><th scope="row">Claude Code</th><td><code>/context</code> 查上下文<br><code>/skills</code> 查技能</td><td>内置 <code>/doctor</code><br>可诊断配置并提议修复</td><td>查命令表的 Skill 标记<br>再核对插件和项目目录</td></tr>
<tr><th scope="row">Codex CLI</th><td><code>/permissions</code> 查权限<br><code>/skills</code> 选技能</td><td>内置 <code>$skill-installer</code><br>按需安装其他技能</td><td><code>$</code> 用来点名技能<br>系统与项目均可提供</td></tr>
<tr><th scope="row">OpenCode</th><td><code>/agents</code> 选角色<br><code>/sessions</code> 切会话</td><td><code>skill</code> 工具按需读取<br>已发现的 <code>SKILL.md</code></td><td>自定义命令可覆盖内置<br>查项目和全局配置</td></tr>
<tr><th scope="row">Oh My Pi</th><td><code>/extensions</code> 查来源<br><code>/jobs</code> 看后台任务</td><td>输入 <code>/skill:</code> 查看名称<br>选中后显式调用</td><td><code>/skills installed</code> 只列<br>通过注册表安装的项</td></tr>
</tbody>
</table>
<p class="delivery-take">先核对入口来自哪里，再查它会读写什么。Skill 可以调用工具，也可能修改文件或发起 PR。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://code.claude.com/docs/en/skills#bundled-skills" target="_blank" rel="noopener">Claude · 随附技能</a> · <a href="https://developers.openai.com/codex/skills/" target="_blank" rel="noopener">Codex · 系统技能</a> · <a href="https://opencode.ai/docs/skills/" target="_blank" rel="noopener">OpenCode · Skills</a> · <a href="https://opencode.ai/docs/commands/" target="_blank" rel="noopener">OpenCode · 命令</a> · <a href="https://omp.sh/docs/slash" target="_blank" rel="noopener">omp · 命令</a> · <a href="https://omp.sh/docs/skills" target="_blank" rel="noopener">omp · 技能</a></div>
</div>

<!--
斜杠是交互入口。命令能切模式、开面板或交给模型处理。内置 Skill 是宿主随附的一套操作指引。项目或插件也可能提供同名流程。菜单会随版本、开关和权限变化。下文用 Claude、Codex 和 omp 分别简称 Claude Code、Codex CLI 和 Oh My Pi。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Claude · 随附技能](https://code.claude.com/docs/en/skills#bundled-skills) · [Codex · 系统技能](https://developers.openai.com/codex/skills/) · [OpenCode · Skills](https://opencode.ai/docs/skills/) · [OpenCode · 命令](https://opencode.ai/docs/commands/) · [omp · 命令](https://omp.sh/docs/slash) · [omp · 技能](https://omp.sh/docs/skills)
-->

---
layout: explain
class: lesson-page
title: "四款终端 Agent 如何规划、执行和评审"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# 四款终端 Agent 如何规划、执行和评审

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:20%"><col style="width:20%"><col style="width:33%"><col style="width:27%"></colgroup>
<thead><tr><th scope="col">终端宿主</th><th scope="col">先出计划</th><th scope="col">管理持续目标</th><th scope="col">复核差异</th></tr></thead>
<tbody>
<tr><th scope="row">Claude Code</th><td><code>/plan</code></td><td><code>/goal</code> 查看目标<br><code>/goal clear</code> 清除</td><td><code>/diff</code> 查改动<br><code>/code-review</code> 评审</td></tr>
<tr><th scope="row">Codex CLI</th><td><code>/plan</code></td><td><code>/goal pause</code> 暂停<br><code>/goal clear</code> 清除</td><td><code>/review</code> 选工作区或基线</td></tr>
<tr><th scope="row">OpenCode</th><td><code>/agents</code><br>选择 Plan</td><td><code>/goal pause</code> 暂停<br><code>/goal clear</code> 清除</td><td><code>/review</code> 默认审未提交改动</td></tr>
<tr><th scope="row">Oh My Pi（omp）</th><td><code>/plan</code></td><td><code>/goal show</code> 查进度<br><code>/goal drop</code> 移除</td><td><code>/review</code> 审本地或 PR</td></tr>
</tbody>
</table>
<p class="delivery-take">先确认范围和验收条件。退出计划模式后，用 <code>/goal</code> 加上目标。暂停和清除会产生不同结果。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://opencode.ai/docs/cli/tui" target="_blank" rel="noopener">OpenCode · 终端</a> · <a href="https://opencode.ai/docs/agents/" target="_blank" rel="noopener">OpenCode · Plan</a> · <a href="https://github.com/anomalyco/opencode/blob/dev/packages/tui/src/feature-plugins/prompt/goal.tsx" target="_blank" rel="noopener">OpenCode · Goal</a> · <a href="https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command.ts" target="_blank" rel="noopener">OpenCode · Review</a> · <a href="https://omp.sh/docs/best-practices" target="_blank" rel="noopener">Oh My Pi</a> · <a href="https://omp.sh/docs/goal" target="_blank" rel="noopener">Oh My Pi · Goal</a></div>
</div>

<!--
在当前版本的命令菜单里核对入口。OpenCode 可切回 Build 执行，项目命令可能覆盖同名入口。Oh My Pi 的计划模式与目标模式互斥。暂停可用 /goal resume 接续，清除前要保留进度与未验项。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [OpenCode · 终端](https://opencode.ai/docs/cli/tui) · [OpenCode · Plan](https://opencode.ai/docs/agents/) · [OpenCode · Goal](https://github.com/anomalyco/opencode/blob/dev/packages/tui/src/feature-plugins/prompt/goal.tsx) · [OpenCode · Review](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command.ts) · [Oh My Pi](https://omp.sh/docs/best-practices) · [Oh My Pi · Goal](https://omp.sh/docs/goal)
-->

---
layout: explain
class: lesson-page
title: "Agent 怎样读取一项项目 Skill？"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# Agent 怎样读取一项项目 Skill？

::default::

<div class="atlas wide paired-charts skill-files">
<figure><ProjectionImage src="/figures/spec/opencode-skill.png" alt="OpenCode 官方目录中，一个 Skill 包含 SKILL.md、可选脚本和参考文档。" /><figcaption><a href="https://opencode.ai/docs/skills/" target="_blank" rel="noopener">原文截图 · OpenCode · Skill 目录</a> · <a href="./figures/spec/OPENCODE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure><figure><ProjectionImage src="/figures/spec/opencode-file.png" alt="OpenCode 官方发布技能先读取发布规则，再提出版本建议。用户批准版本后才能运行变更日志脚本。" /><figcaption><a href="https://opencode.ai/docs/skills/" target="_blank" rel="noopener">原文截图 · OpenCode · SKILL.md</a> · <a href="./figures/spec/OPENCODE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>左图找文件</b>项目或插件可带多项 Skill。图中这项把步骤写进 <code>SKILL.md</code>，脚本和参考资料分目录存放。</p><p><b>右图查权限</b>OpenCode 按描述选用技能。原文第 1 步读取发布规则，第 4 步要求用户批准版本后才运行脚本。</p></aside>
</div>

<!--
宿主提供会话、命令、权限和工具。插件或项目初始化可以安装一组 Skill。右图的 description 描述适用任务，Workflow 写明执行次序。先确认来源与宿主支持，再从已安装目录查真实名称。后面列出的 Skill 名不代表四款宿主都有同名内置命令。

资料　[OpenCode · Skills](https://opencode.ai/docs/skills/) · [Superpowers](https://github.com/obra/superpowers) · [Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack)
-->

---
layout: explain
class: lesson-page folio
title: "待决问题与确认人"
---

::header::

<p class="course-topic">第 03 课　/<br>Plan · 确认变更意图</p>

# 待决问题与<br>确认人

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/anthropic-intent-draft.png" alt="意图文档标为草稿。约束限定认证方式，末尾另列第三方定损员是否需要访问权限。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s1:~:text=Capture%20as%20intent.md" target="_blank" rel="noopener">原文截图 · Anthropic · intent.md</a></figcaption></figure>
<aside><p><b>从上往下读</b>开头标明草稿。已限定沿用现有认证，第三方定损员是否需要访问仍待确认。</p><p><b>课程补充 · 谁来定</b>已确认且独立的部分可继续设计。受影响部分等授权人裁定，记录依据与生效版本。</p></aside>
</div>

<!--
文档作者和裁决人可能不同。把已有约束、明确排除的范围和尚未决定的问题分开。查明哪部分工作依赖争议规则，登记冲突、影响范围和确认人。决定后保留未采纳其他依据的理由。
-->

---
layout: explain
class: lesson-page
title: "Matt Pocock 的 Skill 如何把讨论整理成规格"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# Matt Pocock 的 Skill 如何把讨论整理成规格

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:33%"><col style="width:34%"><col style="width:33%"></colgroup>
<thead><tr><th scope="col">按需调用</th><th scope="col">交给 Agent 的工作</th><th scope="col">人来确认什么</th></tr></thead>
<tbody>
<tr><th scope="row"><code>setup-matt-pocock-skills</code></th><td>配置项目的工单系统和标签</td><td>写到哪个项目，谁有发布权限</td></tr>
<tr><th scope="row"><code>grill-with-docs</code></th><td>先查代码，逐个追问决策分支</td><td>统一术语，记录重要取舍和理由</td></tr>
<tr><th scope="row"><code>to-spec</code></th><td>从讨论中整理规格并创建工单</td><td>核对行为边界和可测试的接口</td></tr>
</tbody>
</table>
<p class="delivery-take">安装前审阅来源。用 <code>npx skills@latest add mattpocock/skills</code> 选择宿主和所需 Skill。</p>
<div class="delivery-credit">资料　<a href="https://github.com/mattpocock/skills" target="_blank" rel="noopener">Matt Pocock · Skills</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md" target="_blank" rel="noopener">setup-matt-pocock-skills</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md" target="_blank" rel="noopener">grill-with-docs</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md" target="_blank" rel="noopener">to-spec</a></div>
</div>

<!--
这些是第三方 Skill，菜单中的前缀随宿主变化。未获写入授权时，只整理本地草稿。grill-with-docs 会更新术语表和架构决策记录。to-spec 会发布到配置的工单系统，若仓库已有正式规格，就在工单中引用它，避免两份定义分叉。

资料　[Matt Pocock · Skills](https://github.com/mattpocock/skills) · [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) · [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) · [to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "pstack 先查现状，再确定改动会影响谁"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# pstack 先查现状，再确定改动会影响谁

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:24%"><col style="width:33%"><col style="width:43%"></colgroup>
<thead><tr><th scope="col">Cursor 中的 Skill</th><th scope="col">适用问题</th><th scope="col">需要交回的证据</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/how</code></th><td>现在怎样运行？</td><td>从入口到结果的调用路径、数据变化</td></tr>
<tr><th scope="row"><code>/why</code></th><td>当初为什么这样设计？</td><td>能查到的提交、工单和决策，另列未知项</td></tr>
<tr><th scope="row"><code>/blast-radius</code></th><td>还有谁依赖旧行为？</td><td>受影响的调用方，能验证关键假设的运行结果</td></tr>
<tr><th scope="row"><code>/architect</code></th><td>新接口怎么定？</td><td>调用方式、输入输出类型、模块边界</td></tr>
</tbody>
</table>
<p class="delivery-take">用 <code>/poteto-mode</code> 由插件选择流程，或单独调用上表的 Skill。只开放调查所需的资料和运行权限。</p>
<div class="delivery-credit">资料　<a href="https://github.com/cursor/plugins/tree/main/pstack" target="_blank" rel="noopener">Cursor · pstack</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md" target="_blank" rel="noopener">how</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md" target="_blank" rel="noopener">why</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md" target="_blank" rel="noopener">blast-radius</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md" target="_blank" rel="noopener">architect</a></div>
</div>

<!--
已有代码先查 how。要改变约束时，why 只查有权限访问的来源。blast-radius 继续追到差异以外的调用方，检查兼容性假设。涉及接口改动时，先从调用者角度核对设计，再把需要人确认的取舍写进规格。

资料　[Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack) · [how](https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md) · [why](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md) · [blast-radius](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) · [architect](https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "计划时，哪些问题能从仓库找到答案？"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# 计划时，哪些问题能从仓库找到答案？

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:14%"><col style="width:31%"><col style="width:30%"><col style="width:25%"></colgroup>
<thead><tr><th scope="col">要做什么</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">外部 Skill 或工作流</th><th scope="col">交给下一步</th></tr></thead>
<tbody>
<tr><th scope="row">查项目规则</th><td>Claude <code>/memory</code> 看约定<br>Codex <code>/init</code> 起草规则</td><td>BMad Method<br><code>bmad-project-context</code></td><td>核对项目指令与检查入口</td></tr>
<tr><th scope="row">找现行行为</th><td>OpenCode 的 <code>Explore</code><br>只读搜索代码</td><td>pstack <code>how</code> 查调用链<br><code>why</code> 追设计依据</td><td>列出相关文件，把推测与已知依据分开</td></tr>
<tr><th scope="row">追问边界</th><td>Claude 或 Codex<br><code>/plan</code> 列出未决问题</td><td>Matt Pocock<br><code>grill-with-docs</code></td><td>明确范围、排除项和确认人</td></tr>
<tr><th scope="row">定下范围</th><td>omp <code>/plan-review</code><br>重开当前计划供批注</td><td>Matt Pocock <code>to-spec</code><br>整理讨论并发布规格</td><td>确认写入位置和权限，保留生效版本</td></tr>
</tbody>
</table>
<p class="delivery-take">仓库能说明当前怎么做。规则该不该变，要由负责这项决定的人确认。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://opencode.ai/docs/agents/" target="_blank" rel="noopener">OpenCode · Plan</a> · <a href="https://omp.sh/docs/slash" target="_blank" rel="noopener">omp · 命令</a> · <a href="https://docs.bmad-method.org/reference/skills-and-agents/" target="_blank" rel="noopener">BMad · 角色与技能</a> · <a href="https://github.com/cursor/plugins/tree/main/pstack" target="_blank" rel="noopener">Cursor · pstack</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md" target="_blank" rel="noopener">grill-with-docs</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md" target="_blank" rel="noopener">to-spec</a></div>
</div>

<!--
有项目说明先读现有文件。Codex 的 /init 会写入 AGENTS.md 草稿，需要复核。Explore 是 OpenCode 子代理。omp 在计划模式下才能重开计划审阅。to-spec 会向已配置的工单系统写入，草拟时可以停在确认前。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [OpenCode · Plan](https://opencode.ai/docs/agents/) · [omp · 命令](https://omp.sh/docs/slash) · [BMad · 角色与技能](https://docs.bmad-method.org/reference/skills-and-agents/) · [Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack) · [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) · [to-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md)
-->

---
layout: explain
class: course-section wide-art
title: "Design · 确认行为规格"
---

::header::

<p class="course-topic">第 02 节　/　Design</p>

# 确认行为规格

<p class="course-lead">把受理意图转成可复查、<br>可引用的行为边界。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/spec/speckit-story.png" alt="GitHub Spec Kit 模板列出优先级、独立测试和 Given、When、Then 验收条件。" /><figcaption><span>先找独立测试，再读验收条件里的<br>起始状态、动作和预期结果。</span><a href="https://github.com/github/spec-kit/blob/main/templates/spec-template.md" target="_blank" rel="noopener">原文截图 · GitHub Spec Kit</a></figcaption></figure>

<!--
图中是官方规格模板的第一项用户故事。先核对价值和优先级，再确认这条行为能否单独验证。把起始条件、触发动作和可观察的结果连起来，才能据此选择检查入口。
-->

---
layout: explain
class: lesson-page
title: "规格的权威记录"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 规格的权威记录

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/atlassian-page-history.png" alt="版本列表将第 4 版标为当前版本，下方列出旧版本，每行都有发布时间和修改人。" /><figcaption><a href="https://confluence.atlassian.com/conf718/page-history-and-page-comparison-views-1129688733.html#PageHistoryandPageComparisonViews-Accessthepagehistory" target="_blank" rel="noopener">原图 · Atlassian · Confluence 页面历史</a></figcaption></figure>
<aside><p><b>左列查版本</b>CURRENT 标出当前第 4 版。Changed By 记录修改人，审批另查。</p><p><b>课程补充 · 确认效力</b>按规格标识核对获批版本和确认人。更新后通知仍引用旧版的团队。</p></aside>
</div>

<!--
每份规格先指定一个权威位置。页面历史能查版本和编辑人，生效依据要查批准记录。区分草案、有效版本和已替代版本。更新时追查计划、实现和检查的引用。

资料　[Anthropic · 规格与设计](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2) · [Anthropic · 权威来源](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Legacy%20systems%20and%20the%20source%20of%20truth) · [GitHub · 委托范围](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped)
-->

---
layout: explain
class: lesson-page
title: "验收条件与规格标识"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 验收条件与规格标识

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/spec/bdd.png" alt="从行为发现、表述与自动化到可运行软件，反馈可以回到前面的活动。" /><figcaption><a href="https://cucumber.io/docs/bdd/" target="_blank" rel="noopener">Cucumber Ltd · BDD 实践原图</a> · <a href="./figures/spec/CUCUMBER-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p>沿橙色路径读，从发现行为、写清条件到自动检查。绿色回路表示运行结果也能推动修订。</p>
<p>给每项条件保留稳定标识、观察位置和规格版本，让候选检查能回指依据。</p></aside>
</div>

<!--
AC 表示验收条件。稳定标识用来跨阶段引用，规格版本说明相应的行为定义。实施计划、检查和候选验收记录都应保留两者及观察位置。同一标识的定义改变后，重新核对依赖它的检查。
-->

---
layout: explain
class: lesson-page
title: "选 SDD 工作流，先看哪一步最需要约束"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 选 SDD 工作流，先看哪一步最需要约束

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:28%"><col style="width:32%"><col style="width:40%"></colgroup>
<thead><tr><th scope="col">工具与适用条件</th><th scope="col">从哪里开始</th><th scope="col">审查什么产物</th></tr></thead>
<tbody>
<tr><th scope="row">Spec Kit · 规格易漏项</th><td><code>specify init --here</code></td><td>核对规格、技术计划、任务三者是否一致</td></tr>
<tr><th scope="row">OpenSpec · 迭代既有行为</th><td><code>openspec init</code></td><td>比对现行行为与变更目录中的增量要求</td></tr>
<tr><th scope="row">Superpowers · 分步交付</th><td><code>brainstorming</code> 先审设计</td><td>查每个任务的文件、断言和验证命令</td></tr>
<tr><th scope="row">BMad · 多角色协作</th><td><code>bmad setup</code> 后选择流程</td><td>沿工单回查需求、架构决定和验收方式</td></tr>
</tbody>
</table>
<p class="delivery-take">同一项行为只指定一份生效规格。其他插件按需补充调查、测试或评审，并引用这份规格。</p>
<div class="delivery-credit">资料　<a href="https://github.github.com/spec-kit/" target="_blank" rel="noopener">Spec Kit</a> · <a href="https://openspec.dev/docs/quickstart" target="_blank" rel="noopener">OpenSpec</a> · <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a> · <a href="https://docs.bmad-method.org/start/how-bmad-works/" target="_blank" rel="noopener">BMad · 工作流</a></div>
</div>

<!--
规格驱动开发简称 SDD。Spec Kit 与 OpenSpec 直接管理规格产物。Superpowers 是可组合的工程技能，BMad 是包含角色和流程的方法体系。前两行是终端初始化命令，后两行在已配置的 Agent 会话中使用。

资料　[Spec Kit](https://github.github.com/spec-kit/) · [OpenSpec](https://openspec.dev/docs/quickstart) · [Superpowers](https://github.com/obra/superpowers) · [BMad · 工作流](https://docs.bmad-method.org/start/how-bmad-works/)
-->

---
layout: explain
class: lesson-page
title: "Spec Kit 怎么在写代码前发现漏项"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# Spec Kit 怎么在写代码前发现漏项

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:30%"><col style="width:34%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">推进工作</th><th scope="col">此时检查什么</th><th scope="col">核对与补漏</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/speckit.specify</code></th><td>读 <code>spec.md</code> 的行为和验收条件</td><td><code>/speckit.clarify</code> 写回答案</td></tr>
<tr><th scope="row"><code>/speckit.plan</code></th><td>查 <code>plan.md</code> 的接口和技术约束</td><td><code>/speckit.checklist</code> 查需求质量</td></tr>
<tr><th scope="row"><code>/speckit.tasks</code></th><td>用 <code>tasks.md</code> 逐条回查规格</td><td><code>/speckit.analyze</code> 找遗漏和冲突</td></tr>
<tr><th scope="row"><code>/speckit.implement</code></th><td>核对实现和测试覆盖了哪些条款</td><td><code>/speckit.converge</code> 追加剩余工作</td></tr>
</tbody>
</table>
<p class="delivery-take">表中沿用文档记法。Codex 使用 <code>$speckit-specify</code>。先读每步产物，再决定是否进入下一步。</p>
<div class="delivery-credit">资料　<a href="https://github.github.com/spec-kit/reference/agentic-sdd.html" target="_blank" rel="noopener">Spec Kit · Agentic SDD</a> · <a href="https://github.github.com/spec-kit/" target="_blank" rel="noopener">Spec Kit</a></div>
</div>

<!--
先用 uv tool install specify-cli 安装，初始化后用 /speckit.constitution 记录项目原则。按需在规划前澄清、拆任务前核对需求、实现前交叉检查。清单查需求表述，测试查实际行为。遇到互斥要求先修规格，再更新计划与任务。

资料　[Spec Kit · Agentic SDD](https://github.github.com/spec-kit/reference/agentic-sdd.html) · [Spec Kit](https://github.github.com/spec-kit/) · [Spec Kit · 安装与调用](https://github.github.com/spec-kit/quickstart.html)
-->

---
layout: explain
class: lesson-page
title: "OpenSpec 2.x 如何改动已有行为"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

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
<p class="delivery-take">发现提案不符，先用 <code>/openspec-update-change</code> 修订。Codex 使用 <code>$openspec-propose</code> 等入口。</p>
</div>

<!--
原图中 proposal 解释动机，specs 只写本次变化，design 按需加入，tasks 指向实现步骤。把增量与现行条款对照阅读。行为边界有争议就退回提案。维护阶段再看验收后的归档结果。

资料　[OpenSpec](https://openspec.dev/docs/quickstart) · [OpenSpec · 2.x](https://openspec.dev/docs/upgrade-to-2) · [OpenSpec · Skills](https://openspec.dev/docs/skills)
-->

---
layout: explain
class: lesson-page
title: "BMad 什么时候需要多角色协作？"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# BMad 什么时候需要多角色协作？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/bmad-delivery-loop.png" alt="BMad v7 原图中，明确的小改动直达 Build & Verify，复杂工作经澄清、设计、拆分再进入构建，复盘回到计划。" /><figcaption><a href="https://github.com/bmad-code-org/BMAD-METHOD" target="_blank" rel="noopener">原图 · BMad Method v7</a> · <a href="./figures/spec/BMAD-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>上方 · 小改动</b>开发者用 <code>bmad-build</code> 计划、实施和验证。</p><p><b>下方 · 复杂需求</b>先澄清和设计，拆成工单再逐项实施。</p></aside>
</div>

<!--
原图来自 BMad Method v7。用 bmad setup 配置已安装的模块。先确定这次变更缺的是业务决定、接口约束还是实施任务，调用相应角色。每一步都应当能说明哪份输入已确认，剩下哪些问题会阻塞工作。

资料　[BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) · [BMad · 工作流](https://docs.bmad-method.org/start/how-bmad-works/) · [BMad · 安装](https://docs.bmad-method.org/start/install-bmad/)
-->

---
layout: explain
class: lesson-page
title: "BMad 从项目约束走到可实施的工单"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# BMad 从项目约束走到可实施的工单

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:33%"><col style="width:32%"><col style="width:35%"></colgroup>
<thead><tr><th scope="col">v7 入口</th><th scope="col">交给哪个角色或流程</th><th scope="col">继续前检查</th></tr></thead>
<tbody>
<tr><th scope="row"><code>bmad-project-context</code></th><td>整理或审查项目约束</td><td><code>AGENTS.md</code> 与现行检查一致吗？</td></tr>
<tr><th scope="row"><code>bmad-agent-pm</code></th><td>产品经理写需求，确认边界</td><td>目标、排除项、成功条件明确吗？</td></tr>
<tr><th scope="row"><code>bmad-agent-architect</code></th><td>架构师核对跨模块的决定</td><td>接口与恢复约束是否有依据？</td></tr>
<tr><th scope="row"><code>bmad-agent-po</code></th><td>产品负责人把大项拆成用户故事</td><td>依赖、条款和验收方式可追溯吗？</td></tr>
</tbody>
</table>
<p class="delivery-take">工单就绪后，用 <code>bmad-build</code> 交互实施。第四课第 31–33 页讲 BMad Loop 如何跨会话接续工单。</p>
<div class="delivery-credit">资料　<a href="https://docs.bmad-method.org/reference/skills-and-agents/" target="_blank" rel="noopener">BMad · 角色与技能</a> · <a href="https://docs.bmad-method.org/start/how-bmad-works/" target="_blank" rel="noopener">BMad · 工作流</a> · <a href="https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build/SKILL.md" target="_blank" rel="noopener">bmad-build</a> · <a href="https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md" target="_blank" rel="noopener">bmad-build-auto</a></div>
</div>

<!--
名字中带 agent 的入口加载角色，由人选取角色提供的流程。项目上下文和构建技能直接执行任务。工单要绑定需求标识、设计决定与验收条件。缺少业务决定时，先退回确认，自动构建不会替团队裁定分歧。

资料　[BMad · 角色与技能](https://docs.bmad-method.org/reference/skills-and-agents/) · [BMad · 工作流](https://docs.bmad-method.org/start/how-bmad-works/) · [bmad-build](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build/SKILL.md) · [bmad-build-auto](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build-auto/SKILL.md)
-->

---
layout: explain
class: lesson-page folio
title: "技术方案的内容与深度"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 技术方案的内容与深度

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/arc42-design-canvas.png" alt="画布中下方左侧是业务上下文，右侧是组件。上方列出关键决策，底部列出风险和缺失的信息。" /><figcaption>原图 · <a href="https://canvas.arc42.org/architecture-communication-canvas" target="_blank" rel="noopener">Gernot Starke、Patrick Roos 与 arc42 贡献者 · 架构沟通画布</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>先看中下方两栏</b>左边查业务边界，右边找组件与职责。上移核对关键决策，下移检查风险。</p>
<p><b>按问题补足视图</b>结构图说明职责和依赖。先后顺序或恢复条件另用时序图、状态图说明。</p></aside>
</div>

<!--
视图深度取决于待作的决定。用组件图查内部职责，用容器图查运行边界间的通信，用系统上下文图查外部依赖。定位实现细节再读代码。重试顺序和恢复条件需要行为依据。记录方案取舍、质量约束与风险。
-->

---
layout: explain
class: lesson-page folio report
title: "契约、状态转换与恢复"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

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
title: "Superpowers 怎样把设计交给实现者"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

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
图中来自 writing-plans 的步骤粒度要求。按可验收结果划分任务，每步只做一件能检查的事。隔离工作目录前确认分支策略。先跑基线，避免把已有失败归到本次实现。提交仍按仓库权限执行。

资料　[writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md) · [brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) · [using-git-worktrees](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md) · [Superpowers](https://github.com/obra/superpowers)
-->

---
layout: explain
class: lesson-page
title: "设计时，怎样把会话计划变成可检查的规格？"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 设计时，怎样把会话计划变成可检查的规格？

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:14%"><col style="width:28%"><col style="width:34%"><col style="width:24%"></colgroup>
<thead><tr><th scope="col">要做什么</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">外部 Skill 或工作流</th><th scope="col">交给下一步</th></tr></thead>
<tbody>
<tr><th scope="row">比较方案</th><td>Claude <code>/branch</code> 或<br>Codex <code>/fork</code> 分出对话</td><td>Superpowers<br><code>brainstorming</code></td><td>比较约束与代价，记录采纳理由</td></tr>
<tr><th scope="row">定行为边界</th><td>OpenCode 选 <code>Plan</code><br>核对现有接口和依赖</td><td>Spec Kit <code>speckit.clarify</code><br>或 OpenSpec 的提案流程</td><td>把确认结果写回规格或待批提案</td></tr>
<tr><th scope="row">写实施计划</th><td>Claude 或 Codex<br><code>/plan</code> 先列实现路径</td><td>Superpowers <code>writing-plans</code><br>或 Spec Kit <code>speckit.plan</code></td><td>标出改动顺序、接口和验证方式</td></tr>
<tr><th scope="row">检查漏项</th><td>omp <code>/plan-review</code><br>给最新计划加批注</td><td>Spec Kit <code>speckit.analyze</code><br>对照规格、计划和任务</td><td>未覆盖的条款回到计划或任务清单</td></tr>
</tbody>
</table>
<p class="delivery-take">对话分支不会自动隔离文件。若要同时改代码，先隔离工作区。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://opencode.ai/docs/agents/" target="_blank" rel="noopener">OpenCode · Plan</a> · <a href="https://omp.sh/docs/review" target="_blank" rel="noopener">omp · 评审</a> · <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a> · <a href="https://github.github.com/spec-kit/" target="_blank" rel="noopener">Spec Kit</a> · <a href="https://openspec.dev/docs/quickstart" target="_blank" rel="noopener">OpenSpec</a></div>
</div>

<!--
前两列入口可以择用或衔接。分叉对话仅用于比较方案。Spec Kit 先生成 tasks.md 再分析三份文档。出现未确认的产品规则就回到责任人，不把对话里的推断直接写成生效要求。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [OpenCode · Plan](https://opencode.ai/docs/agents/) · [omp · 评审](https://omp.sh/docs/review) · [Superpowers](https://github.com/obra/superpowers) · [Spec Kit](https://github.github.com/spec-kit/) · [OpenSpec](https://openspec.dev/docs/quickstart)
-->

---
layout: explain
class: lesson-page skill-path
title: "从规格到任务清单，什么时候要返工？"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 从规格到任务清单，什么时候要返工？

::default::

<LifecyclePath path="spec" />

<div class="delivery-credit">课程整理　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://github.github.com/spec-kit/" target="_blank" rel="noopener">Spec Kit</a> · <a href="https://github.github.com/spec-kit/reference/agentic-sdd.html" target="_blank" rel="noopener">Spec Kit · Agentic SDD</a></div>

<!--
这条路径选用 Claude Code 和已安装的 Spec Kit。先查项目约束，再起草规格并确认歧义。技术计划获批后才生成任务。分析发现漏项时，回到对应文档修正，重新生成受影响的任务再检查。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Spec Kit](https://github.github.com/spec-kit/) · [Spec Kit · Agentic SDD](https://github.github.com/spec-kit/reference/agentic-sdd.html)
-->

---
layout: explain
class: course-section wide-art
title: "Build · 拆分任务与实现"
---

::header::

<p class="course-topic">第 03 节　/　Build</p>

# 拆分任务与实现

<p class="course-lead">依据已确认的规格拆分批次，<br>每批都能独立核对。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/azure-boards-develop.png" alt="看板将待办、分析、开发和测试分列，红箭头指向刚移入开发列的工作。" /><figcaption><span>红箭头从分析列指向开发列。<br>交付版本还要另查。</span><a href="https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow?view=azure-devops#update-status-with-the-board-or-taskboard" target="_blank" rel="noopener">原图 · Microsoft Azure Boards</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>

<!--
先确定批次与依赖，再限定委托范围，最后在授权边界内做改动并复跑。看板列表示工作状态，不能替代提交和检查记录。
-->

---
layout: explain
class: lesson-page folio
title: "实施计划的批次边界"
---

::header::

<p class="course-topic">第 03 课　/<br>Build · 拆分任务与实现</p>

# 实施计划的<br>批次边界

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/anthropic-plan-proof.png" alt="实施计划列出修改文件和三步顺序，先加接口，再接入面板和导航。下方列有风险、测试和截图依据。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=What%20it%20looks%20like%20%28plan.md%29" target="_blank" rel="noopener">原文截图 · Anthropic · plan.md</a></figcaption></figure>
<aside><p><b>先读顺序，再读证据</b>先加接口，再接面板和导航。末尾要求测试覆盖四种状态，截图与获批设计一致。</p><p><b>课程补充 · 划分批次</b>按可独立核验的产物分批。后续工作依赖的产物通过检查后才能接续。</p></aside>
</div>

<!--
计划列出文件、顺序、风险和证明方法。三个步骤是否独立成批，取决于批末能交付什么。写明每批的前置依赖、预期结果和检查入口。实施路径变化时更新计划，预期行为变化由规格责任人重新确认。
-->

---
layout: explain
class: lesson-page
title: "用 to-tickets 拆出可独立验收的任务"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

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
图中第一条强调纵向贯通。先用已确认的规格或父工单调用 Matt Pocock 的 to-tickets，检查每张工单是否标明依赖、验收条件和父项。发单需要写入授权。任务能独立验证，仍可能争用同一文件。

资料　[to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) · [Matt Pocock · Skills](https://github.com/mattpocock/skills)
-->

---
layout: explain
class: lesson-page
title: "Matt Pocock 的任务图如何决定并行顺序"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# Matt Pocock 的任务图如何决定并行顺序

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/matt-parallel.png" alt="Matt Pocock 为每张工单分配独立工作区，以集成分支为基线，用 TDD 实施并同步最新集成提交。" /><figcaption><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md" target="_blank" rel="noopener">原文截图 · Matt Pocock · implement-spec</a> · <a href="./figures/spec/MATT-POCOCK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:28%"><col style="width:34%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">实施范围</th><th scope="col">谁来做</th><th scope="col">交回前核对</th></tr></thead>
<tbody>
<tr><th scope="row"><code>implement</code></th><td>按规格或工单完成一项改动</td><td>约定测试入口，执行 TDD 和评审</td></tr>
<tr><th scope="row"><code>implement-spec</code></th><td>每张就绪工单用独立工作区</td><td>交回前同步最新集成提交</td></tr>
<tr><th scope="row">集成分支</th><td>合入后重查哪些工单已就绪</td><td>汇合后审完整差异，复验组合行为</td></tr>
</tbody>
</table>
<p class="delivery-take">图中要求每张工单有独立分支。并行前再查共享状态，相互依赖的任务串行。</p>
</div>

<!--
原文中的 implement-spec 面向已拆分的整份规格。每项工单在新上下文实施，合并后再更新可执行集合。它可能创建 PR、合并分支并更新工单，调用前核对授权。单项验证不能替代集成验证。

资料　[implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) · [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) · [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "一次委托的输入、范围与证据"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 一次委托的输入、范围与证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/anthropic-verifier.png" alt="核验者可用 Bash 和 Read。任务要求核对行为，报告实际运行、观察结果和偏差，并明确禁止修复。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=Parallel%20sessions%20and%20subagents" target="_blank" rel="noopener">原文截图 · Anthropic · verifier.md</a></figcaption></figure>
<aside><p><b>先看工具，再看末句</b>可用 Bash 和 Read。报告执行步骤、实测结果和偏差，不做修复。</p><p><b>课程补充 · 交回证据</b>把差异、复跑入口和实测绑定到同一候选。若要越界，先停下确认。</p></aside>
</div>

<!--
分别约定可读资料和获准动作。工具可用不代表已获修改授权。委托前核对规格、基线和环境，交回已做检查与待决项。换会话后复核授权和旧结果的适用性。
-->

---
layout: explain
class: lesson-page
title: "Superpowers 何时拆会话，何时连续执行"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# Superpowers 何时拆会话，何时连续执行

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:35%"><col style="width:29%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">执行方式</th><th scope="col">适用条件</th><th scope="col">复核位置</th></tr></thead>
<tbody>
<tr><th scope="row"><code>executing-plans</code></th><td>改动紧密相连，适合保留上下文</td><td>同一会话依次实施，最后请独立评审者看整个分支</td></tr>
<tr><th scope="row"><code>subagent-driven-development</code></th><td>任务边界清楚，宿主可委派子代理</td><td>每项都有新的实现者，逐项核规格和代码质量，最后再审整个分支</td></tr>
<tr><th scope="row"><code>test-driven-development</code></th><td>两条路径都要验证行为</td><td>先确认断言为何失败，再做最小实现，重构后复跑</td></tr>
</tbody>
</table>
<p class="delivery-take">新会话隔离上下文。只有任务之间没有阻塞、写入范围相容时，才考虑并行实施。</p>
<div class="delivery-credit">资料　<a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a> · <a href="https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md" target="_blank" rel="noopener">executing-plans</a> · <a href="https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md" target="_blank" rel="noopener">subagent-driven-development</a> · <a href="https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md" target="_blank" rel="noopener">test-driven-development</a></div>
</div>

<!--
两条路径都读取设计和计划。前者重复传递上下文的成本低，后者更早发现偏差。按任务划分会话并不自动带来并行。交接时记录已完成项、检查输出和阻塞原因，避免后续任务建立在未验收的行为上。

资料　[Superpowers](https://github.com/obra/superpowers) · [executing-plans](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md) · [subagent-driven-development](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) · [test-driven-development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "构建时，怎样选择执行范围和并行方式？"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 构建时，怎样选择执行范围和并行方式？

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:14%"><col style="width:30%"><col style="width:34%"><col style="width:22%"></colgroup>
<thead><tr><th scope="col">要做什么</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">外部 Skill 或工作流</th><th scope="col">交给下一步</th></tr></thead>
<tbody>
<tr><th scope="row">单项实施</th><td>OpenCode 切到 <code>Build</code><br>或 Codex <code>/goal</code> 设目标</td><td>Matt Pocock <code>implement</code><br>或 BMad <code>bmad-build</code></td><td>核对一项工单的差异和测试结果</td></tr>
<tr><th scope="row">分步验证</th><td>Claude <strong class="included">内置</strong> <code>/run</code><br>启动应用，观察行为</td><td>Matt Pocock <code>tdd</code><br>逐条补失败测试再实现</td><td>保留同一检查失败和通过的结果</td></tr>
<tr><th scope="row">并行改动</th><td>Claude <strong class="included">内置</strong> <code>/batch</code><br>按批准的计划分工作区</td><td>Matt Pocock<br><code>implement-spec</code> 看依赖图</td><td>独立修改可分批做，汇合后重跑检查</td></tr>
<tr><th scope="row">追踪执行</th><td>Claude <code>/tasks</code> 看后台<br>Codex <code>/subagents</code> 切线程</td><td>Superpowers<br><code>subagent-driven-development</code></td><td>每项先查规格符合度，再查代码质量</td></tr>
</tbody>
</table>
<p class="delivery-take">同类改动可用 <code>/batch</code>。有依赖的工单只派发就绪项。两种方式都要先确认写入和开 PR 的权限。</p>
<div class="delivery-credit">资料　<a href="https://opencode.ai/docs/agents/" target="_blank" rel="noopener">OpenCode · Plan</a> · <a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md" target="_blank" rel="noopener">implement</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md" target="_blank" rel="noopener">implement-spec</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md" target="_blank" rel="noopener">tdd</a> · <a href="https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build/SKILL.md" target="_blank" rel="noopener">bmad-build</a> · <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a></div>
</div>

<!--
Build 是 OpenCode 的主代理。/run 让 Claude 操作应用，失败测试要另写。/batch 会提出拆分方案，批准后可在隔离工作区执行、运行测试并开 PR。/tasks 和 /subagents 只负责查看或切换，派工由另外的流程完成。

资料　[OpenCode · Plan](https://opencode.ai/docs/agents/) · [Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [implement](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md) · [implement-spec](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md) · [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) · [bmad-build](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-build/SKILL.md) · [Superpowers](https://github.com/obra/superpowers)
-->

---
layout: explain
class: lesson-page
title: "把 /goal 写成能复核的完成条件"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 把 /goal 写成能复核的完成条件

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/cc-goal.png" alt="Claude Code 官方示范把指定目录下的测试和 lint 是否通过一起写入目标。" /><figcaption><a href="https://code.claude.com/docs/en/goal" target="_blank" rel="noopener">原文截图 · Claude Code · Goal</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:24%"><col style="width:37%"><col style="width:39%"></colgroup>
<thead><tr><th scope="col">Claude Code</th><th scope="col">先约定什么</th><th scope="col">怎样判断</th></tr></thead>
<tbody>
<tr><th scope="row">指定范围</th><td>指明测试目录和 lint 步骤</td><td>确认两项检查在当前环境都能执行</td></tr>
<tr><th scope="row">保留证据</th><td>让 Agent 交回命令、输出和版本</td><td>复跑同一检查，查是否跳过或删改测试</td></tr>
<tr><th scope="row">异常退出</th><td>遇到权限不足或判据冲突就暂停</td><td>先查退出原因，列出尚未验证的条件</td></tr>
</tbody>
</table>
<p class="delivery-take">Claude Code 用 <code>/goal clear</code> 清除目标。Codex 还支持 <code>/goal pause</code> 暂停和 <code>/goal resume</code> 恢复。</p>
</div>

<!--
原图直接取自 Claude Code 文档。独立评估器逐轮判断，目标不可达或发生不可恢复的失败也会结束。先看结束原因，再看实际输出。持续目标沿用已有权限，不能替代人的发布授权。

资料　[Claude Code · Goal](https://code.claude.com/docs/en/goal) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/)
-->

---
layout: explain
class: lesson-page
title: "Oh My Pi 的 /goal 和 /loop 怎样停止"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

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
从原图第三行读起，判断下一轮是否继续的是检查命令。命令失败、目标不可达和验收通过要分开记录。先退出计划模式再设目标。执行中用 /goal pause 保留目标，确认不再需要时用 /goal drop 移除。

资料　[Oh My Pi · Goal](https://omp.sh/docs/goal) · [Oh My Pi](https://omp.sh/docs/best-practices)
-->

---
layout: explain
class: lesson-page
title: "用 pstack 排查缺陷，先把失败跑出来"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 用 pstack 排查缺陷，先把失败跑出来

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/pstack-setup.png" alt="pstack 官方说明先选推理预算和模型，再用 poteto-mode。" /><figcaption><a href="https://github.com/cursor/plugins/tree/main/pstack" target="_blank" rel="noopener">原文截图 · Cursor · pstack</a> · <a href="./figures/spec/PSTACK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:30%"><col style="width:29%"><col style="width:41%"></colgroup>
<thead><tr><th scope="col">Cursor 插件</th><th scope="col">何时用</th><th scope="col">用什么结果决定下一步</th></tr></thead>
<tbody>
<tr><th scope="row"><code>/add-plugin pstack</code></th><td>确认来源后安装</td><td>运行 <code>/setup-pstack</code> 选择模型和推理预算</td></tr>
<tr><th scope="row"><code>/poteto-mode</code></th><td>提交症状和复现入口</td><td>先从用户实际遇到问题的入口复现</td></tr>
<tr><th scope="row">逐项排除假设</th><td>根因仍不明确</td><td>加观测点，找能区分不同解释的证据</td></tr>
<tr><th scope="row"><code>/tdd</code></th><td>能快速稳定复现</td><td>先写失败测试，再做最小修复并复测</td></tr>
</tbody>
</table>
<p class="delivery-take">要比较同一问题的不同解法，用 <code>/arena</code>。要分派多份工作并汇总结果，用 <code>/swarm</code>。</p>
</div>

<!--
这里按 Cursor 插件列出调用方式。poteto-mode 会选择适用的工作流程。排查缺陷时先从真实失败入口取得基线。若改用更快的复现方式，要确认它仍触发同一问题。修复后清理临时观测代码。

资料　[Cursor · pstack](https://github.com/cursor/plugins/tree/main/pstack) · [Bug Fix](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/bug-fix.md) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md) · [swarm](https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "按规格实施与复验"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 按规格实施与复验

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/tdd-red-green-refactor.png" alt="红色表示失败的测试，绿色表示通过，重构后再次验证。" /><figcaption><a href="https://intersect-training.org/testing/01-introduction-to-tdd.html" target="_blank" rel="noopener">INTERSECT Training · 测试驱动开发原图</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>Matt Pocock · tdd</b>一次只选一条行为。通过公开接口写断言，确认它因预期的原因失败。</p>
<p><b>先绿，再重构</b>做足以通过的最小改动。重构后复跑相关回归，交回条款标识和前后结果。</p></aside>
</div>

<!--
沿用第二课的红、绿、重构。调用 tdd 前确认接口与行为优先级。先核对失败原因，环境故障不能证明测试抓住了行为偏差。无法自动观察时，约定复核人、观察位置和证据。交接时标出受环境限制而未验证的条款。

资料　[tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)
-->

---
layout: explain
class: course-section
title: "Test · 检查、评审与验收"
---

::header::

<p class="course-topic">第 04 节　/　Test</p>

# 检查、评审与验收

<p class="course-lead">核对同一版本的改动、<br>测试和评审结论。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/azure-test-links.png" alt="左侧选中一次失败测试，右侧工作项列出关联的一条缺陷和两条需求。" /><figcaption><span>左侧选中失败测试，右侧关联了<br>1 条缺陷和 2 条需求。</span><a href="https://learn.microsoft.com/en-us/azure/devops/pipelines/test/requirements-traceability?view=azure-devops#bug-traceability" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure Pipelines</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>

<!--
先确定哪条检查能观察到偏差，再分别核对本地结果与组合版本。评审者独立复核关键行为。验收结论要标明对应的提交和未验证范围。
-->

---
layout: explain
class: lesson-page folio report
title: "验收条件与最早检查点"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 验收条件与<br>最早检查点

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/fowler-test-pyramid.png" alt="金字塔区分单元、服务与界面检查，具体观察位置由行为依赖决定。" /><figcaption><a href="https://martinfowler.com/articles/practical-test-pyramid.html" target="_blank" rel="noopener">Ham Vocke 引述 Mike Cohn · 图 2</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p>从底层向上找能看见目标行为的最早检查点。本地能判定的条件，尽早核验。</p>
<p>需要真实连接或目标环境时，在相应关口记录版本与观察结果。</p>
<div class="sources">延伸阅读　<a href="https://cdn.openai.com/business-guides-and-resources/building-an-ai-native-engineering-team.pdf#page=13" target="_blank" rel="noopener">OpenAI · 工程团队与交付</a></div></aside>
</div>

<!--
选择能观察承诺效果的最早检查点。依赖真实连接或目标环境的行为，仍须在相应边界取证。保留条件标识、受检版本和剩余风险的接受人。风险登记不能替代必需检查。
-->

---
layout: explain
class: lesson-page
title: "评审为什么要分层"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 评审为什么要分层

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/code-review-layers.png" alt="橙点代表缺陷。不同检查层分别拦下部分缺陷，穿过全部层的缺陷需要快速回退。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#layer-by-layer" target="_blank" rel="noopener">原图截图 · Anthropic · 分层检查</a></figcaption></figure>
<aside><p><b>沿橙色虚线读</b>本地验证、必需 CI、AI 评审和安全评审各有盲区。人工审批与合入队列再查风险和组合版本。</p><p><b>课程补充 · 查漏</b>先问哪一层能观察到偏差。若所有检查都漏掉了，还要能止损和回退。</p></aside>
</div>

<!--
Claude Code 团队让多名 Agent 并行找问题，再由核验者逐项复查。安全评审独立运行。图中孔洞表示会漏检，不能从位置或数量推算概率。下一步把本地检查和拉取请求评审分开配置。

资料　[Anthropic · 分层检查](https://claude.dev/blog/solving-code-review-at-anthropic/#layer-by-layer) · [Anthropic · PR 评审](https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request)
-->

---
layout: explain
class: lesson-page
title: "发起 PR 前，先查评审者究竟会看到什么"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 发起 PR 前，先查评审者究竟会看到什么

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:22%"><col style="width:38%"><col style="width:40%"></colgroup>
<thead><tr><th scope="col">检查对象</th><th scope="col">本地操作</th><th scope="col">先排除什么问题</th></tr></thead>
<tbody>
<tr><th scope="row">工作区</th><td><code>git status --short</code><br><code>git diff</code> 与 <code>git diff --cached</code></td><td>漏掉新文件，或只查了未暂存部分</td></tr>
<tr><th scope="row">分支已提交的改动</th><td><code>git diff &lt;base&gt;...HEAD</code></td><td>核对目标分支和共同祖先，排除无关改动</td></tr>
<tr><th scope="row">自检结果</th><td>按仓库说明运行测试、构建和 lint</td><td>确认检查实际执行，标出跳过项和失败项</td></tr>
<tr><th scope="row">独立复核</th><td>新会话读规格与差异，或用 pstack 的 <code>/interrogate</code></td><td>复跑触发命令。只报告能验证的问题，附位置、命令和输出</td></tr>
</tbody>
</table>
<p class="delivery-take">把 <code>&lt;base&gt;</code> 换成已更新的目标分支引用。三点比较只包含从共同祖先到 HEAD 的已提交差异。</p>
<div class="delivery-credit">资料　<a href="https://git-scm.com/docs/git-status" target="_blank" rel="noopener">git status</a> · <a href="https://git-scm.com/docs/git-diff" target="_blank" rel="noopener">git diff</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md" target="_blank" rel="noopener">interrogate</a> · <a href="https://claude.dev/blog/solving-code-review-at-anthropic/#1-the-work-is-verified-before-anyone-else-looks" target="_blank" rel="noopener">Anthropic · 提交前验证</a></div>
</div>

<!--
先看工作区状态。未跟踪文件不会出现在普通 diff 里。提交后再对照目标分支审查完整差异。新会话不给实现者的推断，只提供范围、验收条件和验证入口。interrogate 在获准环境中复跑给出证据，不直接修复。

资料　[git status](https://git-scm.com/docs/git-status) · [git diff](https://git-scm.com/docs/git-diff) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [Anthropic · 提交前验证](https://claude.dev/blog/solving-code-review-at-anthropic/#1-the-work-is-verified-before-anyone-else-looks)
-->

---
layout: explain
class: lesson-page
title: "评审时，先选要回答的问题"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 评审时，先选要回答的问题

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:15%"><col style="width:31%"><col style="width:31%"><col style="width:23%"></colgroup>
<thead><tr><th scope="col">要做什么</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">外部 Skill 或工作流</th><th scope="col">交给下一步</th></tr></thead>
<tbody>
<tr><th scope="row">改了哪里</th><td>Codex <code>/diff</code> 或 omp <code>/git</code><br>核对工作区差异</td><td>pstack <code>blast-radius</code><br>从改动追到受影响的调用</td><td>列出审查范围、基线和待查路径</td></tr>
<tr><th scope="row">引入了什么缺陷</th><td>Claude <strong class="included">内置</strong> <code>/code-review</code><br>或 OpenCode <code>/review</code></td><td>Matt Pocock <code>code-review</code><br>或 BMad <code>bmad-code-review</code></td><td>逐条给出触发条件、位置和后果</td></tr>
<tr><th scope="row">能否复现</th><td>Claude <strong class="included">内置</strong> <code>/verify</code><br>构建、运行并观察结果</td><td>pstack <code>interrogate</code><br>在独立环境主动找反例</td><td>记录预期、实测和复跑命令</td></tr>
<tr><th scope="row">修后还错吗</th><td>omp <code>/annotate</code> 回传意见<br><code>/review</code> 重审新差异</td><td>Superpowers<br><code>receiving-code-review</code></td><td>先核实争议，再复跑失败检查和回归测试</td></tr>
</tbody>
</table>
<p class="delivery-take">Claude 和 Matt 都提供 <code>code-review</code>。先查来源、受审版本和写入权限。Claude 加 <code>--fix</code> 会改代码。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command.ts" target="_blank" rel="noopener">OpenCode · Review</a> · <a href="https://omp.sh/docs/review" target="_blank" rel="noopener">omp · 评审</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md" target="_blank" rel="noopener">blast-radius</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md" target="_blank" rel="noopener">code-review</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md" target="_blank" rel="noopener">interrogate</a> · <a href="https://docs.bmad-method.org/build/review-a-change/" target="_blank" rel="noopener">BMad · 代码评审</a> · <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a></div>
</div>

<!--
看差异、提出缺陷、运行复现和验证修复是四个动作。Claude 的 /review 是 /code-review 的别名，附加 --fix 可改代码。OpenCode 默认审未提交改动。只读评审应保持候选固定，修复后再开新一轮。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [OpenCode · Review](https://github.com/anomalyco/opencode/blob/dev/packages/core/src/plugin/command.ts) · [omp · 评审](https://omp.sh/docs/review) · [blast-radius](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md) · [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [BMad · 代码评审](https://docs.bmad-method.org/build/review-a-change/) · [Superpowers](https://github.com/obra/superpowers)
-->

---
layout: explain
class: lesson-page
title: "Matt Pocock 的 code-review 分两路查漏"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# Matt Pocock 的 code-review 分两路查漏

::default::

<div class="delivery-page concise spec-ops">
<figure class="spec-source"><ProjectionImage src="/figures/spec/matt-axes.png" alt="Matt Pocock 把评审分为 Standards 和 Spec 两个独立问题。" /><figcaption><a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md" target="_blank" rel="noopener">原文截图 · Matt Pocock · code-review</a> · <a href="./figures/spec/MATT-POCOCK-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<table class="delivery-table">
<colgroup><col style="width:28%"><col style="width:34%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">独立评审</th><th scope="col">给评审者的依据</th><th scope="col">希望找出什么</th></tr></thead>
<tbody>
<tr><th scope="row">Standards · 规范</th><td>固定比较点，读取仓库工程规范</td><td>哪些差异违反明确规则，影响在哪里</td></tr>
<tr><th scope="row">Spec · 行为</th><td>提供原工单、规格和验收条件</td><td>哪些要求被遗漏，哪些实现偏离预期</td></tr>
<tr><th scope="row">汇总</th><td>并列保留两组结论和检查范围</td><td>没有规格就标记该项未审，补齐后重查</td></tr>
</tbody>
</table>
<p class="delivery-take">两位评审者独立看同一份差异。汇总时分别记录规范依据和行为证据，缺一项就标出未审范围。</p>
</div>

<!--
固定起点后，还要记录本次工作区状态和未跟踪文件。两位评审者独立分析，汇总前不交换推断。没有可用规格时，只保留规范维度的结论。审查结论应包含文件、影响和依据，便于下一位复核。

资料　[code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) · [Matt Pocock · Skills](https://github.com/mattpocock/skills) · [Claude Code](https://code.claude.com/docs/en/commands)
-->

---
layout: explain
class: lesson-page
title: "BMad 深度评审让四位评审者分别查什么"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# BMad 深度评审让四位评审者分别查什么

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:34%"><col style="width:30%"><col style="width:36%"></colgroup>
<thead><tr><th scope="col">bmad-code-review</th><th scope="col">各自追问</th><th scope="col">复核时看什么</th></tr></thead>
<tbody>
<tr><th scope="row">Blind Hunter · 独立找错</th><td>从差异本身能推出什么故障？</td><td>沿上下文核对触发路径</td></tr>
<tr><th scope="row">Edge Case Hunter · 边界</th><td>哪条边界或失败路径没处理？</td><td>补上能走到该分支的输入条件</td></tr>
<tr><th scope="row">Verification Gap · 验证缺口</th><td>现有检查能发现行为偏差吗？</td><td>核对断言观察位置和遗漏分支</td></tr>
<tr><th scope="row">Intent Alignment · 意图</th><td>结果与获批需求一致吗？</td><td>把偏差对应到工单、条款和版本</td></tr>
</tbody>
</table>
<p class="delivery-take">用 <code>quick</code> 让单个 Agent 快查，用 <code>thorough</code> 并行深查。只需交接报告时，在调用中指明 <code>no-code</code>。</p>
<div class="delivery-credit">资料　<a href="https://docs.bmad-method.org/build/review-a-change/" target="_blank" rel="noopener">BMad · 代码评审</a> · <a href="https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-code-review/SKILL.md" target="_blank" rel="noopener">bmad-code-review</a></div>
</div>

<!--
bmad-code-review 默认深查，构建内默认快查。先确认受审差异和计划，再逐条核实。修法明确的交付补丁，已有缺陷可登记暂缓，多种合理修法交人决定。本次引入的问题不可按既有缺陷搁置。自动模式可能应用修复。

资料　[BMad · 代码评审](https://docs.bmad-method.org/build/review-a-change/) · [bmad-code-review](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-code-review/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "对抗评审怎样证明一条缺陷成立"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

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
上方是作者给对抗评审者的原始指令。每位评审者都要跑出证据。核验者检查失败是否来自环境、断言或真实行为偏差。多位评审者意见一致也需复跑。interrogate 只报告，不直接应用修复。

资料　[interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [arena](https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md)
-->

---
layout: explain
class: lesson-page folio vertical
title: "同一候选的组合验收"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 同一候选的组合验收

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/gitlab-separate-pipelines.png" alt="A 和 B 分别与目标分支组合时都通过检查，两项一起合入后，目标分支却出现故障。" /><figcaption><a href="https://docs.gitlab.com/ci/pipelines/merge_trains/" target="_blank" rel="noopener">原图截图 · GitLab · 分别检查</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>沿两条路径向下读</b>A、B 分开检查都通过，合入后却发生故障。要按规格复验组合后的行为。</p><p><b>课程补充 · 分开验收</b>产品和 Agent 配置都变时，另用代表任务复验配置。必需检查未通过，暂停放行。</p></aside>
</div>

<!--
执行或回传不明先补证，环境受阻先解除，确认行为偏差后再返修。补证仍指向原候选。环境恢复后重核基线，返修后在新候选重跑必需检查和相关回归。判据冲突交规则责任人。

资料　[Anthropic · 产品检查与配置评测](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s4)
-->

---
layout: explain
class: lesson-page folio
title: "用运行轨迹定位软件偏差"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 用运行轨迹<br>定位软件偏差

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/playwright-failed-test.png" alt="左侧选中出错的点击操作，中央显示当时页面，底部列出定位器错误及匹配的元素。" /><figcaption>原图 · <a href="https://playwright.dev/docs/trace-viewer-intro#viewing-the-trace" target="_blank" rel="noopener">Playwright · Trace Viewer</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先看左侧失败动作</b>底部报错显示定位器匹配了 5 个元素，点击失败。对照中间快照核对目标。</p><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[116, 902, 756, 151]" alt="左侧红色 Click 对应出错的定位操作" /><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[2366, 1791, 614, 50]" alt="定位器匹配了五个元素" />
<p><b>重放失败步骤</b><code>npx playwright show-trace</code> 打开查看器。载入轨迹，再查请求和响应。</p></aside>
</div>

<!--
在已配置的项目中用 npx playwright test --trace on 记录轨迹。用 npx playwright show-trace 打开查看器，载入对应的 trace.zip。先看定位器，再查请求与响应。若记录缺失，标明哪些动作无法确认。

资料　[Playwright · CLI](https://playwright.dev/docs/test-cli) · [Playwright · Trace Viewer](https://playwright.dev/docs/trace-viewer)
-->

---
layout: explain
class: lesson-page
title: "Superpowers 如何处理有争议的评审意见"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# Superpowers 如何处理有争议的评审意见

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/superpowers-response.png" alt="Superpowers 的接收评审流程依次要求读完、理解、核实、评估、回应、逐项实施。" /><figcaption><a href="https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md" target="_blank" rel="noopener">原文截图 · Superpowers · receiving-code-review</a> · <a href="./figures/spec/SUPERPOWERS-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>评审发起方</b><code>requesting-code-review</code> 给出计划、起止提交和检查结果。把阻塞项与可选改进分开。</p><p><b>实现方</b><code>receiving-code-review</code> 先复述争议点，再查实际行为。意见不成立就交回反证，成立则逐项修复复测。</p></aside>
</div>

<!--
原图讲接收反馈。先看全量意见，避免一处修复和其他意见冲突。无法确定预期时先回规格责任人。给评审者提交修改范围、复现命令、修复后证据和仍有争议的项，再决定是否重开评审。

资料　[receiving-code-review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md) · [requesting-code-review](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "PR 评审如何从一条评论走到复验"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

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
Claude Code 的托管评审读取基线分支或默认分支里的 REVIEW.md。先落地规则，再在后续 PR 验证是否生效。反复出现的领域判断写入指引。下一步按是否需要重审，区分修复、回归与范围变化。

资料　[Anthropic · PR 评审](https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request) · [Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better) · [Claude Code · 托管评审](https://code.claude.com/docs/en/code-review)
-->

---
layout: explain
class: lesson-page
title: "多轮评审怎样决定复查范围和停止条件"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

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

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 评审轮次减少，漏掉的问题有没有增加？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/code-review-convergence.png" alt="灰色为调整前，橙色为调整后。一轮通过从 65% 到 78%，至少五轮从 8.9% 到 1.5%，平均轮数从 2.08 到 1.32。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">原图截图 · Anthropic · 评审改进</a></figcaption></figure>
<aside><p><b>先对照灰色和橙色</b>一轮通过从 65% 升至 78%。至少五轮从 8.9% 降至 1.5%。平均轮数降至 1.32。</p><p><b>再查图外的结果</b>同时追踪回退、事故和误报。只看轮次，无法判断评审质量是否提高。</p></aside>
</div>

<!--
图中是 Claude Code 团队调整评审方式前后的对比。平均值从 2.08 变为 1.32，仍要单看多轮返工的比例。项目规模、改动类型和风险分布也会影响结果。维护阶段会回到事故记录，检查评审究竟漏了什么。

资料　[Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
-->

---
layout: explain
class: lesson-page
title: "提交前，哪些证据足以说明已经完成？"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 提交前，哪些证据足以说明已经完成？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/superpowers-verify.png" alt="Superpowers 逐行对照完成声明、所需证据和不足以支持声明的结果。" /><figcaption><a href="https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md" target="_blank" rel="noopener">原文截图 · Superpowers · verification-before-completion</a> · <a href="./figures/spec/SUPERPOWERS-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>横读一行</b><code>verification-before-completion</code> 要重跑对应检查。声称已修复，先复测原始症状。</p><p><b>交接分支</b>用 <code>finishing-a-development-branch</code> 核实测试，再决定保留分支、发起 PR 或合入。</p></aside>
</div>

<!--
原表中左侧是声明，中间是能支持它的依据，右侧列出证据不足的情形。先看命令、版本、退出码和完整输出，再决定能否交付。即使所有检查通过，仍要遵守仓库审批规则和发布权限。

资料　[verification-before-completion](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) · [finishing-a-development-branch](https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md)
-->

---
layout: explain
class: lesson-page skill-path
title: "从实现到复验，怎样处理一个反例？"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查、评审与验收</p>

# 从实现到复验，怎样处理一个反例？

::default::

<LifecyclePath path="proof" />

<div class="delivery-credit">课程整理　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md" target="_blank" rel="noopener">tdd</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md" target="_blank" rel="noopener">interrogate</a> · <a href="https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request" target="_blank" rel="noopener">Anthropic · PR 评审</a></div>

<!--
用 Matt Pocock 的 tdd 逐条实现，Claude Code 看差异和运行结果，交给 Cursor 的 pstack 找反例。切换工具时传递同一版规格和差异。修复前先复现，改动后重新走验证流程。多轮复核仍有阻塞项时交人决定。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [tdd](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md) · [interrogate](https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md) · [Anthropic · PR 评审](https://claude.dev/blog/solving-code-review-at-anthropic/#2-ai-review-on-every-pull-request)
-->

---
layout: explain
class: course-section
title: "Deploy · 部署与发布"
---

::header::

<p class="course-topic">第 05 节　/　Deploy</p>

# 部署与发布

<p class="course-lead">交付对象从受检提交延伸到<br>实际制品、目标环境和开放批次。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/azure-deploy-targets.png" alt="同一工作项的部署记录从测试、预发布向三个生产目标分支，每个目标分别显示状态和时间。" /><figcaption><span>从测试到预发布，再看右侧<br>3 个生产目标的部署状态。</span><a href="https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops#deploy-changes-into-production" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure DevOps</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>

<!--
先确认合入组合，再核对部署授权，按事前条件决定开放范围。
-->

---
layout: explain
class: lesson-page folio process
title: "谁来批准这次合入"
---

::header::

<p class="course-topic">第 03 课　/<br>Deploy · 部署与发布</p>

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

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 候选组合变化后的证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/gitlab-combined-pipelines.png" alt="三条流水线在目标分支上分别检查 A、A 加 B、A 加 B 加 C，各自的候选组合不同。" /><figcaption><a href="https://docs.gitlab.com/ci/pipelines/merge_trains/#merge-train-workflow" target="_blank" rel="noopener">原图截图 · GitLab · Merge train</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>对照三条流水线</b>同一目标分支上分别检查 A、A＋B、A＋B＋C。每份结果绑定各自的组合。</p><p><b>课程补充 · 组合变化</b>基线或前序变更改变时，核对接口与依赖，在新候选上重跑必需检查。</p></aside>
</div>

<!--
三条流水线可以并行。若队列移除前序变更，后续组合需要重建。登记受检候选、规格与制品。旧记录留作历史，沿用未受影响的结果须说明依赖关系和有效范围。

资料　[GitHub · 合入队列](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)
-->

---
layout: explain
class: lesson-page
title: "从分支到上线，哪些操作会改变远端？"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 从分支到上线，哪些操作会改变远端？

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:14%"><col style="width:31%"><col style="width:34%"><col style="width:21%"></colgroup>
<thead><tr><th scope="col">交付步骤</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">外部流程或项目系统</th><th scope="col">放行前核对</th></tr></thead>
<tbody>
<tr><th scope="row">准备提交</th><td>omp <code>/git</code> 查看暂存区<br><code>/commit</code> 提交会话改动</td><td>Superpowers<br><code>finishing-a-development-branch</code></td><td>先验测试，再决定保留、开 PR 或合入</td></tr>
<tr><th scope="row">跟进检查</th><td>omp <code>/green</code> 可修复并推送<br>Claude <strong class="included">内置</strong> <code>/loop</code> 定时查</td><td>pstack · <code>babysit</code><br>用 check 模式只查一次</td><td>核对冲突、讨论和 CI，推送后换新提交复查</td></tr>
<tr><th scope="row">合入变更</th><td>Codex <code>/review</code> 复核差异<br>合入权限由仓库控制</td><td>pstack · <code>shipping</code><br>独立验证后从底层依次合入</td><td>只合入连续通过的 PR，遇阻就停</td></tr>
<tr><th scope="row">上线观察</th><td>Claude <strong class="included">内置</strong> <code>/verify</code><br>先查本地行为</td><td>部署系统执行放量<br>由项目冒烟检查验证</td><td>比对制品、实例和线上信号，异常暂停</td></tr>
</tbody>
</table>
<p class="delivery-take">pstack 的两项流程由 poteto-mode 调用。合入会改远端，生产发布另查环境授权和回退条件。</p>
<div class="delivery-credit">资料　<a href="https://omp.sh/docs/slash" target="_blank" rel="noopener">omp · 命令</a> · <a href="https://omp.sh/docs/review" target="_blank" rel="noopener">omp · 评审</a> · <a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://github.com/obra/superpowers" target="_blank" rel="noopener">Superpowers</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md" target="_blank" rel="noopener">babysit</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md" target="_blank" rel="noopener">shipping</a> · <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" target="_blank" rel="noopener">Deployment</a></div>
</div>

<!--
只读检查优先查 PR 状态。omp 的 /green 可以推送修复。Claude 的 /loop 重复提示，需把任务限定为查询。shipping 依赖独立验证能力。/verify 观察本地运行，不能替代对目标环境的检查。

资料　[omp · 命令](https://omp.sh/docs/slash) · [omp · 评审](https://omp.sh/docs/review) · [Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [Superpowers](https://github.com/obra/superpowers) · [babysit](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md) · [shipping](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/shipping.md) · [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
-->

---
layout: explain
class: lesson-page
title: "在 GitHub 上核对 PR 的版本和必需检查"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 在 GitHub 上核对 PR 的版本和必需检查

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:62%"><col style="width:38%"></colgroup>
<thead><tr><th scope="col">在关联 PR 的分支上运行</th><th scope="col">怎样读结果</th></tr></thead>
<tbody>
<tr><th scope="row"><code>gh pr view --json baseRefOid,headRefOid,reviewDecision</code></th><td>分别记下目标和来源分支的提交标识，核对评审结论</td></tr>
<tr><th scope="row"><code>gh pr checks --required --watch</code></th><td>跟踪必需项，区分失败、待定和跳过</td></tr>
<tr><th scope="row"><code>gh run view &lt;run-id&gt; --log-failed</code></th><td>用 Actions 运行编号查失败日志，定位最早出错的步骤</td></tr>
</tbody>
</table>
<p class="delivery-take">合入队列生成新的组合提交时，另查该提交的检查结果。原 PR 的绿色状态只覆盖原受检对象。</p>
<div class="delivery-credit">资料　<a href="https://cli.github.com/manual/gh_pr_view" target="_blank" rel="noopener">gh pr view</a> · <a href="https://cli.github.com/manual/gh_pr_checks" target="_blank" rel="noopener">gh pr checks</a> · <a href="https://cli.github.com/manual/gh_run_view" target="_blank" rel="noopener">gh run view</a></div>
</div>

<!--
先登录 GitHub CLI，在当前 PR 分支上运行。评审状态为空或没有必需项时，回到仓库规则查审批要求。检查失败时，用对应 Actions 运行编号替换占位符。目标或来源更新后，重新读取提交标识，核对检查实际运行在哪个版本。

资料　[gh pr view](https://cli.github.com/manual/gh_pr_view) · [gh pr checks](https://cli.github.com/manual/gh_pr_checks) · [gh run view](https://cli.github.com/manual/gh_run_view)
-->

---
layout: explain
class: lesson-page
title: "审批、环境保护与目标授权"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 审批、环境保护与目标授权

::default::

<div class="atlas wide compact">
<figure><ProjectionImage src="/figures/spec/oidc.png" alt="工作流提交身份令牌与角色信息，云提供商验证后签发访问令牌。" /><figcaption><a href="https://docs.github.com/en/actions/concepts/security/openid-connect" target="_blank" rel="noopener">GitHub Docs · OIDC 云端信任关系原图</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments" target="_blank" rel="noopener">GitHub Actions · 环境保护条件</a></figcaption></figure>
<aside><p>作业先满足环境保护条件，才能继续执行并按条件取得环境密钥。</p>
<p>采用 OIDC 时，云端另验身份令牌与角色信任关系，再授予相应的访问权限。</p></aside>
</div>

<!--
环境准入与资源授权分别核验。GitHub Actions 作业满足全部适用保护条件后才可继续。图中右侧工作流向左侧云服务提交身份令牌，云端另验身份和角色。审批记录关联制品、目标环境、决定人与有效条件，制品或目标改变须重核。
-->

---
layout: explain
class: lesson-page folio
title: "部署、冒烟与分批开放"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 部署、冒烟与<br>分批开放

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/hodgson-feature-toggles.png" alt="上方两个开关点查询中央路由器。下方是路由判断所需的请求上下文和环境配置。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/feature-toggles.html" target="_blank" rel="noopener">Pete Hodgson · Feature Toggles</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>开放前核对部署</b>先查实际制品摘要。冒烟检查只确认基本可用性，失败时停止开放并调查。</p><p><b>沿图看开放范围</b>两个开关点查询同一路由器。它结合下方的请求上下文与配置，按授权分批开放。</p></aside>
</div>

<!--
从受检提交查到构建记录和制品摘要，与目标环境实际运行的制品摘要比对。一致且冒烟通过后，才按批准范围开放首批。事前约定批次、对照、指标口径、窗口、最低信息量、放量线、停止线和授权人。停止新增暴露、回退制品和处置已生效数据分别授权并留证。
-->

---
layout: explain
class: lesson-page
title: "在 Kubernetes 上核对实际运行的版本"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 在 Kubernetes 上核对实际运行的版本

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:70%"><col style="width:30%"></colgroup>
<thead><tr><th scope="col">在已授权的环境中只读核验</th><th scope="col">对照发布记录</th></tr></thead>
<tbody>
<tr><th scope="row"><code>kubectl config current-context</code></th><td>确认当前上下文指向目标集群，另核对命名空间</td></tr>
<tr><th scope="row"><code>kubectl rollout status deployment/&lt;name&gt; -n &lt;ns&gt; --revision=&lt;n&gt;</code></th><td>跟踪指定修订。若已被替代，停下核对最新发布决定</td></tr>
<tr><th scope="row"><code>kubectl get pod &lt;pod&gt; -n &lt;ns&gt; -o yaml</code></th><td>逐容器核对状态里的 <code>imageID</code> 和制品记录</td></tr>
</tbody>
</table>
<p class="delivery-take">用实际值替换含尖括号的占位符。副本就绪后，还要从实际入口做冒烟检查。</p>
<div class="delivery-credit">资料　<a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/" target="_blank" rel="noopener">kubectl config current-context</a> · <a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/" target="_blank" rel="noopener">kubectl rollout status</a> · <a href="https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/" target="_blank" rel="noopener">kubectl get</a> · <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" target="_blank" rel="noopener">Deployment</a></div>
</div>

<!--
固定 revision，避免默认追踪更新的发布。选择该修订对应的 Pod，在 status.containerStatuses 中按容器名查 imageID。多平台镜像需查清索引、平台摘要和运行时标识的对应关系。不能确认制品时暂停开放。

资料　[kubectl config current-context](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_config/kubectl_config_current-context/) · [kubectl rollout status](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_status/) · [kubectl get](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/) · [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
-->

---
layout: explain
class: lesson-page folio process
title: "灰度与对照决定放量范围"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 灰度与对照<br>决定放量范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/google-sre-canary-by-version.webp" alt="同一时间轴上，紫线为候选版本，绿线为线上版本。纵轴按对数刻度显示 HTTP 500 错误占比。" /><figcaption>原图 · <a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">Google SRE Workbook · 图 16-4</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>按版本比较</b>纵轴为 HTTP 500 错误占比，按对数刻度读。紫色候选版升至约 20%，绿色线上版低于 1%。小流量异常易被总量掩盖。</p>
<p><b>先查停止条件</b>触发就按授权暂停。两组可比、信息量足够且达标，才可扩大范围。</p></aside>
</div>

<!--
纵轴是对数刻度。按同一窗口和口径分别核对流量构成、分母和错误率。分母为零时错误率不可估计。停止条件各自独立判断，无需等待放量所需的信息量。证据不足不放量，仍满足观察条件才继续观察。登记窗口、分母、决定、批准人和恢复记录。
-->

---
layout: explain
class: course-section
title: "Maintain · 线上调查与迭代"
---

::header::

<p class="course-topic">第 06 节　/　Maintain</p>

# 线上调查与迭代

<p class="course-lead">将实际运行结果送回受理、<br>设计、实施或工程维护。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/google-sre-support-tickets.webp" alt="横轴是每日支持工单数，纵轴是当天消耗的错误预算百分比。五张工单当天消耗 10%，四十张工单当天消耗 0%。两个离群点提示需要调查。" /><figcaption><span>对照两个离群点的错误预算消耗。<br>5 张工单那天消耗了 10%。<br>40 张工单那天消耗了 0%。</span><a href="https://sre.google/workbook/implementing-slos/#graph-showing-the-number-of-support-tickets-per-day" target="_blank" rel="noopener">原图 · SRE Workbook 图 2-5</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>

<!--
先界定影响和可查证据，再确定调查如何启动、退出以及结论由谁接手。工单数量和预算消耗是同日观测。离群点提示复核指标覆盖范围，不能直接推出因果关系。
-->

---
layout: explain
class: lesson-page folio process
title: "从影响范围到故障假设"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 从影响范围<br>到故障假设

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/google-sre-troubleshooting.webp" alt="从观察提出假设并检验故障解释" /><figcaption><a href="https://sre.google/sre-book/effective-troubleshooting/" target="_blank" rel="noopener">原图 · Google SRE · 图 12-1</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p>确定受影响版本、时间与范围，保存运行证据并核对近期变更。影响扩大时先按授权控制影响。</p><p>提出可反驳的假设，写出预期与相反观察，用实际记录或受控复验缩小范围。</p></aside>
</div>

<!--
近期变更提供调查方向。仅有时间相邻不足以证明因果，要寻找能区分替代解释的证据。
-->

---
layout: explain
class: lesson-page
title: "用可重复的检查定位首次异常提交"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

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
用单独的干净工作区，脚本放在二分范围之外。切换版本时保持依赖和配置可比，不能构建的版本按不可测处理。跳过临界提交可能只得到候选集合。定位引入变化的提交后，仍需证据解释根因。

资料　[diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) · [git bisect](https://git-scm.com/docs/git-bisect)
-->

---
layout: explain
class: lesson-page folio
title: "关联同一次操作的证据"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 关联同一次<br>操作的证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/google-trace-explorer.png" alt="左侧显示追踪标识与调用层级，右侧蓝条对应各次调用的起止时间，下方列出所选调用的属性。" /><figcaption>原图 · <a href="https://docs.cloud.google.com/trace/docs/finding-traces#explore" target="_blank" rel="noopener">Google Cloud · Trace Explorer</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>同一条追踪</b>用 Trace ID 查整条链。图中共 8 个 Span，耗时 2.207 秒。沿蓝条找调用，再查下方属性。</p><ProjectionDetail source="/figures/spec/google-trace-explorer.png" :region="[286, 5, 245, 54]" alt="追踪共 8 个 Span，历时 2.207 秒" />
<p><b>跨追踪关联</b>用业务标识关联同一次操作。版本和时间窗口只能缩小范围。</p></aside>
</div>

<!--
图中嵌套的横条表示一次追踪中的调用。排查跨请求的操作时，先按业务标识找到相关追踪，再分别核对动作、响应和最终状态。时间接近的两条记录可能属于不同操作。
-->

---
layout: explain
class: lesson-page folio
title: "自动调查的启动与退出"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 自动调查的<br>启动与退出

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/google-retest-window.svg" alt="从上到下，左侧的对齐窗口逐步移动。右侧汇总值连续超过阈值，到第三分钟条件成立。" /><figcaption>原图 · <a href="https://docs.cloud.google.com/monitoring/alerts/concepts-indepth#duration-window" target="_blank" rel="noopener">Google Cloud · 复测窗口</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>从上到下看右栏</b>窗口求和依次为 4、5、4，都高于阈值 2。连续超出满 3 分钟才触发告警。</p>
<p><b>调查另有授权</b>按授权启动只读调查。证据充分、权限受限或预算耗尽时退出，改变生产状态须另获授权。</p></aside>
</div>

<!--
达到调查条件后，记录触发窗口和获准读取的范围。退出时分别交代已确认的事实、尚未查明的部分和停止原因，方便处置授权人判断是否需要继续取证。
-->

---
layout: explain
class: lesson-page
title: "调查结论的分流"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 调查结论的分流

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/anthropic-incident-review.png" alt="故障频道先报告错误率升高，随后提出原因假设并请求回滚。获得同意后报告已回滚，指标恢复并写入复盘。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s6:~:text=Claude%20on%20call%20with%20Claude%20Tag" target="_blank" rel="noopener">原图 · Anthropic · Claude Tag</a></figcaption></figure>
<aside><p><b>沿消息读处理过程</b>22:07 提出原因假设并请示回滚。22:08 获准，22:12 报告已回滚、错误率恢复并写下复盘。</p><p><b>课程补充 · 分流</b>行为符合规格但目标未达，回查意图。规格有误则退回设计，由规格责任人确认。</p></aside>
</div>

<!--
规格责任人更新规则与版本，复查受影响的方案、实现、检查和放行决定。实现偏差按规格修复，环境偏差校正配置，漏检交给 Harness 维护者。可并行修复与补查，分别登记决定人、复验对象与关闭依据。
-->

---
layout: explain
class: lesson-page
title: "维护时，先分清故障发生在哪里"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 维护时，先分清故障发生在哪里

::default::

<div class="delivery-page concise spec-ops stage-choices">
<table class="delivery-table">
<colgroup><col style="width:14%"><col style="width:32%"><col style="width:32%"><col style="width:22%"></colgroup>
<thead><tr><th scope="col">问题所在</th><th scope="col">CLI 命令与内置 Skill</th><th scope="col">其他入口与外部 Skill</th><th scope="col">如何判断</th></tr></thead>
<tbody>
<tr><th scope="row">终端异常</th><td>Claude <strong class="included">内置</strong> <code>/doctor</code> 查配置<br><strong class="included">内置</strong> <code>/debug</code> 查会话日志</td><td>omp <code class="native">/extensions</code><br>排查加载项及来源</td><td>先排除宿主故障，别改业务代码</td></tr>
<tr><th scope="row">产品异常</th><td>Claude <strong class="included">内置</strong> <code>/run</code><br>操作应用重现症状</td><td>Matt Pocock <code>diagnosing-bugs</code><br>或 pstack 的缺陷修复流程</td><td>保留最小复现和修复前后的结果</td></tr>
<tr><th scope="row">接续调查</th><td>Codex <code>/resume</code> 找回对话<br>omp <code>/handoff</code> 整理摘要</td><td>Matt Pocock <code>retro</code><br>识别缺失的工程指引</td><td>用原始日志和提交核实摘要</td></tr>
<tr><th scope="row">修订技能</th><td>Codex <strong class="included">内置</strong> <code>$skill-creator</code><br>新建或修改技能</td><td>pstack <code>reflect</code> 复盘<br>用 <code>eval</code> 手册盲评改动</td><td>固定评判标准，对照新旧版本再采用</td></tr>
</tbody>
</table>
<p class="delivery-take">会话恢复只找回调查线索。线上止损要走部署系统，产品修复要在原入口复验。</p>
<div class="delivery-credit">资料　<a href="https://code.claude.com/docs/en/commands" target="_blank" rel="noopener">Claude Code</a> · <a href="https://developers.openai.com/codex/cli/slash-commands/" target="_blank" rel="noopener">Codex CLI</a> · <a href="https://developers.openai.com/codex/skills/" target="_blank" rel="noopener">Codex · 系统技能</a> · <a href="https://omp.sh/docs/slash" target="_blank" rel="noopener">omp · 命令</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md" target="_blank" rel="noopener">diagnosing-bugs</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md" target="_blank" rel="noopener">retro</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md" target="_blank" rel="noopener">reflect</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/eval.md" target="_blank" rel="noopener">eval</a></div>
</div>

<!--
首行是两个宿主各自的排查入口。/debug 诊断 Claude Code 本身，开始记录后的日志才可供分析。先稳定服务，再复现产品异常。需要改进 Skill 时先明确失败标准，pstack 的 eval 属于 poteto-mode 手册。

资料　[Claude Code](https://code.claude.com/docs/en/commands) · [Codex CLI](https://developers.openai.com/codex/cli/slash-commands/) · [Codex · 系统技能](https://developers.openai.com/codex/skills/) · [omp · 命令](https://omp.sh/docs/slash) · [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) · [retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) · [reflect](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md) · [eval](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/eval.md)
-->

---
layout: explain
class: lesson-page
title: "把线上漏检变成评审者的回归检查"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 把线上漏检变成评审者的回归检查

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/code-review-incident-eval.png" alt="事故或回退由专家确认后加入评测集，修改评审者后每日重跑评测，按结果决定保留或放弃调整。" /><figcaption><a href="https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better" target="_blank" rel="noopener">原图截图 · Anthropic · 评审改进</a></figcaption></figure>
<aside><p><b>沿上排建立评测集</b>从事故或回退追到出错改动，由专家确认缺陷、位置和触发条件。</p><p><b>沿下排比较版本</b>改提示、工具或模型后，重放同一批改动。既查漏报，也用已知无问题的改动查误报。</p></aside>
</div>

<!--
产品回归测试检查修复后的行为。评审评测则回到引入问题的差异，隐藏事后答案，看评审者能否从当时的信息识别缺陷。原文用每日评测比较变化。减少评审轮次时，也要防止漏报和有害误报增加。

资料　[Anthropic · 评审改进](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)
-->

---
layout: explain
class: lesson-page
title: "复盘后该改项目、Skill，还是计划？"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 复盘后该改项目、Skill，还是计划？

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:28%"><col style="width:32%"><col style="width:40%"></colgroup>
<thead><tr><th scope="col">记录来自哪里</th><th scope="col">选用的 Skill</th><th scope="col">下一步交付什么</th></tr></thead>
<tbody>
<tr><th scope="row">Matt Pocock · 会话</th><td><code>retro</code></td><td>列出反复迷路或漏检的原因，提出项目导航、规则或自动检查的改进</td></tr>
<tr><th scope="row">pstack · 反复纠正的步骤</th><td><code>/reflect</code></td><td>把长期有效的经验对应到已有 Skill，经确认后再修改</td></tr>
<tr><th scope="row">BMad · 一组已实现的故事</th><td><code>bmad-retrospective</code></td><td>对照整个 Epic 的要求和证据，决定接受、补做或调整计划</td></tr>
</tbody>
</table>
<p class="delivery-take">能用确定性检查拦住的问题优先补进项目。更新评审指引后，用上一页的历史改动验证效果。</p>
<div class="delivery-credit">资料　<a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md" target="_blank" rel="noopener">retro</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md" target="_blank" rel="noopener">reflect</a> · <a href="https://docs.bmad-method.org/reference/skills-and-agents/" target="_blank" rel="noopener">BMad · 角色与技能</a> · <a href="https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-retrospective/SKILL.md" target="_blank" rel="noopener">bmad-retrospective</a></div>
</div>

<!--
区分环境、方法和范围三种问题。项目里的命令不好找，改入口。关键步骤总被遗漏，改 Skill 或增加检查。整体目标未达成，退回计划。记录改动负责人和复测依据，避免把一次性的修复写成长期规则。

资料　[retro](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md) · [reflect](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md) · [BMad · 角色与技能](https://docs.bmad-method.org/reference/skills-and-agents/) · [bmad-retrospective](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-retrospective/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "长期维护的规格"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 长期维护的规格

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/fowler-sdd-levels.png" alt="按图中自上而下三行比较规格的创建、维护与权威来源" /><figcaption><a href="https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html#definition" target="_blank" rel="noopener">原图 · Birgitta Böckeler</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>上 · Spec-first</b>变更前写规格，交付后可结束维护。</p>
<p><b>中 · Spec-anchored</b>规格与实现都长期保留，变更时同步。</p>
<p><b>下 · Spec-as-source</b>长期维护权威规格，据此重新生成代码。</p></aside>
</div>

<!--
规格和实现不一致时，由约定责任人裁定有效行为，更新权威源后重新生成或同步，并复验相关检查。
-->

---
layout: explain
class: lesson-page
title: "OpenSpec 归档后，哪份规格继续有效？"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# OpenSpec 归档后，哪份规格继续有效？

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/os-archive.png" alt="归档完成后，现行要求在 specs 下，原变更移入 changes/archive 的日期目录。" /><figcaption><a href="https://openspec.dev/docs/quickstart" target="_blank" rel="noopener">原文截图 · OpenSpec · Archive</a> · <a href="./figures/spec/OPENSPEC-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>先读上半部</b>验收后调用 <code>/openspec-archive-change</code>。对照已验收的差异检查现行规格。</p><p><b>再读下半部</b>旧提案和任务进入带日期的归档目录。下次变更从 <code>openspec/specs/</code> 读取当前行为。</p></aside>
</div>

<!--
图为 OpenSpec 2.x 官方归档结果。若启用可选的 openspec-verify-change，先核对实施与计划。仍有增量时，确认是否用 openspec-sync-specs 同步。归档后检查同步状态与实际差异，条款冲突须先协调。

资料　[OpenSpec](https://openspec.dev/docs/quickstart) · [OpenSpec · 2.x](https://openspec.dev/docs/upgrade-to-2) · [OpenSpec · Skills](https://openspec.dev/docs/skills)
-->

---
layout: explain
class: lesson-page folio
title: "衡量规格交接质量"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 衡量规格交接质量

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/dora-software-value-stream.png" alt="交付主路径和失败恢复分支对应不同的观测区间。" /><figcaption><a href="https://dora.dev/guides/value-stream-management/" target="_blank" rel="noopener">Andrew Davis、Rob Edwards / Google LLC · DORA 价值流原图</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>主路径看交付前置时间和部署频率。另取状态时间戳，比较各次交接的等待、澄清和返工。</p>
<p>右下红线看失败率，橙线看恢复时间。比较前固定范围、起止点与验收口径。</p></aside>
</div>

<!--
原图显示历史四指标。规格交接的澄清次数与等待来自团队自己的状态记录，比较时还要登记任务构成变化。

更少的往返只有与交付结果一起观察才有解释力。范围变小或审查变松也可能改变过程指标。
-->

---
layout: explain
class: lesson-page folio
title: "规格变化后复核哪些证据"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 规格变化后<br>复核哪些证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/azure-work-item-links.png" alt="工作项从左侧关联分支、提交和拉取请求，右侧显示构建关联，底部标明发布阶段的关联。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops#traceability-and-linking" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure DevOps</a></figcaption></figure>
<aside><p><b>从左侧工作项出发</b>沿中间三行找分支、提交和拉取请求。向右查构建记录，沿底线查发布阶段。</p><p><b>课程补充 · 条款变化</b>规格责任人确认新边界，追查受影响的计划、候选和检查。授权人复核放行依据。</p></aside>
</div>

<!--
工作项记录变更条款、旧版依据与新决定。逐项判断哪些证据适用，哪些需重验。复验组合候选后，发布授权人核对制品、环境和开放条件。若仍有证据缺口，回到能补齐它的阶段。

资料　[Anthropic · 跨阶段产物](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
-->

---
layout: explain
class: lesson-page skill-path
title: "从发布到维护，线上结果怎样改变下一步？"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 从发布到维护，线上结果怎样改变下一步？

::default::

<LifecyclePath path="release" />

<div class="delivery-credit">课程整理　<a href="https://omp.sh/docs/review" target="_blank" rel="noopener">omp · 评审</a> · <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md" target="_blank" rel="noopener">babysit</a> · <a href="https://cli.github.com/manual/gh_pr_checks" target="_blank" rel="noopener">gh pr checks</a> · <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" target="_blank" rel="noopener">Deployment</a> · <a href="https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md" target="_blank" rel="noopener">diagnosing-bugs</a></div>

<!--
用 omp 复核差异，Cursor 的 pstack 查询同一个 PR。获准合入后由发布系统部署。观察到异常时按既定止损条件暂停或回退，保留现场后复现。确认产品缺陷则补回归测试，发现规格有歧义则交责任人修订。

资料　[omp · 评审](https://omp.sh/docs/review) · [babysit](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/babysit.md) · [gh pr checks](https://cli.github.com/manual/gh_pr_checks) · [Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [diagnosing-bugs](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md)
-->

---
layout: explain
class: lesson-page
title: "按工具回查外部 Skill 和工作流"
---

::header::

<p class="course-topic">第 03 课　/　课程回顾</p>

# 按工具回查外部 Skill 和工作流

::default::

<div class="delivery-page concise spec-ops skill-index">
<table class="delivery-table">
<colgroup><col style="width:21%"><col style="width:26%"><col style="width:27%"><col style="width:26%"></colgroup>
<thead><tr><th scope="col">回到工具</th><th scope="col">计划与设计</th><th scope="col">构建与验证</th><th scope="col">评审与维护</th></tr></thead>
<tbody>
<tr><th scope="row"><Link :to="17">Spec Kit ↗</Link></th><td><Link :to="17">specify · clarify</Link></td><td><Link :to="17">tasks · analyze</Link></td><td><Link :to="17">converge</Link></td></tr>
<tr><th scope="row"><Link :to="18">OpenSpec ↗</Link></th><td><Link :to="18">explore · propose</Link></td><td><Link :to="18">apply-change</Link></td><td><Link :to="72">archive-change</Link></td></tr>
<tr><th scope="row"><Link :to="23">Superpowers ↗</Link></th><td><Link :to="23">brainstorming</Link></td><td><Link :to="31">executing-plans</Link></td><td><Link :to="47">receiving-code-review</Link></td></tr>
<tr><th scope="row"><Link :to="19">BMad Method ↗</Link></th><td><Link :to="20">bmad-agent-po</Link></td><td><Link :to="20">bmad-build</Link></td><td><Link :to="43">bmad-code-review</Link></td></tr>
<tr><th scope="row"><Link :to="10">Matt Pocock ↗</Link></th><td><Link :to="10">grill-with-docs</Link></td><td><Link :to="29">implement-spec</Link></td><td><Link :to="42">code-review</Link></td></tr>
<tr><th scope="row"><Link :to="11">pstack ↗</Link></th><td><Link :to="11">how · why · architect</Link></td><td><Link :to="35">poteto-mode · tdd</Link></td><td><Link :to="44">interrogate</Link></td></tr>
</tbody>
</table>
<div class="delivery-credit">点击名称回到用法。部分名称省略前缀。下一页按阶段回查 CLI 内置入口与外部 Skill。</div>
</div>

<!--
按行看同一套工具怎样贯穿开发，按列看同一阶段有哪些选择。阶段对照表把客户端随附能力和外部工作流放在一起，完整入口见速查表。
-->

---
layout: explain
class: lesson-page
title: "六个阶段，怎样判断可以继续？"
---

::header::

<p class="course-topic">第 03 课　/　课程回顾</p>

# 六个阶段，怎样判断可以继续？

::default::

<div class="delivery-page concise spec-ops">
<table class="delivery-table">
<colgroup><col style="width:16%"><col style="width:35%"><col style="width:23%"><col style="width:26%"></colgroup>
<thead><tr><th scope="col">回到操作</th><th scope="col">从哪里开始</th><th scope="col">交出什么</th><th scope="col">何时停下来</th></tr></thead>
<tbody>
<tr><th scope="row"><Link :to="12">计划 ↗</Link></th><td>进入计划模式，查范围和待决项</td><td>目标和确认人</td><td>行为边界仍有争议</td></tr>
<tr><th scope="row"><Link :to="24">设计 ↗</Link></th><td>选定一处记录规格和变更</td><td>条款标识和版本</td><td>验收条件无法观察</td></tr>
<tr><th scope="row"><Link :to="32">构建 ↗</Link></th><td>按行为拆任务，逐条复验</td><td>候选提交和测试结果</td><td>依赖未满足或超出授权</td></tr>
<tr><th scope="row"><Link :to="41">验收 ↗</Link></th><td>审差异，复核每条发现</td><td>复测记录和评审结论</td><td>必需检查缺失或失败</td></tr>
<tr><th scope="row"><Link :to="56">部署 ↗</Link></th><td>核对组合提交和实际制品</td><td>发布版本和开放范围</td><td>版本不符或触发停止线</td></tr>
<tr><th scope="row"><Link :to="68">维护 ↗</Link></th><td>复现偏差，回查引入改动</td><td>修复依据或规格修订</td><td>证据无法区分故障原因</td></tr>
</tbody>
</table>
<p class="delivery-take">换人或换会话时，把规格版本、受检提交、检查结果和未决事项一起交接。</p>
<div class="delivery-credit">点击阶段名返回操作页　·　<a href="./lesson-03-quickref.md" download>下载六阶段操作速查表（Markdown）</a></div>
</div>

<!--
按阶段回查入口与验收证据。接手人应能从工单找到规格、受检提交、评审和上线记录。第四课用 BMad Loop 说明多张工单如何跨会话继续推进，哪些决定需要人来做。
-->
