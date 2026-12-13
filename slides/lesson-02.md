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
title: "开发 Agent 与项目 Harness"
---


::header::

<p class="course-topic">第 02 课</p>

# 开发 Agent 与项目 Harness

::default::

<div class="cover-copy"><p>每次修改都要留下<br>可复验的证据。</p><p>把验收条件接到可运行的检查，再用独立复验判断项目 Harness 的配置是否改善交付。</p></div>

<img class="chapter-sketch" src="/figures/chapters/2-1.svg" alt="验收依据决定检查什么，实际结果决定是否还需修改。">

<!--
第一课给出了单次运行的上下文、工具和权限边界。本课先看团队已有的工程反馈，再把这些能力接到运行路径。
-->

---
layout: explain
class: lesson-page
title: "目录"
---

::header::

<p class="course-topic">第 02 课</p>

# 目录

::default::

<CourseContents />

<!--
前四节讲项目已有的检查、文档、迭代和线上反馈。后四节将这些工程入口接给 Agent，从配置验证推进到整项交付评估。
-->

---
layout: explain
class: course-section
title: "验收、验证与交付"
---

::header::

<p class="course-topic">第 01 节</p>

# 验收、验证与交付

<p class="course-lead">从行为预期到带版本的实测结果。</p>

<img class="chapter-sketch" src="/figures/chapters/2-3.svg" alt="将预期行为与对应候选的实测结果逐项对照。">

<!--
检查层次取决于需要观察的效果。验证完成后，还要核对实际送入目标环境的制品。
-->

---
layout: explain
class: lesson-page
title: "从意图确认业务预期"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 从意图确认业务预期

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/04-decision-evidence.svg" alt="已确认的行为作为验收条件，争议范围保留影响与裁定人。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>确认行为的适用范围</b><p>采用有来源和生效范围的预期。未决条件登记影响和裁定人，确认后再写入验收依据。</p></div></aside>
</div>

<!--
从变更目标提取前置状态、行为规则和适用边界，标记尚有冲突的部分。由有权确定业务规则的人确认预期，记录依据、适用范围与待决项。

实现者可以揭示歧义。确认责任决定哪条规则成为后续检查的依据。
-->

---
layout: explain
class: lesson-page
title: "验收条款与观察位置"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 验收条款与观察位置

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/05-observation.svg" alt="获准操作触发范围内的状态变化，在外部观察点读取结果。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>选定断言的观察位置</b><p>注明起始条件、允许触发的操作及预期变化。能在约定边界取得证据的人负责复核。</p></div></aside>
</div>

<!--
一条条款交代前置状态、触发操作和可观察结果。明确从哪个边界观察外部效果，谁可取得证据，以及何种偏差必须退回。

在不同层次看到的成功含义各异。选观察位置时要覆盖所承诺的结果。
-->

---
layout: explain
class: lesson-page
title: "从目标断言失败到修复"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 从目标断言失败到修复

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/tdd-red-green-refactor.png" alt="目标断言失败、最小修复与重构形成循环" /><figcaption><a href="https://intersect-training.org/testing/01-introduction-to-tdd.html" target="_blank" rel="noopener">原图 · INTERSECT Training · CC BY 4.0</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">许可</a></figcaption></figure>
<aside><p>先在基线上确认目标断言确实失败。依赖不可用或环境未启动时先解除阻塞。</p><p>做满足规则的改动，复跑至通过，再在持续检查下重构。</p></aside>
</div>

<!--
红、绿、重构区分了定位偏差、纠正行为和整理结构。只看到失败状态还不足以确认断言捕获了目标问题。
-->

---
layout: explain
class: lesson-page
title: "按验证目标选择测试范围"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 按验证目标选择测试范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/fowler-test-pyramid.png" alt="传统金字塔区分单元、服务和界面检查" /><figcaption><a href="https://martinfowler.com/articles/practical-test-pyramid.html" target="_blank" rel="noopener">原图 · Ham Vocke 引述 Mike Cohn · 图 2</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a> · 延伸阅读　<a href="https://martinfowler.com/articles/practical-test-pyramid.html#TheTestPyramid" target="_blank" rel="noopener">Ham Vocke · 测试金字塔</a></figcaption></figure>
<aside><p>局部检查通常反馈快，跨越真实依赖的检查能观察连接代价和组合行为。</p><p>按观察范围、依赖真实性、时长与维护成本配置检查组合。</p></aside>
</div>

<!--
Ham Vocke 引述 Mike Cohn 的测试金字塔讨论数量与粒度取舍。组件、集成和契约的边界可以交叉，具体组合由风险决定。
-->

---
layout: explain
class: lesson-page
title: "单元测试界定局部规则"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 单元测试界定局部规则

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-unit.svg" alt="领域逻辑、服务层与网关中的局部单元测试范围" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-unit-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看颜色与范围</b><p>黑纹外框标出服务的网络边界。粉纹小块标出隔离协作者的单元测试，红纹小块标出保留真实协作者的单元测试。</p></div><div><b>断言覆盖到哪里</b><p>两类检查都从选定单元的入口观察结果。使用替身的连接仍需另行检查。</p></div></aside>
</div>

<!--
原图同时画出 solitary 与 sociable 两种单元测试范围。协作者是否替代取决于隔离需要，判定结论应回到实际受测边界。

确定受测单元、输入边界、可观察输出和相应断言。控制与判断无关的外部依赖，让偏差能定位到局部规则。

断言通过说明给定输入满足预期。与真实依赖的连接行为要在相应边界验证。
-->

---
layout: explain
class: lesson-page
title: "组件测试控制外部依赖"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 组件测试控制外部依赖

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-component-out-of-process.svg" alt="进程外组件测试经过公开入口调用微服务，边界外依赖受控" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-component-out-of-process-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看组件的公开入口</b><p>从进程外通过真实协议驱动服务，观察其内部多个单元协作后的整体结果。</p></div><div><b>看外部边界</b><p>Stub 提供受控返回。结论覆盖当前替代条件下的组件行为。</p></div></aside>
</div>

<!--
图中的 Component Test Boundary 标出受检范围。这是原文讨论的进程外组织方式，组件测试也可以在进程内进行。

从组件公开入口驱动内部多个单元，观察组件整体输出与状态。在外部接口处控制依赖，使正常、失败与恢复条件可重复。

替代依赖必须符合被依赖接口的约定。下一层检查直接观察真实连接处可能出现的偏差。
-->

