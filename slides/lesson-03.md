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
title: "用 Agent 做规格驱动开发"
---

::header::

<p class="course-topic">第 03 课</p>

# 用 Agent 做规格驱动开发

::default::

<div class="cover-copy"><p>交接时，核对规格<br>和受检版本。</p><p>用已确认的行为规格指导实现与验收。影响多方、边界有争议或风险高时正式维护规格。小改动可以合并记录规格与设计。</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/anthropic-sdlc-bottleneck.png" alt="上下两排沿六个阶段对照。作者将引入 Agent 后缩短的构建阶段标为橙色，前后仍保留需求、评审和发布。" /><figcaption><span>对照橙色构建段。构建提速后，需求、评审和发布仍需交接。</span><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#code-is-no-longer-the-bottleneck" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>

<!--
项目已经提供检查。本课沿一次变更的交接关系，说明检查为何适用、实际验证哪个版本、条件变化后谁重新确认。图中的阶段宽度表达作者的判断，不能据此估算项目提速比例。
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
六阶段按交接产物连接。每一阶段开始时找到有效依据，结束时指明谁接受产物，条件变化时可以返回先前阶段。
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
计划确认意图与责任人，设计交出有效规格和决定，构建提交候选差异。测试给出验收结论，部署记录制品、环境与开放决定，维护将调查发现送回计划。图中按阶段顺序连接，本课还会按职责回查受影响的阶段。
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
class: course-section portrait-art dark-art
title: "Design · 确认行为规格"
---

::header::

<p class="course-topic">第 02 节　/　Design</p>

# 确认行为规格

<p class="course-lead">把受理意图转成可复查、<br>可引用的行为边界。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/kiro-refining-requirements.png" alt="左侧五条验收条件经修订变为右侧八条。原图底端区分两条不变、三条修订和三条新增。" /><figcaption><span>验收条件从左侧 5 条变为右侧 8 条。<br>灰色保留 2 条，黄色修订 3 条，<br>绿色新增 3 条。</span><a href="https://kiro.dev/blog/deep-spec-analysis/#refinement-getting-requirements-to-the-right-level-of-detail" target="_blank" rel="noopener">原图 · Kiro · Requirements analysis</a></figcaption></figure>

<!--
先明确哪份记录有效，再把行为、方案与交接所需的证据连接起来。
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
class: lesson-page folio
title: "设计评审后的交接产物"
---

::header::

<p class="course-topic">第 03 课　/<br>Design · 确认行为规格</p>

# 设计评审后的<br>交接产物

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/kiro-quick-plan.png" alt="从澄清到需求、设计和任务，右端评审可通过或要求修订，下方标出按影响更新产物的回路。" /><figcaption><a href="https://kiro.dev/blog/faster-smarter-specs/#fast-track-specs-with-quick-plan-mode" target="_blank" rel="noopener">原图 · Kiro · Quick Plan</a></figcaption></figure>
<aside><p><b>从左读到评审</b>黄色两端由人澄清和评审，紫色三步生成需求、设计和任务。右下绿框只更新受影响的产物。</p><ProjectionDetail source="/figures/spec/kiro-quick-plan.png" :region="[1856, 995, 501, 127]" alt="只重新生成受影响的产物" /><p><b>课程补充 · 交接</b>注明获批版本、检查入口和接收人。待决项标明阻塞范围。</p></aside>
</div>

<!--
图中是 Kiro 的快速规划模式，澄清和末端评审需要人参与，中间没有逐项批准步骤。接手人回到权威源核对设计和规格版本。交接后如要改变预期行为，交回规格责任人确认。

资料　[Anthropic · 设计评审与交接](https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2)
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
class: lesson-page folio
title: "批次依赖与并行条件"
---

::header::

<p class="course-topic">第 03 课　/<br>Build · 拆分任务与实现</p>

