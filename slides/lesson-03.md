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

<div class="cover-copy"><p>交接时，核对规格和受检版本。</p><p>用已确认的行为规格指导实现与验收。影响多方、边界有争议或风险高时正式维护规格。小改动可以合并记录规格与设计。</p></div>

<img class="chapter-sketch" src="/figures/chapters/3-1.svg" alt="规格同时连接受理意图、设计决定、候选版本和验收证据。">

<!--
项目已经提供检查。本课沿一次变更的交接关系，说明检查为何适用、实际验证哪个版本、条件变化后谁重新确认。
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
原图以单向循环连接六个阶段，维护发现可纳入下一轮计划。按责任返查受影响阶段是本课程的实践方法。

Plan 确认意图和责任人，Design 交出有效规格与设计决定，Build 提交候选差异。Test 留下检查与验收结论，Deploy 记录制品、环境和开放决定，Maintain 将调查结果纳入后续工作。
-->

---
layout: explain
class: course-section
title: "Plan · 确认变更意图"
---

::header::

<p class="course-topic">第 01 节</p>

# Plan · 确认变更意图

<p class="course-lead">确定现状、目标，以及有权确认边界的人。</p>

<img class="chapter-sketch" src="/figures/chapters/3-4.svg" alt="Plan 阶段交出受理意图。">

<!--
受理意图后，将已确认部分和仍需决定的问题分别交给设计阶段。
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

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/measurement.svg" alt="观察窗口内，达标事件是纳入统计事件的子集。面积只区分类别。" /><figcaption><a href="https://sre.google/workbook/implementing-slos/" target="_blank" rel="noopener">AI4SE 教案图 · Google SRE 指标口径</a></figcaption></figure>
<aside><p>先写明现状、影响范围与目标行为，由受理人确认。</p>
<p>用成功率衡量时，先限定分母和时间窗口，再确认能否取得所需事件。</p></aside>
</div>

<!--
记录现状证据、目标人群或范围、期望改变的行为，以及本次不涉及的部分。成功指标注明事件标识、分母与观察窗口，确认所需数据确实可取得。

目标描述价值，行为描述实现后应能观察到的变化。二者需在发布后分别复查。
-->

---
layout: explain
class: lesson-page
title: "待决问题与确认人"
---

::header::

<p class="course-topic">第 03 课　/　Plan · 确认变更意图</p>

# 待决问题与确认人

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/pending-scope.svg" alt="不依赖争议规则的部分可以继续，受影响部分等候责任人确认。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s1:~:text=Capture%20as%20intent.md" target="_blank" rel="noopener">AI4SE 教案图 · 参见 Anthropic 意图记录</a></figcaption></figure>
<aside><p>把冲突规则影响的范围单独标出。已确认且独立的部分可以继续设计。</p>
<p>受阻部分等授权人裁定，记录依据和生效版本。</p></aside>
</div>

<!--
为尚未确定的边界登记现有依据、冲突规则、受阻范围和确认人。独立部分可以先设计。依赖冲突判断的部分等待裁定，再记录决定和生效版本。

保留未采用依据与裁决理由，后续审查者才能分辨遗漏、范围外条件和尚未解决的歧义。
-->

---
layout: explain
class: course-section
title: "Design · 确认行为规格"
---

::header::

<p class="course-topic">第 02 节</p>

# Design · 确认行为规格

<p class="course-lead">把受理意图转成可复查、可引用的行为边界。</p>

<img class="chapter-sketch" src="/figures/chapters/3-7.svg" alt="Design 阶段交出有效规格。">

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

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/authority.svg" alt="实施计划和候选检查引用当前确认的规格版本，草案及历史版本另行保存。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s2" target="_blank" rel="noopener">AI4SE 教案图 · 参见 Anthropic 规格阶段</a></figcaption></figure>
<aside><p>从权威位置读取规格标识、当前版本与确认人。</p>
<p>规格更新时，通知仍引用旧版的计划、实现和检查维护者。</p>
<div class="sources">延伸阅读　<a href="https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped" target="_blank" rel="noopener">GitHub · 委托范围</a></div></aside>
</div>