---
layout: explain
class: lesson-page
title: "集成测试检验真实连接"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 集成测试检验真实连接

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-integration.svg" alt="两个独立的集成范围分别覆盖外部服务连接与数据存储连接" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-integration-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看跨边界的连接</b><p>两处高亮分别覆盖服务与外部依赖的交互。每次检查可以只选择其中一条连接。</p></div><div><b>保留连接证据</b><p>记录参与双方版本、真实依赖、输入和实测效果，同时标明其余连接的覆盖情况。</p></div></aside>
</div>

<!--
两个局部范围用于说明连接可以单独受检。对外部系统的读写结果需到相应边界观察。

选定需要真实协作的组件及连接，观察数据、调用和状态是否按约定传递。记录双方版本、依赖环境和实测结果，明确未纳入的连接。

集成范围可以只有一对组件。价值来自真实边界上的观察，不能单凭受测代码规模判断覆盖面。
-->

---
layout: explain
class: lesson-page
title: "契约验证连接两侧的证据"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 契约验证连接两侧的证据

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/11-contract-surfaces.svg" alt="分别取得调用方交互与提供方规范的验证依据，再按版本比对。" /><figcaption>AI4SE 教案图 · <a href="https://pactflow.io/blog/bi-directional-contracts/" target="_blank" rel="noopener">PactFlow · 双向契约</a></figcaption></figure>
<aside><div><b>两侧独立验证</b><p>调用方测试登记所需交互，提供方验证实现与规范。按版本比较两份契约；经典契约验证则对提供方重放交互。</p></div></aside>
</div>

<!--
调用方可以说明实际用到了什么，提供方可以说明候选实现与所发规范是否一致。跨契约检查要把这两侧的证据关联到具体版本。部署决定再增加目标环境中已登记的对端版本，这一步将在合入候选复验之后处理。
-->

---
layout: explain
class: lesson-page
title: "端到端测试观察完整路径"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 端到端测试观察完整路径

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-end-to-end.svg" alt="端到端检查涵盖多项服务和外部依赖的组合" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-end-to-end-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>沿系统边界读图</b><p>一次检查从使用者可达的入口驱动关键行为，并在约定终点读取外部效果。</p></div><div><b>控制成本</b><p>固定起始数据，记录真实或接近目标的环境、依赖版本及清理条件。</p></div></aside>
</div>

<!--
原图给出系统组合与外部边界。具体检查路径及其终点由有效验收条件决定。

从使用者入口驱动关键路径，在真实或接近目标的环境观察最终外部状态。固定起始数据，记录依赖版本与清理条件，按成本选择高风险路径。

完整环境扩大了可观察范围，也增加了失败来源。将路径证据绑定到待合入候选，避免沿用旧提交结果。
-->

---
layout: explain
class: lesson-page
title: "合入前复验实际候选提交"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 合入前复验实际候选提交

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/merge-candidate.svg" alt="两个分支从共同基线分开，当前版本组成受检合并提交" /><figcaption>AI4SE 教案图 · 合并提交的版本关系 · <a href="https://docs.github.com/en/pull-requests/reference/status-checks" target="_blank" rel="noopener">GitHub · 状态检查</a></figcaption></figure>
<aside><div><b>本地检查</b><p>工作区的验证结果只对应本地基线及改动。</p></div><div><b>合入关口</b><p>采用合并提交时，目标分支与变更分支共同决定候选内容。把必需检查和制品摘要关联到实际候选，版本变化后复核。</p></div></aside>
</div>

<!--
本地检查关联工作区基线，合入关口检查实际候选提交及其与目标分支的组合。登记提交标识、构建制品摘要、必需检查和报告。候选变化后重查影响范围。

合入资格描述当前代码组合。部署到哪个环境，还取决于那里实际运行的对端版本。
-->

---
layout: explain
class: lesson-page
title: "部署前核对对端版本"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 部署前核对对端版本

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/14-version-join.svg" alt="候选版本行与目标环境的对端版本列共同定位兼容记录。" /><figcaption>AI4SE 教案图 · <a href="https://support.smartbear.com/swagger/docs/contract-testing/user-guide/contract-testing/bi-directional-contract-testing/compatibility-checks/" target="_blank" rel="noopener">SmartBear · 契约兼容性查询</a></figcaption></figure>
<aside><div><b>按两侧实际版本查询</b><p>用候选契约和目标环境登记的对端查兼容结果。结果可预生成或查询时生成，登记或比对缺失时保留待验。</p></div></aside>
</div>

<!--
查询候选版本与目标环境已登记的对端版本，确认相应兼容性证据。双向契约比对可预先生成或在查询时生成。登记缺失或结果未知时维持待验。

查询依赖环境登记准确性。跨契约兼容结论不覆盖目标系统内数据是否已写入。
-->

---
layout: explain
class: lesson-page folio
title: "逐环境推进已验证制品"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 逐环境推进<br>已验证制品

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/aws-application-pipeline.svg" alt="本地开发在流水线之外。源码进入构建阶段，打包后的制品依次进入 Beta、Gamma 和生产环境。橙色为必需项，灰色为建议项。" /><figcaption><a href="https://aws-samples.github.io/aws-deployment-pipeline-reference-architecture/application-pipeline/#architecture" target="_blank" rel="noopener">原图 · AWS · Application Pipeline</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>构建一次</b>在 Build 阶段打包。同一份制品依次进入 Beta、Gamma 和生产环境。</p><p><b>每次放行</b>核对提交和制品摘要，分别记录各环境的配置、实测结果与放行决定。</p><p><b>读图例</b>橙色为必需项，灰色为建议项。</p></aside>
</div>

<!--
若在环境之间重新构建，需验证新摘要和原证据的关系，否则无法断定实际部署了受检对象。

图中橙色表示 AWS 架构要求的动作，灰色表示建议项。颜色不代表执行结果。图中给出打包和部署的位置，制品是否相同需要用各环境的部署记录核实。
-->

---
layout: explain
class: lesson-page folio
title: "安全检查覆盖交付各阶段"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 安全检查覆盖<br>交付各阶段

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/microsoft-devsecops-aks.svg" alt="图中 4 是代码安全检查，7 是部署审批，13b 把集群日志送往分析服务，14 连接安全监测。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/architecture/guide/devsecops/devsecops-on-aks#process-flow" target="_blank" rel="noopener">原图 · Microsoft Learn · DevSecOps on AKS</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>交付前</b>在 GitHub 检查代码和依赖（4），部署审批（7）再核对身份和环境。</p><p><b>运行中</b>沿 13b 和 14 追踪集群日志与安全信号。将异常关联到实际部署的版本。</p></aside>
</div>