# 批次依赖与<br>并行条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/kiro-parallel-waves.png" alt="右侧时间轴向下。八项任务分四批，中间两批可并行的任务分别连接各自依赖，最后汇入集成测试。" /><figcaption><a href="https://kiro.dev/blog/faster-smarter-specs/#run-tasks-in-parallel" target="_blank" rel="noopener">原图 · Kiro · Parallel Task Execution</a></figcaption></figure>
<aside><p><b>沿时间轴向下读</b>第二行的路由、认证和校验可并行。后续任务各等自己的依赖，最后汇入集成测试。</p><ProjectionDetail source="/figures/spec/kiro-parallel-waves.png" :region="[829, 974, 565, 240]" alt="两条依赖线汇入集成测试" /><p><b>课程补充 · 并行条件</b>接口稳定、写入相容、可独立验证。汇合后复验组合行为。</p></aside>
</div>

<!--
图中从 Wave 0 到 Wave 3。Kiro 将涉及相同文件的任务分开。图下约四倍的数字来自厂商对部分规格的观察，不能据此推断项目提速。计划中要指定集成候选和核对共享状态的负责人。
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
title: "按规格实施与复验"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 按规格实施与复验

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/tdd-red-green-refactor.png" alt="红色表示失败的测试，绿色表示通过，重构后再次验证。" /><figcaption><a href="https://intersect-training.org/testing/01-introduction-to-tdd.html" target="_blank" rel="noopener">INTERSECT Training · 测试驱动开发原图</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>把失败断言对应到规格条款。先确认原版本违反了哪条约定，再核对修复后同一断言能否通过。</p>
<p>重构后复跑，检查差异和回归。交回版本、环境、实测与未验证项。</p></aside>
</div>

<!--
沿用第二课的红、绿、重构。这里要让断言回指规格条款，保证修复前后从同一入口观察目标行为。无法自动观察时，约定复核人、观察位置和证据。交接时标出受环境限制而未验证的条款。
-->

---
layout: explain
class: course-section
title: "Test · 检查与验收"
---

::header::

<p class="course-topic">第 04 节　/　Test</p>

# 检查与验收

<p class="course-lead">将已实现的变更绑定到<br>明确的受检候选。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/azure-test-links.png" alt="左侧选中一次失败测试，右侧工作项列出关联的一条缺陷和两条需求。" /><figcaption><span>左侧选中失败测试，右侧关联了<br>1 条缺陷和 2 条需求。</span><a href="https://learn.microsoft.com/en-us/azure/devops/pipelines/test/requirements-traceability?view=azure-devops#bug-traceability" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure Pipelines</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>

<!--
从每条条件的观察点开始，检查组合证据并诊断偏差。
-->

---
layout: explain
class: lesson-page folio report
title: "验收条件与最早检查点"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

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
class: lesson-page folio vertical
title: "同一候选的组合验收"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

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

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

# 用运行轨迹<br>定位软件偏差

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/playwright-failed-test.png" alt="左侧选中出错的点击操作，中央显示当时页面，底部列出定位器错误及匹配的元素。" /><figcaption>原图 · <a href="https://playwright.dev/docs/trace-viewer-intro#viewing-the-trace" target="_blank" rel="noopener">Playwright · Trace Viewer</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先看左侧失败动作</b>底部报错显示定位器匹配了 5 个元素，点击失败。对照中间快照核对目标。</p><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[116, 902, 756, 151]" alt="左侧红色 Click 对应出错的定位操作" /><ProjectionDetail source="/figures/spec/playwright-failed-test.png" :region="[2366, 1791, 614, 50]" alt="定位器匹配了五个元素" />
<p><b>按需追查请求</b>若动作已发出请求，核对网络记录和目标响应。修改决策另查 Agent 轨迹。</p></aside>
</div>

<!--
先核对触发动作是否执行。图中定位器匹配到多个元素，无法唯一确定点击目标。若失败发生在下游，按操作标识查请求和响应，核实当时的输入、环境与版本。中间记录缺失时标明证据边界。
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
工作项记录变更条款、旧版依据与新决定。逐项判断哪些证据适用，哪些需重验。复验组合候选后，发布授权人核对制品、环境和开放条件。下一课讨论工作项如何跨执行尝试保存这些关联。

资料　[Anthropic · 跨阶段产物](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)
-->