<!--
引用可追溯才能找到受影响的证据。审查者应能区分草案、已确认版本和已被替代版本。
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
AC 表示验收条件。为已确认的行为边界分配稳定标识，并写明观察位置。把条件标识与规格版本一起传给实施计划、检查与候选验收记录。

标识便于跨阶段引用，版本说明具体语义。同一标识的行为定义发生变化后，要重新核对依赖它的检查。
-->

---
layout: explain
class: lesson-page
title: "技术方案的内容与深度"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 技术方案的内容与深度

::default::

<div class="atlas">
<figure><OriginalReading src="/figures/arc42-design-canvas.png" alt="架构沟通画布以区域区分业务边界、组件、决策、质量与风险" /><figcaption><a href="https://canvas.arc42.org/architecture-communication-canvas" target="_blank" rel="noopener">据 Gernot Starke、Patrick Roos 与 arc42 贡献者原图加注</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p>从业务边界确认影响范围，以组件定位职责；再读核心决策和风险，核对方案取舍。</p>
<p>结构视图用于职责和依赖；评审涉及先后顺序或恢复条件时，增加时序或状态视图。深度由待作决定限定。</p></aside>
</div>

<!--
按变更影响范围选择系统、容器或组件视图，需要定位实现责任时再深入代码层。静态结构说明职责和依赖，时序或状态视图说明运行变化。记录方案取舍、质量约束与风险。

按评审所需证据选择视图深度。结构图无法说明重试时状态怎样变化，这类问题要另给行为依据。
-->

---
layout: explain
class: lesson-page
title: "契约、状态转换与恢复"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 契约、状态转换与恢复

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/external-effect-window.svg" alt="目标生效与本地完成登记之间可能中断。恢复先核验目标状态，再选择沿用结果、有限重试或交授权人。" /><figcaption><a href="https://claude.com/resources/articles/building-always-on-agents#the-core-primitives" target="_blank" rel="noopener">AI4SE 教案图 · 外部效果与确认时差</a></figcaption></figure>
<aside><p>先核验目标，已生效就沿用结果。确认未生效，或状态不明但可防重时，按授权有限重试。</p><p>效果仍不明、又无防重复保障时，暂停并交有权者处理。</p></aside>
</div>

<!--
返回中断可能发生在外部状态改变之后。恢复判断要读目标侧事实，并明确谁有权处理不确定结果。

恢复先核验目标状态。已经生效就沿用结果并补记。确认未生效，或状态不明但契约能防止重复生效时，才可在当前授权和次数上限内重试。仍无法判断且没有防重复保障时，交有权者处理。
-->

---
layout: explain
class: lesson-page
title: "设计评审后的交接产物"
---

::header::

<p class="course-topic">第 03 课　/　Design · 确认行为规格</p>

# 设计评审后的交接产物

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/design-transfer.svg" alt="有效条款交接版本和检查入口，待决条款保留依赖与责任人。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener">AI4SE 教案图 · 交付阶段参见 Anthropic 手册</a></figcaption></figure>
<aside><p>交接已批准设计和规格版本，注明检查入口和接受人。</p>
<p>标明待决项阻塞哪些改动。预期行为有变时，交回规格责任人确认。</p></aside>
</div>

<!--
接手者应能找到权威源并核对有效性。交接后改变预期行为，需要回到规格确认。
-->

---
layout: explain
class: course-section
title: "Build · 拆分任务与实现"
---

::header::

<p class="course-topic">第 03 节</p>

# Build · 拆分任务与实现

<p class="course-lead">从已确认规格进入可独立核对的实施批次。</p>

<img class="chapter-sketch" src="/figures/chapters/3-13.svg" alt="Build 阶段交出候选版本。">

<!--
先确定批次与依赖，再限定委托范围，最后在授权边界内做改动并复跑。
-->

---
layout: explain
class: lesson-page
title: "实施计划的批次边界"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 实施计划的批次边界

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/batch-boundary.svg" alt="后续批次依赖本批产物与检查证据，满足条件才能开工。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook#sd-s3:~:text=What%20it%20looks%20like%20%28plan.md%29" target="_blank" rel="noopener">AI4SE 教案图 · 参见 Anthropic 实施计划</a></figcaption></figure>
<aside><p>以能独立核验的产物划分批次。写清前置依赖、范围、风险与检查入口。</p>
<p>实施路径变化就更新计划。预期行为变化由规格责任人重新确认。</p></aside>
</div>