<!--
设计时界定数据与权限，构建时检查依赖及制品来源。部署时核对身份和目标，运行时关联异常与版本，按风险保留证据。

不同系统对身份、数据和依赖的要求不同，选择的检查应能解释具体受控范围。
-->

---
layout: explain
class: lesson-page
title: "GitOps 对齐声明与环境状态"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# GitOps 对齐声明与环境状态

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/17-reconciliation.svg" alt="声明先变化，协调器尝试让环境实况收敛，偏离期间应分别读取两种状态。" /><figcaption>AI4SE 教案图 · <a href="https://argo-cd.readthedocs.io/en/stable/operator-manual/architecture/" target="_blank" rel="noopener">Argo CD · 协调架构</a></figcaption></figure>
<aside><div><b>读取两种状态</b><p>声明变更后，协调器比较现实状态并尝试收敛。核对声明版本、同步记录与实际行为。</p></div></aside>
</div>

<!--
版本化声明记录期望状态，协调机制读取实际状态并尝试收敛。核对声明版本、同步记录与环境实况。恢复后重新验证实际行为。

合入声明只能证明目标已改变。是否成功收敛要读取同步状态与环境证据。
-->

---
layout: explain
class: course-section
title: "工程文档"
---

::header::

<p class="course-topic">第 02 节</p>

# 工程文档

<p class="course-lead">检查依赖一套可找到、可维护的依据。</p>

<img class="chapter-sketch" src="/figures/chapters/2-18.svg" alt="按目的找到规格、设计取舍和操作指引。">

<!--
从规则索引进入架构、授权与操作方法，使后续读者能确定每份材料解决什么问题。
-->

---
layout: explain
class: lesson-page
title: "工程文档的用途与入口"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 工程文档的用途与入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/diataxis.png" alt="Diátaxis 依据行动与理解、学习与应用划分文档职责" /><figcaption><a href="https://diataxis.fr/start-here/#the-diataxis-map" target="_blank" rel="noopener">Daniele Procida · Diátaxis 原图</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><div><b>按读者目的定位</b><p>查事实用参考资料，完成任务用操作指南，理解取舍用解释性记录。</p></div><div><b>项目入口</b><p>将规则、架构与契约、指南及版本证据链接到各自的现行维护位置。</p></div></aside>
</div>

<!--
参考资料用于查规则与契约，操作指南用于找步骤，解释性记录用于理解取舍。索引将架构、授权、指南与版本证据指向现行维护位置，标明负责人。

读者应能从待作的决定找到合适依据。把链接集中在入口，将事实留在可维护的权威记录中。
-->

---
layout: explain
class: lesson-page
title: "术语与状态的适用边界"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 术语与状态的适用边界

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/20-bounded-context.svg" alt="两个边界内各自定义状态，由接口契约约定跨界转换。" /><figcaption>AI4SE 教案图 · <a href="https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis" target="_blank" rel="noopener">Microsoft · 领域边界</a></figcaption></figure>
<aside><div><b>跨界时重新约定语义</b><p>在本地定义术语、状态和改变状态的责任。接口约定两侧的输入、输出、允许的转换与可观察效果。</p></div></aside>
</div>

<!--
同名状态在两个边界内可能有不同成立条件。接口需要交代转换语义和可观察证据。
-->

---
layout: explain
class: lesson-page
title: "C4 容器图与内部运行职责"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# C4 容器图与内部运行职责

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/c4-abstraction-hierarchy.svg" alt="软件系统包含容器，容器包含组件，组件由代码元素实现。" /><figcaption><a href="https://c4model.com/abstractions" target="_blank" rel="noopener">AI4SE 教案图 · 据 Simon Brown 的 C4 层级重绘</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p>从外向内看，软件系统包含容器，容器包含组件，组件由代码元素实现。</p><p>要说明容器间如何通信，需另外标明方向与接口。</p></aside>
</div>

<!--
包含关系解释实现位于哪里，容器间的调用还需方向和接口。这里的容器指 C4 抽象层次。
-->

---
layout: explain
class: lesson-page
title: "C4 系统上下文图"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# C4 系统上下文图

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/context-boundary.svg" alt="使用者与系统交互，系统依赖外部能力，两者均在系统边界之外。" /><figcaption>AI4SE 教案图 · 延伸阅读　<a href="https://c4model.com/diagrams/system-context" target="_blank" rel="noopener">C4 · 系统上下文</a></figcaption></figure>
<aside><p>系统上下文图保留对外关系。在连接处注明方向、目的和外部约束。</p></aside>
</div>

<!--
将系统作为整体，标出与它交互的使用者和外部系统。每条连接交代交互目的和方向，使读者能区分系统内职责与外部约束。

容器图用于内部运行职责，系统上下文图用于外部关系。视图的选择取决于读者当前要作的判断。
-->

---
layout: explain
class: lesson-page folio vertical
title: "RFC 讨论方案，ADR 记录决定"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# RFC 讨论方案，<br>ADR 记录决定

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/aws-adr-update.png" alt="变更现有决定时先新建提案，团队评审后可接受、拒绝或要求修改。新决定被接受后旧决定转为已替代。" /><figcaption><a href="https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html" target="_blank" rel="noopener">原图 · AWS Prescriptive Guidance · ADR 更新流程</a></figcaption></figure>
<aside><p><b>征求意见时用 RFC</b>列出待决问题、备选方案及各自的代价。</p><p><b>用 ADR 留下决定</b>记录背景、决定与后果。变更时另起提案，按图中三条分支处理。</p><p><b>看左下角的状态</b>新决定获接受后，旧决定标为已替代。若提案被拒，记录原因并保留原决定。</p></aside>
</div>

<!--
AWS 的流程用于说明提案、接受、拒绝与替代的状态。RFC 在需要征求意见时使用。

RFC 汇集待讨论方案、替代选择、代价和未决问题。ADR 保存已经作出的架构决定、依据、适用状态及替代关系。

两类记录服务于不同判断。团队可以按变更影响选择记录深度，并使现行决定可追查。
-->

---
layout: explain
class: lesson-page
title: "开发规范关联检查入口"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 开发规范关联检查入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/24-rule-partition.svg" alt="现行规范将可执行的规则交给自动检查，需要判断的约定交给评审人。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>为约定选择复核方式</b><p>在权威规范里标明范围、例外和批准人。规则改版时，同步复核自动检查与人工审查入口。</p></div></aside>
</div>

<!--
项目说明可指向规范。规则发生变化时，应同时核对检查和评审要求是否仍一致。
-->

---
layout: explain
class: lesson-page
title: "可核验的操作指南"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 可核验的操作指南

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/25-guide-outcomes.svg" alt="核对起始状态后区分达到预期、实际偏差和环境阻塞。" /><figcaption>AI4SE 教案图 · <a href="https://diataxis.fr/how-to-guides/" target="_blank" rel="noopener">Diátaxis · 操作指南</a></figcaption></figure>
<aside><div><b>按结果辨认执行状态</b><p>先列权限、依赖和步骤，再指出结果位置与恢复条件。维护者从独立环境复跑。</p></div></aside>
</div>

<!--
给出前置权限、依赖版本、起始状态与执行入口。指出预期结果的观察位置、失败信息的记录方式和恢复条件。

维护者从独立环境照指南复跑，确认权限与依赖确实足够，读者能够区分成功和阻塞。
-->

---
layout: explain
class: lesson-page
title: "文档随变更更新"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 文档随变更更新

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/26-authority.svg" alt="从导航定位现行版本，再按替代关系回查历史依据。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>只维护一个现行依据</b><p>导航指向所有者维护的版本。行为、授权或检查变化时，复核其适用范围并标记替代关系。</p></div></aside>
</div>

<!--
历史记录保留当时决策背景。进入当前工作前必须找到现行版本。
-->

---
layout: explain
class: course-section
title: "敏捷迭代"
---

::header::

<p class="course-topic">第 03 节</p>

# 敏捷迭代

<p class="course-lead">有了依据和检查，就可以按可独立验收的结果划分工作。</p>

<img class="chapter-sketch" src="/figures/chapters/2-27.svg" alt="每个批次都保留自己的验收点。">

<!--
以可独立验收的小批次组织工作，再明确每项工作都要满足的共同质量要求。
-->

---
layout: explain
class: lesson-page
title: "按可交付结果拆分批次"
---

::header::

<p class="course-topic">第 02 课　/　敏捷迭代</p>

# 按可交付结果拆分批次

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/cycle-time.svg" alt="Fowler 用跨越开发阶段的括号标示一项功能的交付周期" /><figcaption><a href="https://martinfowler.com/bliki/CycleTime.html" target="_blank" rel="noopener">Martin Fowler · 原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a> · 收紧画幅，改用本地字体</figcaption></figure>
<aside><div><b>读下方括号</b><p>一项功能穿过数个环节后才到达可用终点，周期还包括环节之间的等待。</p></div><div><b>界定批次</b><p>每批应能独立说明目的、交付并核验结果。比较周期前统一起点、终点与工作范围。</p></div></aside>
</div>

<!--
只按内部工序切分，可能要等所有部分完成才看得见价值。批次边界应支持独立检验。
-->

---
layout: explain
class: lesson-page
title: "验收条件与完成定义"
---

::header::

<p class="course-topic">第 02 课　/　敏捷迭代</p>

# 验收条件与完成定义

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/29-definition-overlap.svg" alt="本项预期和团队共同质量要求都需要验收证据。" /><figcaption>AI4SE 教案图 · <a href="https://www.scrum.org/resources/what-scrum-module" target="_blank" rel="noopener">Scrum.org · 完成定义</a></figcaption></figure>
<aside><div><b>接受交付须满足两组条件</b><p>受理方确认本项工作的可观察结果；团队维护共同的质量标准。采用两份现行依据判断可交付性。</p></div></aside>
</div>

<!--
验收条件描述本项工作承诺的结果。完成定义描述团队对可交付工作的共同质量要求。受理方确认本项预期，团队维护共同标准及其生效版本。

两组条件都应有可查依据。某项功能行为通过后，还要检查共同的完成要求。
-->

---
layout: explain
class: course-section
title: "可观测性与线上反馈"
---

::header::

<p class="course-topic">第 04 节</p>

# 可观测性与线上反馈

<p class="course-lead">交付后的行为需要独立观察。</p>

<img class="chapter-sketch" src="/figures/chapters/2-30.svg" alt="同一观察窗口可以对齐多个层次的运行记录。">

<!--
先介绍信号和指标口径，再按版本比较，并把观察结果送回下一轮工作。
-->

---
layout: explain
class: lesson-page
title: "用运行信号定位受阻步骤"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 用运行信号定位受阻步骤

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/trace-span-window.svg" alt="同一条追踪内，父子层级纵向排列，横向区间分别表示每个操作的起止时刻。" /><figcaption><a href="https://opentelemetry.io/docs/concepts/observability-primer/" target="_blank" rel="noopener">AI4SE 教案图 · 据 OpenTelemetry 瀑布图重绘</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><div><b>指标与日志</b><p>指标定位总体变化的窗口，日志提供该窗口内带标识、时间和版本的事件。</p></div><div><b>追踪</b><p>横向位置表示操作的起止，各层对应调用关系。沿同一追踪核对哪个步骤占用时间。</p></div></aside>
</div>

<!--
指标观察总体变化，日志保存离散事件，追踪关联一次请求中的多个步骤。用时间、版本和共同标识缩小范围，再核对相应原始记录。

只有总体指标时可以发现变化，难以解释哪次操作受阻。追踪覆盖和采样条件影响定位深度。
-->

---
layout: explain
class: lesson-page
title: "指标、目标与观察窗口"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 指标、目标与观察窗口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/32-sli-population.svg" alt="观察窗口内，达标事件是纳入统计事件的子集。面积只区分类别。" /><figcaption>AI4SE 教案图 · <a href="https://sre.google/sre-book/service-level-objectives/" target="_blank" rel="noopener">Google SRE · 服务水平目标</a></figcaption></figure>
<aside><div><b>SLO 与 SLA</b><p>SLO 为窗口内的指标设目标，由此得到错误预算；SLA 记录服务承诺和未达后果。先约定纳入事件与缺数处理。</p></div></aside>
</div>

<!--
服务水平指标 SLI 定义被测事件以及分子、分母。SLO 为指定窗口设定目标。错误预算给出该目标允许的未达标量。SLA 记录服务承诺及其约定后果。

比较之前先统一纳入哪些请求、怎样处理缺数和窗口如何划分，否则同名指标也可能不可比。
-->

---
layout: explain
class: lesson-page
title: "按版本比较同一组信号"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 按版本比较同一组信号

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/33-release-window.svg" alt="在同一观察窗口内，候选和对照分别以本组的有效事件为分母。" /><figcaption>AI4SE 教案图 · <a href="https://sre.google/workbook/canarying-releases/" target="_blank" rel="noopener">Google SRE · 灰度发布</a></figcaption></figure>
<aside><div><b>分母分别计算</b><p>两组使用同一达标口径，各自报告达标数、有效事件数和样本量。核对流量构成后再比较。</p></div></aside>
</div>