<!--
每批注明预期结果。图中箭头只表示前后依赖，适用于后一批依赖前一批结果的交接。

批次结束时能取得明确产物与证据，下一批才能判断是否具备开工条件。
-->

---
layout: explain
class: lesson-page
title: "批次依赖与并行条件"
---

::header::

<p class="course-topic">第 03 课　/　Build · 拆分任务与实现</p>

# 批次依赖与并行条件

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec-batch-dependencies.svg" alt="依赖前置产物时按序开工。可独立修改时并行推进，再对组合候选做集成核验。" /><figcaption>AI4SE 教案图 · 延伸阅读　<a href="https://kiro.dev/blog/faster-smarter-specs/#run-tasks-in-parallel" target="_blank" rel="noopener">Kiro · 规格与任务依赖</a></figcaption></figure>
<aside><p>前一批的产物构成开工条件时顺序推进。接口稳定、写入相容且可独立验证时，允许并行，再检查组合结果。</p></aside>
</div>

<!--
前一批的输出构成后一批输入时按依赖顺序推进。接口稳定、写入范围相容且可以独立验证时可并行。合并前核对共享状态与组合结果。

局部无冲突并不保证组合满足规格。计划需要明确最后在哪个候选上完成集成核验。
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

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/delegated-scope.svg" alt="接手方读取规格基线和检查环境，实际差异必须处在获准修改范围内。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener">AI4SE 教案图 · 交付阶段参见 Anthropic 手册</a></figcaption></figure>
<aside><p>委托时分别写清可读的资料和获准的动作。换会话后重新核对授权。</p>
<p>同一候选交回差异、复跑入口和实测结果。超界时暂停并交确认人。</p></aside>
</div>

<!--
接手时检查规格、基线、版本和环境是否可达。交回已完成的检查与未决条件，记录决定人。

交付约定应让新会话从同一基线继续，并能分辨哪些旧结果可用。委托授权不会随会话自动扩大。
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
<aside><p>偏差能用自动断言复现时，先在基线上确认失败，再做获准的最小修复。重构后复跑。</p>
<p>同时检查差异和回归，交回版本、环境、实测与未验证项。</p></aside>
</div>

<!--
无法自动观察时，约定独立复验的观察位置、复核人和证据。

核对基线并确认旧版偏差，在授权范围内实施满足规格的改动，审查实际差异。用同一入口复跑目标检查和回归。交回差异、受检版本、环境、复跑入口、实测与未验证项。

完成修改后先对照批准范围审查差异，剔除无关变化，再用基线相同的入口重跑。目标断言由失败转为通过说明指定偏差得到修正，回归检查约束对其他行为的影响。环境不足的部分连同缺失条件交接。
-->

---
layout: explain
class: course-section
title: "Test · 检查与验收"
---

::header::

<p class="course-topic">第 04 节</p>

# Test · 检查与验收

<p class="course-lead">将已实现的变更绑定到明确的受检候选。</p>

<img class="chapter-sketch" src="/figures/chapters/3-18.svg" alt="Test 阶段交出验收证据。">

<!--
从每条条件的观察点开始，检查组合证据并诊断偏差。
-->

---
layout: explain
class: lesson-page
title: "验收条件与最早检查点"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

# 验收条件与最早检查点

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/fowler-test-pyramid.png" alt="金字塔区分单元、服务与界面检查，具体观察位置由行为依赖决定。" /><figcaption><a href="https://martinfowler.com/articles/practical-test-pyramid.html" target="_blank" rel="noopener">Ham Vocke 引述 Mike Cohn · 图 2</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p>从底层向上找能看见目标行为的最早检查点。本地能判定的条件，尽早核验。</p>
<p>需要真实连接或目标环境时，在相应关口记录版本与观察结果。</p>
<div class="sources">延伸阅读　<a href="https://cdn.openai.com/business-guides-and-resources/building-an-ai-native-engineering-team.pdf#page=13" target="_blank" rel="noopener">OpenAI · 工程团队与交付</a></div></aside>
</div>