<!--
在相同窗口和相同统计口径下，分别计算各版本的指标。报告每组分子、分母和样本量，同时检查流量构成是否相近。

小流量版本对总体指标贡献很小。分组保留差异，样本量决定差异是否足以支持进一步判断。
-->

---
layout: explain
class: lesson-page
title: "错误预算的消耗速率"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 错误预算的消耗速率

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/sre-error-budget-burn.webp" alt="横轴是按固定速率消耗的天数，纵轴是剩余错误预算。消耗率越高，预算线下降越快、触底越早。" /><figcaption><a href="https://sre.google/workbook/alerting-on-slos/" target="_blank" rel="noopener">原图 · Google SRE Workbook · 图 5-4</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>按斜率读消耗速度</b>消耗率等于窗口内未达标比例除以目标允许的未达标比例。曲线越陡，预算越早用完。</p><p><b>告警还需时间窗</b>同时观察长窗的累计消耗和短窗内是否仍在超速消耗，再核对事件量与处置能力。</p></aside>
</div>

<!--
告警阈值需与目标、业务量和处置能力一起确定。窗口与分母必须可追溯。
-->

---
layout: explain
class: lesson-page
title: "将线上证据写回待办"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 将线上证据写回待办

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/references/microsoft-azure-pipelines.svg" alt="变更通过流水线部署到预发布和生产环境。运行信号进入监控服务，反馈沿下方虚线返回开发者。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/devops/pipelines/architectures/devops-pipelines-baseline-architecture?view=azure-devops#architecture" target="_blank" rel="noopener">原图 · Microsoft Learn · Azure Pipelines</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>沿图中 6、7 读反馈</b>监控信号经运维人员反馈给开发者。待办记录受影响的行为、版本、时间窗和证据。</p><p><b>用相同口径复查</b>约定预期改善和验收方法，交付后核对结果，将结论写回原记录。</p></aside>
</div>

<!--
将信号关联到实际版本、时间窗口与影响范围，标出已确认事实和待查部分。受理人明确预期改善、检查入口和复查口径，把结果写回原记录。

这条反馈链已属于团队工程体系。接入 Agent 的下一步是让它取得依据、运行检查、回传实测。
-->

---
layout: explain
class: course-section
title: "为 Agent 接入工程能力"
---

::header::

<p class="course-topic">第 05 节</p>

# 为 Agent 接入工程能力

<p class="course-lead">将团队已有的工程依据、检查与反馈接到 Agent 的运行路径。</p>

<img class="chapter-sketch" src="/figures/chapters/2-36.svg" alt="项目的规则、环境和检查接入同一执行路径。">

<!--
从可授权的委托开始，再看运行前与运行后分别提供哪些信号。
-->

---
layout: explain
class: lesson-page
title: "委托范围与暂停条件"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 委托范围与暂停条件

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/37-delegation-boundary.svg" alt="范围未定时仅查证，获准后修改，高影响或越界时暂停。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>根据证据与授权选动作</b><p>条件欠缺时，只在授权内查证。范围明确且获准后修改、自检；超出范围或高影响时暂停。</p></div></aside>
</div>

<!--
依据或范围未确定时，仅在授权内只读查证。范围可验、动作获准后才可修改并自检。超范围或高影响动作须暂停。责任人核对影响和证据，重新决定授权、交付物与复验入口。

检查权限时区分读资料、改工作区和改变外部状态。授权应能对应到对象、版本和操作。
-->

---
layout: explain
class: lesson-page folio
title: "项目 Harness 接上交付入口"
---

::header::

<p class="course-topic">第 02 课<br>为 Agent 接入工程能力</p>

# 项目 Harness <br>接上交付入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/boeckeler-harness-layers.png" alt="模型位于内层，编码工具开发者提供运行支持，项目使用者在外层接入项目规则与反馈。" annotation="harness" /><figcaption><a href="https://martinfowler.com/articles/harness-engineering.html" target="_blank" rel="noopener">原图 · Birgitta Böckeler · Harness 分层</a> · 两处副注中文概括 · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>由内向外</b>模型提出动作，编码工具负责调度执行。项目维护者在外层提供规则和反馈。</p><p><b>接入交付流程</b>让执行者读到现行规则，在隔离环境运行检查，并把带版本的结果送回执行流程。</p></aside>
</div>

<!--
运行层协调单次调用与工具执行。项目 Harness 将本项目的规则、环境与检查接入执行路径。运行前取得现行依据，运行中使用获准入口，运行后回传带版本的实测记录。

这些职责可以由同一实现承担。判断是否接通，应从执行者实际可达的资料和可运行的检查入手。
-->

---
layout: explain
class: lesson-page folio
title: "前馈与反馈"
---

::header::

<p class="course-topic">第 02 课<br>为 Agent 接入工程能力</p>

# 前馈与反馈

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/fowler-harness-overview.png" alt="人分别维护 Guides 与 Sensors。前馈指向初次生成，反馈指向自我修正。上下两组都包含推断式和程序化机制。" /><figcaption><a href="https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback" target="_blank" rel="noopener">Birgitta Böckeler · Harness engineering for coding agent users</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>动作前 · 前馈</b>人维护上方的指引，帮助 Agent 在初次生成时遵守约束。</p><p><b>动作后 · 反馈</b>人维护下方的检测机制，让 Agent 根据观测结果修正。</p><p><b>两组都有</b>星形表示推断式判断，齿轮表示程序化判断。</p></aside>
</div>

<!--
人分别维护 Guides 和 Sensors。左侧两条输入从 Human 进入这两组机制，右边两条输出都指向 Coding Agent。上路影响初次生成，下路把动作后的观测交给 Agent 用于自我修正。

本页按信号抵达的时机区分前馈和反馈。上下两组都有星形与齿轮，下一页按判断方式区分推断式与程序化。
-->

---
layout: explain
class: lesson-page folio
title: "程序化检查与推断式检查"
---

::header::

<p class="course-topic">第 02 课<br>为 Agent 接入工程能力</p>

# 程序化检查与<br>推断式检查

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/boeckeler-harness-types.png" alt="上排向右的指引在动作前生效，下排向左的反馈来自检查。红色表示推断式判断，蓝绿色表示程序化判断。" /><figcaption><a href="https://martinfowler.com/articles/harness-engineering.html#FeedforwardAndFeedback" target="_blank" rel="noopener">原图 · Birgitta Böckeler · Harness 类型</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>横向看时机</b>上排向右，指引在行动前提供约束。下排向左，检查把结果反馈给执行者。</p><p><b>按颜色看判断方式</b>蓝绿色按明确规则计算，红色依据材料作出推断。推断须保留依据和人工裁决入口。</p></aside>
</div>