<!--
验收条件的稳定标识和候选版本随证据保留。本地断言、真实交互与环境实测回答不同问题。登记剩余风险与接受人，必需检查仍须满足。

越早反馈越容易修正，前提是环境能够观察到承诺的效果。低层断言不能替代目标环境才能取得的证据。
-->

---
layout: explain
class: lesson-page
title: "同一候选的组合验收"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

# 同一候选的组合验收

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/two-verdicts.svg" alt="按候选与配置是否变化分别判断复验范围，两者都变就分别复验。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener">AI4SE 教案图 · 交付阶段参见 Anthropic 手册</a></figcaption></figure>
<aside><p>按行看产品候选，按列看 Agent 配置。两者都变时，分别复验产品行为和配置效果。</p>
<p>必需检查失败或缺失时暂停放行，环境恢复后复跑。</p></aside>
</div>

<!--
按产品规格核验同一候选的组合行为与正常回归。必需检查失败或未验证时停止放行，环境恢复后复跑。Agent 配置变化时按代表任务独立评估机制效果。产品和配置同时变化时分别复验。

产品验收给出候选结论，配置复验给出适用范围内的比较结论。每份检查报告要能解释自己回答的是哪个问题。
-->

---
layout: explain
class: lesson-page
title: "用软件运行轨迹定位偏差"
---

::header::

<p class="course-topic">第 03 课　/　Test · 检查与验收</p>

# 用软件运行轨迹定位偏差

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/assertion-trace.svg" alt="沿运行顺序定位请求与响应，再从失败断言反向查找首处偏差。" /><figcaption><a href="https://playwright.dev/docs/trace-viewer-intro#viewing-the-trace" target="_blank" rel="noopener">AI4SE 教案图 · 参见 Playwright Trace Viewer</a></figcaption></figure>
<aside><p>从失败断言回查触发动作、请求和目标响应，找出最早可见的偏差。</p>
<p>软件轨迹解释运行行为。要解释修改决策，还需查看 Agent 轨迹。</p></aside>
</div>

<!--
把失败断言与动作、请求、实际响应及业务操作标识关联起来。从首次观察到的偏差回查输入、环境与版本，登记仍缺的证据。

软件运行轨迹解释候选行为。要判断 Agent 为何选择某项修改，还须读取相应决策轨迹。
-->

---
layout: explain
class: course-section
title: "Deploy · 部署与发布"
---

::header::

<p class="course-topic">第 05 节</p>

# Deploy · 部署与发布

<p class="course-lead">交付对象从受检提交延伸到实际制品、目标环境和开放批次。</p>

<img class="chapter-sketch" src="/figures/chapters/3-22.svg" alt="Deploy 阶段交出发布记录。">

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

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/candidate-refresh.svg" alt="同一变更提交分别与原基线、新基线组合，检查证据关联各自的候选。" /><figcaption><a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue" target="_blank" rel="noopener">AI4SE 教案图 · 参见 GitHub 合入队列</a></figcaption></figure>
<aside><p>同一变更遇到新的目标分支基线，就形成新的组合候选。</p>
<p>复核受影响的依赖与接口，在新组合上重跑必需检查。沿用结果要说明适用范围。</p></aside>
</div>

<!--
目标分支或提交变化会产生新的组合候选，登记它引用的规格与制品。检查哪些接口、行为和依赖受到影响，在新版提交重跑必需检查，再更新放行依据。

旧检查保留历史价值。沿用未受影响的结果时，应说明依赖关系与有效范围。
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/oidc.png" alt="工作流提交身份令牌与角色信息，云提供商验证后签发访问令牌。" /><figcaption><a href="https://docs.github.com/en/actions/concepts/security/openid-connect" target="_blank" rel="noopener">GitHub Docs · OIDC 云端信任关系原图</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments" target="_blank" rel="noopener">GitHub Actions · 环境保护条件</a></figcaption></figure>
<aside><p>作业先满足环境保护条件，才能继续执行并按条件取得环境密钥。</p>
<p>采用 OIDC 时，云端另验身份令牌与角色信任关系，再授予相应的访问权限。</p></aside>
</div>