<!--
程序化判断按明确规则计算结果，推断式判断根据材料评价含义与取舍。两种方式都可用于事前提示或事后核验。推断结论需附可复查依据及裁决责任。

时机与判定方式是两个独立维度。评审意见要回到原始要求与当前产物检验。
-->

---
layout: explain
class: lesson-page
title: "固定触发与有限返修"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 固定触发与有限返修

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/41-retry-loop.svg" alt="通过则继续。按额度返修后回到当前候选复检入口，阻塞或超限交还责任人。" /><figcaption>AI4SE 教案图 · <a href="https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2" target="_blank" rel="noopener">Stripe · 执行与检查</a></figcaption></figure>
<aside><p>在约定事件触发检查，每次返修后都复检当前候选。阻塞或超限时，交还最后版本和失败记录。</p></aside>
</div>

<!--
在约定事件处调用检查，按结果选择继续、返修或交还责任人。约定可重试的失败类型和次数上限。每次返修后复验当前版本。

无限重试会掩盖环境故障或标准冲突。异常交还应附上最后版本、失败位置和已尝试的修正。
-->

---
layout: explain
class: lesson-page
title: "可复跑的失败报告"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 可复跑的失败报告

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/42-failure-record.svg" alt="依据最后确证位置，区分执行未确认、依赖阻塞和行为失败。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>按最后可证实的位置记录</b><p>交付记录关联版本、输入、入口和原始输出。分别写明断言偏差、解除阻塞的条件或缺失的触发记录。</p></div></aside>
</div>

<!--
报告让接手者能够重现和判断。仅有通过或失败的总状态，无法确认检查到达哪个断言。

缺少触发或入口证据时，执行状态尚未确认。还要核查记录系统是否完整。
-->

---
layout: explain
class: lesson-page
title: "将检查结果接回运行路径"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 将检查结果接回运行路径

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/43-check-trace.svg" alt="调用方提交候选和输入，检查入口驱动受检动作，取得观察结果后向调用方回传报告。" /><figcaption>AI4SE 教案图 · <a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheInnerLoopBehavioralHarness" target="_blank" rel="noopener">原始研究 · Harness 对照实验</a></figcaption></figure>
<aside><div><b>沿调用往返查断点</b><p>固定输入与预期，在受控依赖下执行。复核约定边界的效果和返回报告，逐段验证已经抵达的位置。</p></div></aside>
</div>

<!--
从输入和预期出发，控制依赖并调用项目检查，在约定边界观察外部效果。把原始结果、判定及受检版本写入报告，让运行层能关联到触发请求。

接线验证要沿完整路径核实。检查已经执行但结果未送达时，执行者仍缺少决策反馈。
-->

---
layout: explain
class: course-section
title: "团队工作方式的调整"
---

::header::

<p class="course-topic">第 06 节</p>

# 团队工作方式的调整

<p class="course-lead">持续维护规则、环境和评价标准，才能让后续工作重复使用这些入口。</p>

<img class="chapter-sketch" src="/figures/chapters/2-44.svg" alt="团队持续维护规则与评价依据。">

<!--
先明确维护职责，再看实测中的质量、时长和开销。
-->

---
layout: explain
class: lesson-page folio
title: "团队维护可委托的工程入口"
---

::header::

<p class="course-topic">第 02 课　/　团队工作方式的调整</p>

# 团队维护<br>可委托的<br>工程入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/dora-capabilities.png" alt="左侧 AI Adoption × 与七项团队能力形成交互项，连线指向研究观察到的相关结果。" /><figcaption><a href="https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model" target="_blank" rel="noopener">DORA · Introducing the DORA AI Capabilities Model</a></figcaption></figure>
<aside><p><b>从左侧括号读起</b>在不同的团队能力水平下，AI 采用与交付结果的关联可能不同。</p><p><b>沿连线看结果</b>版本控制连接团队表现和个人效能。调查中的关联不能单独证明因果。</p></aside>
</div>

<!--
左侧 AI Adoption × 与括号内的七项能力构成交互项。沿版本控制一行可读到团队表现和个人效能。连线表示研究中的条件关联，无法单凭观察性调查推断因果。

团队要持续维护资料、隔离环境、规则和独立复核入口。实际效果还要用本团队同类工作的记录复验。
-->

---
layout: explain
class: lesson-page folio
title: "同看通过数、时长和开销"
---

::header::

<p class="course-topic">第 02 课　/　团队工作方式的调整</p>

# 同看通过数、时长和开销

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/jain-study.png" alt="横轴为单次平均估算开销（美元），纵轴为平均用时（分钟）。紫色 Sol 和橙色 Luna 各有两组。" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheEconomicsOfConsistentOutcomes" target="_blank" rel="noopener">Naresh Jain · 图 6　Cost vs Time</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>每组运行 10 次</b>每次须成功启动并通过全部 178 项检查。</p><p><b>加入 Harness 后</b>Sol 仍为 10/10，Luna 从 3/10 提高到 10/10。</p><p><b>两种模型</b>单次平均用时和估算开销均增加。</p></aside>
</div>

<!--
横轴是 API 等价估算开销（美元），纵轴是用时（分钟）。每个点表示同一条件下十次运行的均值。整次通过数另据作者的研究记录，分母为十次运行。每次成功启动并通过全部 178 项外部检查才计一次通过。

这些数据只支持该研究条件下的比较。换到本团队的任务分布，还要用相同评价协议重新取证。
-->

---
layout: explain
class: course-section
title: "项目机制配置"
---

::header::

<p class="course-topic">第 07 节</p>

# 项目机制配置

<p class="course-lead">从资料入口到服务器端门禁，核对各项机制在哪里生效。</p>

<img class="chapter-sketch" src="/figures/chapters/2-47.svg" alt="项目说明引导执行，服务器上的门禁负责强制检查。">

<!--
按项目说明、能力选择、事件触发、权限和结果接手的顺序逐项定位。
-->

---
layout: explain
class: lesson-page
title: "项目说明的实际加载范围"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 项目说明的实际加载范围

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/48-instructions-tree.svg" alt="从仓库根目录沿祖先路径查找当前工作目录适用的说明，旁支目录不在此路径上。" /><figcaption>AI4SE 教案图 · <a href="https://developers.openai.com/codex/guides/agents-md/" target="_blank" rel="noopener">Codex · 项目说明的加载</a></figcaption></figure>
<aside><div><b>以实际启动位置为准</b><p>从干净工作区核对查找顺序、生效说明和版本，再运行其指向的检查。更换宿主后重验查找规则。</p></div></aside>
</div>