<!--
读图时从右侧 GitHub 工作流看向左侧云服务，再沿下方返回方向看访问令牌。环境保护的规则见 GitHub Actions 的 Deployments and environments 文档。

审批记录关联实际制品、目标环境、决定人和有效条件。在 GitHub Actions 中，所有适用环境保护条件满足后，作业才可继续并按条件访问环境密钥。目标系统另验部署身份与权限。

环境准入与资源授权分属不同边界。批准针对的制品或目标改变时，应重新核对决定是否有效。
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
<figure><ProjectionImage src="/figures/references/hodgson-feature-toggles.png" alt="代码中的多个开关点向同一路由器查询。路由器根据请求上下文和环境配置决定开放范围。" annotation="toggle" /><figcaption><a href="https://martinfowler.com/articles/feature-toggles.html" target="_blank" rel="noopener">原图 · Pete Hodgson · Feature Toggles</a> · 上下文副注中文概括 · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>先验证部署</b>核对制品摘要并完成冒烟检查。图中两个开关点向同一路由器查询开放状态。</p><p><b>再分批开放</b>路由器结合请求上下文和配置做决定。事前约定对照组、观察窗口、放量与停止条件及授权人。</p></aside>
</div>

<!--
开放前约定批次、对照、指标口径、窗口、最低信息量、放量线、停止线与授权人。关联制品并部署，核对实际版本与冒烟结果，再按批准范围开放。

停止继续暴露、恢复运行版本和处置已生效数据涉及不同操作，需要各自的权限与恢复记录。
-->

---
layout: explain
class: lesson-page
title: "灰度与对照决定放量范围"
---

::header::

<p class="course-topic">第 03 课　/　Deploy · 部署与发布</p>

# 灰度与对照决定放量范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/traffic-weights.svg" alt="灰度组占全部观测事件的比例为 p，对照组权重为 1 − p。总体错误率按这两个权重计算。" /><figcaption><a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">AI4SE 教案图 · 依据 Google SRE 灰度发布</a></figcaption></figure>
<aside><p>灰度流量占比越小，异常越容易被总量掩盖。按同一窗口和口径分别报告两组分母与错误率。</p>
<p>达到事前信息量后，按准则放量、观察或暂停。保留决定与恢复记录。</p></aside>
</div>

<!--
图中宽度仅表示权重。分组互斥，覆盖同一窗口全部观测事件。报出各组样本量，决定记录注明责任人。

信息量不足时维持观察，不能把暂时未见异常当作达标。分组还需核对两侧流量构成是否可比。
-->

---
layout: explain
class: course-section
title: "Maintain · 线上调查与迭代"
---

::header::

<p class="course-topic">第 06 节</p>

# Maintain · 线上调查与迭代

<p class="course-lead">将实际运行结果送回受理、设计、实施或工程维护。</p>

<img class="chapter-sketch" src="/figures/chapters/3-27.svg" alt="Maintain 阶段交出调查结论。">

<!--
先界定影响和可查证据，再确定调查如何启动、退出以及结论由谁接手。
-->

---
layout: explain
class: lesson-page
title: "从影响范围到故障假设"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 从影响范围到故障假设

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/google-sre-troubleshooting.webp" alt="从观察提出假设并检验故障解释" /><figcaption><a href="https://sre.google/sre-book/effective-troubleshooting/" target="_blank" rel="noopener">原图 · Google SRE · 图 12-1</a></figcaption></figure>
<aside><p>确定受影响版本、时间与范围，保存运行证据并核对近期变更。影响扩大时先按授权控制影响。</p><p>提出可反驳的假设，写出预期与相反观察，用实际记录或受控复验缩小范围。</p></aside>
</div>

<!--
近期变更提供调查方向。仅有时间相邻不足以证明因果，要寻找能区分替代解释的证据。
-->

---
layout: explain
class: lesson-page
title: "关联同一次操作的证据"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 关联同一次操作的证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/trace-waterfall-structure.svg" alt="同一条追踪内，父子层级纵向排列，横向区间分别表示每个操作的起止时刻。" /><figcaption><a href="https://opentelemetry.io/docs/concepts/observability-primer/" target="_blank" rel="noopener">AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘</a> · <a href="./figures/OPENTELEMETRY-CC-BY-4.0.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>同一 Trace 内，Span 的起止决定横向区间，父子关系定位调用层次。Trace ID 用于找到这条链。</p>
<p>跨 Trace 的同一操作需要业务标识。版本与窗口缩小调查范围，缺少共同标识时保留不确定性。</p></aside>
</div>

<!--
Trace ID 关联一条调用链，业务操作标识可连接分散在多条链上的同一操作。用版本与时间窗口界定候选记录。共同标识缺失时，注明关联结论的不确定性。

相近时间的记录可能来自不同操作。确认关联后再对照动作、响应与最终状态。
-->

---
layout: explain
class: lesson-page
title: "自动调查的启动与退出条件"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 自动调查的启动与退出条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/retest-window.svg" alt="从越过阈值起连续满足规定时长，才达到自动调查的条件。" /><figcaption><a href="https://docs.cloud.google.com/monitoring/alerts/concepts-indepth#retest-windows" target="_blank" rel="noopener">AI4SE 依据 Google Cloud 复测窗口重绘 · 省略具体数值</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>图中水平虚线是阈值。条件持续满足约定时长后，可按授权启动只读调查。</p>
<p>证据充分、权限受限或预算耗尽时退出。改变生产状态需另获授权。</p></aside>
</div>

<!--
监控信号满足触发条件后，可在获准范围自动进行只读调查。达到证据要求、遇到权限边界或耗尽预算时退出，登记结果并交给处置授权人。

启动调查的许可只覆盖已约定的读取范围。改变生产状态需要独立核对动作授权。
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

<div class="atlas">
<figure><ProjectionImage src="/figures/spec/triage.svg" alt="目标、规格、实现、环境和检查偏差各有对应的复核环节，可同时修复与补查。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener">AI4SE 教案图 · 交付阶段参见 Anthropic 手册</a></figcaption></figure>
<aside><p>先核对目标、规格与实现。再追查环境是否偏离、检查是否漏检。</p>
<p>修复与补检查可以同时启动，分别登记决定人和复验对象。</p></aside>
</div>

<!--
实现符合规格但目标未达时回到意图和成功口径。规格有误回设计，实现偏差进入修订。环境问题校正配置，漏检进入 Harness 维护。分别记录决定人、修复对象与复验条件。

同一发现可以产生修复与补检查两项工作，各自需要明确的交付责任和关闭依据。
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
<aside><p>沿交付路径定位交接点，另取状态时间戳比较等待、澄清和返工。</p>
<p>同时看后续缺陷和恢复。比较前固定范围、起止点与验收口径。</p></aside>
</div>

<!--
原图显示历史四指标。规格交接的澄清次数与等待来自团队自己的状态记录，比较时还要登记任务构成变化。

更少的往返只有与交付结果一起观察才有解释力。范围变小或审查变松也可能改变过程指标。
-->

---
layout: explain
class: lesson-page
title: "规格变化后复核哪些证据"
---

::header::

<p class="course-topic">第 03 课　/　Maintain · 线上调查与迭代</p>

# 规格变化后复核哪些证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/spec/change-impact.svg" alt="沿条款、方案、组合候选与检查、验收和发布依据的依赖关系查找受影响范围。" /><figcaption><a href="https://claude.com/resources/articles/the-ai-native-sdlc-playbook" target="_blank" rel="noopener">AI4SE 教案图 · 交付阶段参见 Anthropic 手册</a></figcaption></figure>
<aside><p>沿蓝色依赖线复核受影响的方案、候选、检查和决定。规格责任人重新确认行为边界。</p>
<p>发布授权者复核制品、环境和开放条件。工作项保留旧版依据与新决定。</p></aside>
</div>

<!--
从变更的规格条款追到设计、计划、候选检查和发布决定，界定失效或可沿用的部分。行为由规格责任人重新确认，相关候选重新受检，放行由授权者复核。

会话结束后，这些关联仍要保留。下一课讲工作项、执行尝试和决定记录如何支撑持续推进。
-->