<!--
项目说明指向现行规则与检查入口，宿主规定查找顺序和作用域。在干净工作区从目标目录启动，核对实际加载的说明、范围与可运行入口。

Codex 的 AGENTS.md 查找规则适用于该宿主。跨宿主复用时要重新验证发现和加载。
-->

---
layout: explain
class: lesson-page
title: "项目 Skill 的适用条件与生效验证"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 项目 Skill 的适用条件与生效验证

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/anthropic-skill-levels.webp" alt="项目 Skill 的适用条件与生效验证，从分层加载到实际生效" /><figcaption><a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills" target="_blank" rel="noopener">Anthropic · The anatomy of a skill 原图</a></figcaption></figure>
<aside><div><b>从分层加载到实际生效</b><p>元数据供发现，选用后加载主说明，再按需读取资源。unlimited* 指可捆绑的资源总量，本轮上下文仍有限。另查受检版本和返回报告。</p></div></aside>
</div>

<!--
先核对任务符合 Skill 的适用范围，再从运行记录确认此次确实选中。核对是否调用了项目检查、检查了哪个版本，以及报告能否追溯到本次执行。

能力已安装只提供发现条件。选中、执行和留下结果，是三项分别可核对的事实。
-->

---
layout: explain
class: lesson-page
title: "MCP 与 LSP 的职责"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# MCP 与 LSP 的职责

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/50-protocol-peers.svg" alt="MCP 客户端连接 MCP 服务端，LSP 客户端独立连接语言服务器。" /><figcaption>AI4SE 教案图 · <a href="https://modelcontextprotocol.io/docs/learn/architecture" target="_blank" rel="noopener">MCP · 协议架构</a> · <a href="https://microsoft.github.io/language-server-protocol/" target="_blank" rel="noopener">LSP · 语言服务协议</a></figcaption></figure>
<aside><div><b>分别核对协议能力</b><p>MCP 客户端发现能力后，可调用工具、读取资源、获取提示模板。LSP 提供定义、引用和诊断。实际可用范围取决于服务端和执行身份。</p></div></aside>
</div>

<!--
MCP 为宿主接入外部工具、资源和提示模板，每个服务端对应独立客户端。语言服务器协议 LSP 为语言工具提供符号、引用与诊断等代码智能。

两种协议可以出现在同一工程链路。确认调用能力时要查服务端实际提供的操作及执行身份。
-->

---
layout: explain
class: lesson-page
title: "事件触发、检查工作流与合入门禁"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 事件触发、检查工作流与合入门禁

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/51-enforcement.svg" alt="Hook 触发工作流，工作流报告结果，服务器核对候选与必需检查。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>区分触发、执行与强制关口</b><p>宿主 Hook 留触发记录，工作流执行检查并回传，服务器核对当前候选的必需检查。失败与未运行均须按门禁规则处理。</p></div></aside>
</div>

<!--
本地触发可改善反馈速度。强制关口还要查服务器端配置及其对实际候选的判定。
-->

---
layout: explain
class: lesson-page
title: "授权覆盖实际操作"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 授权覆盖实际操作

::default::

<div class="atlas tall">
<figure><ProjectionImage src="/figures/openai-harness-sandbox.png" alt="沙箱内工具经过网关访问外部目标，网关在沙箱外管理凭证。" /><figcaption><a href="https://openai.github.io/openai-agents-python/sandbox/guide/#how-the-pieces-fit-together" target="_blank" rel="noopener">原图来源 · OpenAI Agents SDK · Sandbox concepts</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><div><b>按实际执行位置授权</b><p>沿沙箱外的网关读凭据边界。工作区写入、远端读写与发布分别核对实际身份、对象、范围和期限。</p></div></aside>
</div>

<!--
分别核对本地工作区写入、远端系统访问和发布动作需要的身份与权限。读取资料与改变状态分别授权。记录授权对象、范围、期限和审查人。

调用方能够发出请求，仍要看目标侧是否接受其身份。权限变更应重新核验实际可执行范围。
-->

---
layout: explain
class: lesson-page
title: "接手续作前核对当前版本"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 接手续作前核对当前版本

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/candidate-evidence-binding.svg" alt="旧检查绑定原组合，提交或基线变化后对新组合复验。" /><figcaption>AI4SE 教案图 · 候选版本与复验记录</figcaption></figure>
<aside><div><b>重新核对当前候选</b><p>接手时对齐任务目标、现行规则、产物版本和最近检查。登记仍可沿用的证据、待重做项与确认责任。</p></div></aside>
</div>

<!--
交接材料提供线索。当前版本与当时记录不一致时，要先界定差异影响的结论。
-->

---
layout: explain
class: lesson-page folio vertical
title: "用原始验收条件组织复核"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 用原始验收条件组织复核

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/jain-setup.png" alt="相同要求分别进入有无开发期 Harness 的工作区。下方外部评价器向上检查两个候选服务，再汇总各次结果。" annotation="jain" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#ExperimentSetup" target="_blank" rel="noopener">原图 · Naresh Jain · 图 1</a> · 一处副注中文概括 · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>从原始要求出发</b>两个隔离工作区收到相同要求。左侧有开发期工具和反馈，右侧没有这套机制。</p><p><b>沿下方箭头向上看</b>同一外部评价器独立检查两组候选服务。复核者回到原始验收条件，记录偏差、未覆盖范围和决定依据。</p></aside>
</div>

<!--
复核者读取已确认的原始要求，取得实际候选版本与可重复检查入口。独立观察结果，记录偏差、未覆盖条件和接受或退回的依据。

只阅读实现者的完成说明会继承其遗漏。复核需要能从原始材料重新作出判断。

图中下方两条线由同一外部评价器指向两个生成服务，表示评价器从外部发起检查。图中的 178 项自动检查只属于该研究。
-->

---
layout: explain
class: course-section
title: "搭建和改进 Harness"
---

::header::

<p class="course-topic">第 08 节</p>

# 搭建和改进 Harness

<p class="course-lead">先证明检查能发现偏差，再评价反馈是否改善整项交付。</p>

<img class="chapter-sketch" src="/figures/chapters/2-55.svg" alt="检查能发现偏差与整项交付改善需要分层评价。">

<!--
从干净环境建立基线，沿缺失证据定位问题，并由维护者版本化改进。
-->

---
layout: explain
class: lesson-page
title: "从干净工作区建立基线"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 从干净工作区建立基线

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/56-baseline-fork.svg" alt="从同一干净起点分别验证缺陷能被识别、正常行为能通过。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>用相同环境建立起点</b><p>固定干净工作区、依赖与入口。缺陷版须到达目标断言，正常行为应通过；依赖或权限受阻时先恢复环境。</p></div></aside>
</div>

<!--
固定项目版本、依赖、授权和启动条件，按公开入口执行检查。分别保留已知缺陷与正常行为的基线，记录环境阻塞和不可取得的证据。

独立工作区能暴露本地残留状态或隐含配置。基线可重现后，机制变化才有可比起点。
-->

---
layout: explain
class: lesson-page
title: "定位缺失证据的环节"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 定位缺失证据的环节

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/57-missing-checkpoint.svg" alt="按触发、调用、断言、回传的先后顺序排查第一个证据缺口。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>先查第一个证据缺口</b><p>核对触发、入口与依赖，再查目标断言及回传。链路完整仍漏检时，回到断言所观察的边界。</p></div></aside>
</div>

<!--
沿规则可达、检查触发、入口执行、反馈抵达、判据覆盖逐段核对。用最早缺失的记录定位断点，区分缺少规则、缺少检查与反馈延迟。

若完整链路都留下记录而偏差仍被接受，应回到断言及观察边界检验其充分性。
-->

---
layout: explain
class: lesson-page
title: "将可表达的架构规则接到检查"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 将可表达的架构规则接到检查

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/58-rule-matrix.svg" alt="用规则允许或禁止与检查放行或拦截两个维度识别误报和漏报。" /><figcaption>AI4SE 教案图 · <a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#StaticCodeAnalysisDependencyRules" target="_blank" rel="noopener">架构依赖检查 · 原作者说明</a></figcaption></figure>
<aside><div><b>分别检查误报与漏报</b><p>架构责任人先确认允许的依赖和例外。误报复核规则，漏报补查覆盖；难以判定的部分交由人工评审。</p></div></aside>
</div>

<!--
确认允许的依赖方向与例外，再将可判定部分转为自动检查。用允许与禁止的依赖关系验证误报和漏报，保留人工判断入口。

检查只能约束已表达的架构关系。规则与代码边界调整后应重验检测效果。
-->

---
layout: explain
class: lesson-page
title: "第一层复验：断言能否抓住缺陷"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 第一层复验：断言能否抓住缺陷

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/59-sensitivity.svg" alt="相同断言在缺陷版失败、修复版通过，还需复查正常行为。" /><figcaption>AI4SE 教案图 · <a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#MutationTesting" target="_blank" rel="noopener">开发 Agent 的检查机制</a></figcaption></figure>
<aside><div><b>分开验证敏感性与回归</b><p>同一判据在已知缺陷版失败、在修复候选版通过，再核对正常行为。整项交付效果留给第二层比较。</p></div></aside>
</div>

<!--
这层证据证明断言对目标偏差敏感。反馈是否降低整项工作成本，还要用独立任务比较。
-->

---
layout: explain
class: lesson-page folio vertical
title: "第二层复验如何比较交付结果"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 第二层复验如何比较交付结果

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/jain-setup.png" alt="相同要求分别进入有无开发期 Harness 的工作区。下方外部评价器向上检查两个候选服务，再汇总各次结果。" annotation="jain" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#ExperimentSetup" target="_blank" rel="noopener">原图 · Naresh Jain · 图 1</a> · 一处副注中文概括 · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>固定共同起点</b>用相同任务和同一外部评价器，比较有无开发期 Harness 的两组结果。</p><p><b>按次保留结果</b>记录失败、耗时和资源开销，再汇总质量和波动。</p><p><b>区分整体与局部</b>两组比较针对整套机制，无法分离单个工具或某项反馈的作用。</p></aside>
</div>

<!--
研究比较接入与未接入整套开发期 Harness 的两组结果。工具、规范与检查反馈同时变化，不能把差异归因于其中一个环节。
列出原流程由谁执行哪一步，以及新配置改变的机制。保持任务、版本、模型、数据和环境可比。只改变待测机制，按相同独立标准重复核验，记录通过率、波动、耗时和开销。

先按原流程说明原来由谁查依据、执行检查和裁决。新流程只替换待测环节，独立评价方沿用原标准。分别保留每次试验的失败、耗时和资源开销。同一任务的比较不能直接给出另一类任务的收益。

图中下方两条线由同一外部评价器指向两个生成服务，表示评价器从外部发起检查。图中的 178 项自动检查只属于该研究。
-->

---
layout: explain
class: lesson-page
title: "从开工到可合并的整项成本"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 从开工到可合并的整项成本

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/61-cost-scope.svg" alt="统一交付区间，直接投入和共享维护成本分别记录。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>区分单项投入与共享维护</b><p>同类工作按同一起止点记录用时、质量、返工、人工和计算成本。共享配置、环境、工具按明示规则分摊。</p></div></aside>
</div>

<!--
按同类工单、相同起点和可合并终点，比较质量、总耗时、返工与人工投入。计入计算开销，并按明确的使用量或期间分摊固定维护成本。

局部执行变快可能伴随更多复核。只有把相同终点之前的投入都纳入，才有可比的成本口径。
-->

---
layout: explain
class: lesson-page
title: "将改进纳入版本与复测"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 将改进纳入版本与复测

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/62-version-retest.svg" alt="从原版本到规则改动、复测记录与批准生效，每一项均可追查。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>把每次规则变化接到复测记录</b><p>记录改动、版本、受影响检查和复测结果。负责人确认生效条件，保留回查与修正依据。</p></div></aside>
</div>

<!--
给规则、工具与检查标出版本和维护人，登记批准条件与适用范围。变更后复跑基线和代表任务，保留结果、回归及更新或撤回决定。

维护责任包含配置失效后的处置。让后续运行能查到当时采用的机制及其证据。
-->

---
layout: explain
class: lesson-page
title: "项目 Harness 的交付证据"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 项目 Harness 的交付证据

::default::

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/63-delivery-dossier.svg" alt="现行规格、候选版本、实测证据与责任决定绑定同一交付项。" /><figcaption>AI4SE 教案图</figcaption></figure>
<aside><div><b>从运行能力追到交付确认</b><p>项目规则可查、检查可运行、反馈可追溯、改进可比较。将它们关联到同一规格、同一候选及有权确认结果的人。</p></div></aside>
</div>

<!--
项目提供了通用检查，下一课将说明每次变更怎样选择检查，并在规格或候选变化后复核证据。
-->
