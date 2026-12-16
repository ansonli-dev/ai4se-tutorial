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
title: "Agent 与项目 Harness"
---


::header::

<p class="course-topic">第 02 课</p>

# Agent 与项目 Harness

::default::

<div class="cover-copy"><p>每次修改都要留下<br>可复验的证据。</p><p>把验收条件接到可运行的检查，再用独立复验判断项目 Harness 的配置是否改善交付。</p></div>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/jain-behavioral-harness.png" alt="编码 Agent 使用插件运行 API 测试。测试调用待测服务并向插件报告结果，服务依赖由 HTTP 和 Kafka 模拟程序提供。" /><figcaption><span>左下方的插件运行 API 测试，再接收测试报告。</span><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheInnerLoopBehavioralHarness" target="_blank" rel="noopener">原图 · Naresh Jain · Behavioral harness</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>

<!--
第一课给出了单次运行的上下文、工具和权限边界。本课先看团队已有的工程反馈，再把这些能力接到运行路径。图中 BFF 为前端提供后端服务。紫框表示辅助验证的组件，课程关注测试如何把证据送回执行者。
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

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/gitlab-pipeline-stages.png" alt="GitLab 按 Build、Test、Deploy 三列组织流水线，九项作业各自显示运行状态。" /><figcaption><span>从左到右是构建、测试和部署。<br>绿勾标明各项作业的状态。</span><a href="https://docs.gitlab.com/ci/pipelines/#group-jobs-by-stage-or-needs-configuration" target="_blank" rel="noopener">原图 · GitLab · Pipeline stages</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>

<!--
检查层次取决于需要观察的效果。验证完成后，还要核对实际送入目标环境的制品。
-->

---
layout: explain
class: lesson-page folio
title: "从意图确认业务预期"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 从意图确认<br>业务预期

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/cucumber-example-map.png" alt="黄卡记录需求，蓝卡列出业务规则，绿卡说明规则的具体表现。右侧粉卡单列待确认的问题。" /><figcaption><a href="https://cucumber.io/blog/bdd/example-mapping-introduction/#how-it-works" target="_blank" rel="noopener">原图 · Matt Wynne · Example Mapping</a> · <a href="./figures/lesson-02-sources/CUCUMBER-WEBSITE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>从黄卡读到绿卡</b>从需求找到蓝卡上的规则，再看下方绿卡如何说明行为。</p><p><b>右侧粉卡 · 待确认</b>登记未决问题的影响和裁定人。确认适用范围后，再写入验收依据。</p></aside>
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/cucumber-gherkin-steps.png" alt="Given 与 And 写明起始条件，When 是核对清单，Then 表示没有需要再买的物品。" /><figcaption><a href="https://cucumber.io/docs/gherkin/reference/#and-but" target="_blank" rel="noopener">原文截图 · Cucumber · Gherkin</a> · <a href="./figures/lesson-02-sources/CUCUMBER-WEBSITE-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>读 Given、When、Then</b>先看起始条件，再看触发操作，最后找出可观察的预期结果。</p><p><b>选定观察位置</b>从承诺的边界取证，写明谁能复核，以及哪些偏差需要退回。</p></aside>
</div>

<!--
图中 Given 和后续 And 列出已有物品。When 是核对清单，Then 描述预期结果。

验收还要指定允许的操作、复核人和取证位置。内部步骤成功，仍需从约定边界验证承诺的结果。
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
class: lesson-page folio report
title: "按验证目标选择测试范围"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 按验证目标<br>选择测试范围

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
class: lesson-page folio process
title: "单元测试界定局部规则"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 单元测试<br>界定局部规则

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-unit.svg" alt="领域逻辑、服务层与网关中的局部单元测试范围" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-unit-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看颜色与范围</b><p>黑纹外框标出服务的网络边界。粉纹小块标出隔离协作者的单元测试，红纹小块标出保留真实协作者的单元测试。</p></div><div><b>断言覆盖到哪里</b><p>两类检查都从选定单元的入口观察结果。使用替身的连接仍需另行检查。</p></div></aside>
</div>

<!--
单元测试只支持实际受检范围内的结论。先确定单元、输入、可观察输出和断言。按隔离需要选择替代协作者（solitary）或保留真实协作者（sociable）。

断言通过说明给定输入满足预期。用替身隔开的连接还需另验。
-->

---
layout: explain
class: lesson-page folio report
title: "组件测试控制外部依赖"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 组件测试<br>控制外部依赖

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-component-out-of-process.svg" alt="进程外组件测试经过公开入口调用微服务，边界外依赖受控" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-component-out-of-process-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看组件的公开入口</b><p>从进程外通过真实协议驱动服务，观察其内部多个单元协作后的整体结果。</p></div><div><b>看外部边界</b><p>Stub 提供受控返回。结论覆盖当前替代条件下的组件行为。</p></div></aside>
</div>

<!--
从公开入口驱动组件内的多个单元，观察整体输出和状态。外部依赖受控，替身须符合接口约定，才能复现正常、失败和恢复条件。

图中边界标出进程外测试的范围。组件也可以在进程内受检。下一层再查真实连接。
-->

---
layout: explain
class: lesson-page folio process
title: "集成测试检验真实连接"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 集成测试<br>检验真实连接

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-integration.svg" alt="两个独立的集成范围分别覆盖外部服务连接与数据存储连接" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-integration-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>看跨边界的连接</b><p>右上虚线框检验与外部服务的连接，左下框检验与数据存储的连接。可以分别检查。</p></div><div><b>保留连接证据</b><p>记录参与双方版本、真实依赖、输入和实测效果，同时标明其余连接的覆盖情况。</p></div></aside>
</div>

<!--
集成测试可以只检验一对组件之间的真实连接。沿图中两处边界分别核对调用、数据传递和目标状态。

登记双方版本、依赖环境、实测结果和未覆盖的连接。受测代码规模无法单独说明覆盖范围。
-->

---
layout: explain
class: lesson-page folio
title: "契约验证连接两侧的证据"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 契约验证连接两侧的证据

::default::

<div class="atlas">
<figure><ProjectionImage :labels="['调用方契约', '跨契约检查', '提供方规范']" src="/figures/lesson-02-sources/pactflow-bidirectional.png" alt="左侧调用方测试产生交互契约，右侧提供方验证实现和规范，中间比较两份契约是否兼容。" /><figcaption>原图 · <a href="https://pactflow.io/blog/bi-directional-contracts/" target="_blank" rel="noopener">PactFlow · 双向契约验证</a></figcaption></figure>
<aside><p><b>两侧独立验证</b>左侧调用方用测试记录所需交互。右侧提供方核对实现与规范。</p><p><b>中间比对契约</b>按版本判断规范能否覆盖调用方所需的交互。</p></aside>
</div>

<!--
图中两侧各自验证，再把两份契约关联到具体版本检查兼容性。经典契约验证则向提供方重放调用方记录的交互。决定能否部署时，还要查目标环境中的对端版本。
-->

---
layout: explain
class: lesson-page folio process
title: "端到端测试观察完整路径"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 端到端测试<br>观察完整路径

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/clemson-end-to-end.svg" alt="端到端检查涵盖多项服务和外部依赖的组合" /><figcaption><a href="https://martinfowler.com/articles/microservice-testing/#testing-end-to-end-diagram" target="_blank" rel="noopener">Toby Clemson · 测试范围原图</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><div><b>沿系统边界读图</b><p>一次检查从使用者可达的入口驱动关键行为，并在约定终点读取外部效果。</p></div><div><b>控制成本</b><p>固定起始数据，记录真实或接近目标的环境、依赖版本及清理条件。</p></div></aside>
</div>

<!--
按验收条件确定入口和观察终点，优先覆盖高风险路径。在真实或接近目标的环境观察最终外部状态，固定起始数据，记录依赖版本与清理条件。

完整环境也会增加失败来源。路径证据须绑定到待合入的候选版本。
-->

---
layout: explain
class: lesson-page folio vertical
title: "合入前复验实际候选提交"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 合入前复验实际候选提交

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/github-checks-by-commit.png" alt="在 Checks 页签打开提交列表，可按提交标识切换检查结果。" /><figcaption>原图 · <a href="https://docs.github.com/en/pull-requests/reference/status-checks" target="_blank" rel="noopener">GitHub · 状态检查</a> · <a href="https://docs.github.com/en/actions/tutorials/store-and-share-data#validating-artifacts" target="_blank" rel="noopener">制品摘要核验</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>在 Checks 中定位提交</b>当前打勾的提交是 0644420，蓝色高亮的是另一条。合入前还要核对目标分支与变更分支组成的候选。</p><p><b>从提交追到制品</b>提交标识定位源码，制品摘要核对构建产物。把两者与检查报告关联。</p></aside>
</div>

<!--
本地结果对应工作区基线与改动。图中按提交查看检查，仍要查检查实际运行在哪一版候选上。采用合并提交时，目标分支与变更分支共同决定受检内容。

保留候选提交、构建记录、制品摘要和必需检查结果。代码组合变化后复核受影响的证据。部署前还要查目标环境实际运行的对端版本。
-->

---
layout: explain
class: lesson-page folio
title: "部署前核对对端版本"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# 部署前核对<br>对端版本

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/pactflow-can-i-deploy.png" alt="查询命令指向 production，结果行列出消费方 Foo 23、提供方 Bar 56，兼容验证结果为 true。" /><figcaption><a href="https://pactflow.io/blog/can-i-deploy/" target="_blank" rel="noopener">原图 · PactFlow · Can I Deploy</a></figcaption></figure>
<aside><p><b>首行 · 候选与环境</b>查询 Foo 23 能否部署到 production。结果行显示对端为 Bar 56。</p><p><b>结果行 · 核对组合</b>true 对应这两个版本。对端更新后重新查询，登记或验证结果缺失时保留待验。</p></aside>
</div>

<!--
环境登记决定查哪份证据。结果可预生成，也可在查询时生成。环境实际版本无法确认时保留待验。

契约兼容只回答约定能否匹配。确认数据写入还须读取目标系统的实际状态。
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
<aside><p><b>橙框内的五个阶段</b>源码进入构建阶段。制品只打包一次，依次进入 Beta、Gamma 和生产环境。</p><p><b>每次放行</b>比对受检与部署制品的摘要。记录提交、环境配置、实测结果与决定。</p><p><b>图例</b>橙色为必需项，灰色为建议项。</p></aside>
</div>

<!--
同一提交重新构建后，先比对制品摘要，再按检查对象和环境确定哪些证据仍然适用。部署记录应能追到目标环境实际运行的制品。

图中橙色和灰色区分 AWS 的要求与建议。执行结果要查各环境的记录。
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
<figure><ProjectionImage :labels="['4　代码与依赖', '7　部署审批', '13b　集群日志', '14　安全信号']" src="/figures/references/microsoft-devsecops-aks.svg" alt="图中 4 是代码安全检查，7 是部署审批，13b 把集群日志送往分析服务，14 连接安全监测。" /><figcaption><a href="https://learn.microsoft.com/en-us/azure/architecture/guide/devsecops/devsecops-on-aks#process-flow" target="_blank" rel="noopener">原图 · Microsoft Learn · DevSecOps on AKS</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>交付前 · 图中部</b>在 GitHub 检查代码和依赖，部署审批时核对身份和环境。</p><p><b>运行中 · 图右侧</b>追踪集群日志与安全信号，把异常关联到实际部署的版本。</p></aside>
</div>

<!--
设计时界定数据与权限，构建时检查依赖及制品来源。部署时核对身份和目标，运行时关联异常与版本，按风险保留证据。

不同系统对身份、数据和依赖的要求不同，选择的检查应能解释具体受控范围。
-->

---
layout: explain
class: lesson-page folio vertical
title: "GitOps 对齐声明与环境状态"
---

::header::

<p class="course-topic">第 02 课　/　验收、验证与交付</p>

# GitOps 对齐<br>声明与环境状态

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/argocd-architecture.png" alt="顶端的 Git 仓库接收合并。应用控制器与仓库服务位于 Argo CD 内部，部署箭头指向各环境的集群。" /><figcaption><a href="https://argo-cd.readthedocs.io/en/stable/operator-manual/architecture/" target="_blank" rel="noopener">原图 · Argo CD · 协调架构</a> · <a href="./figures/APACHE-2.0.txt" target="_blank" rel="noopener">Apache-2.0</a></figcaption></figure>
<aside><p><b>从 Git 读到控制器</b>合并更新期望状态。应用控制器比较仓库声明和集群实况，发现差异后按策略同步。</p><p><b>沿 Deploy 核对环境</b>查声明版本、同步记录和实际运行版本，再从用户入口验证行为。</p></aside>
</div>

<!--
合入声明只改变期望状态。从合入到同步完成之间，实际环境可能仍在运行旧版本。

查同步记录能定位协调器推进到哪一步。恢复后还要从使用者的入口重新验证行为。
-->

---
layout: explain
class: course-section
title: "工程文档"
---

::header::

<p class="course-topic">第 02 节</p>

# 工程文档

<p class="course-lead">检查需要可靠的依据。<br>团队要能找到它，也能更新它。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/openai-knowledge-limits.webp" alt="下方的外部文档、聊天消息和隐性知识位于 Codex 视野之外，右侧箭头把知识带入代码库。" /><figcaption><span>下方的文档、聊天和个人经验，<br>写入代码库后才对图中的<br>Codex 可见。</span><a href="https://openai.com/index/harness-engineering/#agent-legibility-is-the-goal" target="_blank" rel="noopener">原图 · OpenAI</a></figcaption></figure>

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
同一项规则可能被多份操作指南引用。把事实留在权威记录中，在入口标明维护者并链接到现行版本。

检查索引是否有用，关键在于读者能否从待作的决定找到对应依据。
-->

---
layout: explain
class: lesson-page folio process
title: "术语与状态的适用边界"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 术语与状态的适用边界

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/fowler-bounded-context.png" alt="销售和支持两个上下文都包含客户与产品，彼此关联的概念各有不同的本地关系。" /><figcaption>原图 · <a href="https://martinfowler.com/bliki/BoundedContext.html" target="_blank" rel="noopener">Martin Fowler · 限界上下文</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>先看中间的同名概念</b>两边都有客户和产品，各自的关系、状态与责任可以不同。</p><p><b>跨界时约定语义</b>核对接口两侧的输入、输出、允许的状态转换和可观察效果。</p></aside>
</div>

<!--
同名状态在两个边界内可能有不同成立条件。接口需要交代转换语义和可观察证据。
-->

---
layout: explain
class: lesson-page folio
title: "C4 的四层抽象"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# C4 的四层抽象

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/c4-abstractions.png" alt="从下往上依次是代码、组件、容器和软件系统。虚线连接不同抽象层次。" /><figcaption>原图 · <a href="https://c4model.com/abstractions" target="_blank" rel="noopener">Simon Brown · C4 四层抽象</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://c4model.com/abstractions/container" target="_blank" rel="noopener">C4 · 容器</a></figcaption></figure>
<aside><p><b>Code → Component</b>代码元素实现组件。组件组织相关行为，通过接口提供服务。</p><p><b>Container → System</b>组件属于容器。容器是应用或数据存储，多个容器协作构成系统。</p></aside>
</div>

<!--
从底部代码定位组件，沿虚线找到所属的应用或数据存储，再看它们共同组成的软件系统。C4 的容器划出代码运行或数据存储的边界。

这里的虚线表示层级关系。要判断组件如何交互，还需查看对应容器的组件图。
-->

---
layout: explain
class: lesson-page folio vertical
title: "C4 系统上下文图"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# C4 系统上下文图

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/c4-system-context.png" alt="左上使用者访问蓝色系统。系统借助右侧两个外部服务完成操作，红色服务向使用者发送邮件。" /><figcaption>原图 · <a href="https://c4model.com/diagrams/system-context" target="_blank" rel="noopener">Simon Brown · C4 系统上下文</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先定位蓝色系统</b>上方是使用者，右侧是外部系统。沿虚线箭头核对交互方向和目的。</p><p><b>再判断是否需要展开</b>了解系统内部的运行职责、通信和接口时，改看容器图。</p></aside>
</div>

<!--
这张图省略内部结构，保留系统与使用者和外部系统的关系。沿连接核对交互目的和外部约束。

定位单个容器内部的职责用组件图，追查容器间通信看容器图，判断系统对外依赖看系统上下文图。
-->

---
layout: explain
class: lesson-page folio vertical portrait
title: "RFC 讨论方案，ADR 记录决定"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# RFC 讨论方案，<br>ADR 记录决定

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/aws-adr-update.png" alt="变更现有决定时先新建提案，团队评审后可接受、拒绝或要求修改。新决定被接受后旧决定转为已替代。" /><figcaption><a href="https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html" target="_blank" rel="noopener">原图 · AWS Prescriptive Guidance · ADR 更新流程</a> · <a href="./figures/references/AWS-CC-BY-SA-4.0.txt" target="_blank" rel="noopener">CC BY-SA 4.0</a></figcaption></figure>
<aside><p><b>RFC 征求意见</b>列出待决问题、备选方案及各自的代价。</p><p><b>ADR 记录决定</b>写明背景、决定与后果。需要变更时另起提案。</p><p><b>沿图中三条分支读</b>左下接受新决定，旧决定标为已替代。中下拒绝提案，记录原因，保留原决定。右侧回路表示修改后再审。</p></aside>
</div>

<!--
RFC 用于征求意见，列出未决问题、备选方案与代价。ADR 保存已作出的架构决定、依据、后果和适用状态。

沿 AWS 图核对提案、接受、拒绝和替代关系。记录深度取决于变更影响，现行决定须可追查。
-->

---
layout: explain
class: lesson-page folio
title: "开发规范关联检查入口"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 开发规范关联<br>检查入口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/github-reviews-and-checks.png" alt="第一栏等待评审批准。第二栏显示两项失败、三项等待、十三项成功。底部显示与基线没有冲突。" /><figcaption><a href="https://github.blog/changelog/2024-12-03-improved-pull-request-merge-experience-now-in-public-preview/" target="_blank" rel="noopener">原图 · GitHub · 合入前的评审和检查</a></figcaption></figure>
<aside><p><b>上方 · 人工评审</b>仍需一位有写入权限的评审人批准。</p><p><b>中间 · 自动检查</b>构建和静态检查失败，3 项等待，13 项通过。下方虽无合并冲突，仍须核对必需检查和评审要求。</p></aside>
</div>

<!--
图中列出检查状态，哪些检查属于必需项还要核对仓库规则。

把可判定的规则交给自动检查，把需要判断的约定交给评审人。规范写清范围、例外与批准人。改版时同步复核两种入口。
-->

---
layout: explain
class: lesson-page folio vertical
title: "可核验的操作指南"
---

::header::

<p class="course-topic">第 02 课　/　工程文档</p>

# 可核验的操作指南

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/kubernetes-check-service.png" alt="上方查询返回 NotFound。创建 Service 后再次运行同一查询，下方列表出现名为 hostnames 的服务。" /><figcaption><a href="https://kubernetes.io/zh-cn/docs/tasks/debug/debug-application/debug-service/#does-the-service-exist" target="_blank" rel="noopener">原文截图 · Kubernetes · 调试 Service</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://diataxis.fr/how-to-guides/" target="_blank" rel="noopener">Diátaxis · 操作指南</a></figcaption></figure>
<aside><p><b>先看两次查询</b>查询 hostnames 返回 NotFound。创建后复查，底部列出服务名、地址和端口 80/TCP。</p><p><b>课程补充 · 复跑指南</b>列清权限、依赖和起始状态。指出结果位置，区分操作偏差与环境阻塞，写明恢复条件。</p></aside>
</div>

<!--
服务出现在列表中只说明对象已创建，连通性仍需单独验证。

维护者在独立环境按指南复跑，核实权限与依赖足够，读者能找到失败信息、判断阻塞原因并按条件恢复。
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
<figure><ProjectionImage src="/figures/lesson-02-sources/python-docs-version.png" alt="左上角文档版本为 3.8.20。红色横幅提示该版本不再受支持，并提供当前稳定版本的文档入口。" /><figcaption><a href="https://docs.python.org/zh-cn/3.8/whatsnew/3.8.html" target="_blank" rel="noopener">原文截图 · Python 3.8.20 · 版本提示</a> · <a href="./figures/lesson-02-sources/PYTHON-3.8-PSF.txt" target="_blank" rel="noopener">PSF</a></figcaption></figure>
<aside><p><b>先核对版本</b>左上角标明 3.8.20。红条提示旧版已停止支持，蓝色链接指向当前稳定版。</p><p><b>课程补充 · 谁来更新</b>所有者维护现行依据。行为、权限或检查改变时，更新导航并标明替代关系。</p></aside>
</div>

<!--
先确认工作对象实际使用的版本，再找该版本的有效说明。旧版文档保留当时的决策背景，升级后须复核适用条件。每个适用范围维护一份权威依据。
-->

---
layout: explain
class: course-section
title: "敏捷迭代"
---

::header::

<p class="course-topic">第 03 节</p>

# 敏捷迭代

<p class="course-lead">有了依据和检查，就可以按<br>能独立验收的结果划分工作。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/atlassian-sprints.webp" alt="横向时间轴上，彩色条带标出不同工作项的安排，顶端列出迭代和发布节点。" /><figcaption><span>对照顶部迭代边界，沿彩色条带<br>看每项工作跨了几轮。</span><a href="https://www.atlassian.com/agile/scrum/sprints" target="_blank" rel="noopener">原图 · Atlassian · Sprints</a></figcaption></figure>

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

<div class="delivery-page concise">
<table class="delivery-table three"><thead><tr><th scope="col">核对项</th><th scope="col">验收条件</th><th scope="col">完成定义</th></tr></thead><tbody>
<tr><th scope="row"><i class="i-ph-target" aria-hidden="true"></i>适用范围</th><td>这一项工作承诺的可观察结果</td><td>产品增量应达到的共同质量标准</td></tr>
<tr><th scope="row"><i class="i-ph-users-three" aria-hidden="true"></i>谁来确认</th><td>由受理方确认目标行为和适用边界</td><td>团队遵循组织标准，必要时补充要求</td></tr>
<tr><th scope="row"><i class="i-ph-checks" aria-hidden="true"></i>交付证据</th><td>逐条对照预期与实际结果</td><td>按现行标准核查共同检查和评审记录</td></tr></tbody></table>
<p class="delivery-take">本项行为验收通过后，仍须核对共同的完成要求。两组条件各自保留适用版本与证据。</p></div>

<!--
验收条件是可补充使用的实践。完成定义是 Scrum 对产品增量质量状态的正式描述。组织设有标准时，团队至少满足该标准。

资料　[Scrum.org · 验收条件与完成定义](https://www.scrum.org/resources/blog/what-difference-between-definition-done-and-acceptance-criteria) · [Scrum Guide · 完成定义](https://scrumguides.org/scrum-guide.html#commitment-definition-of-done)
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

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/boeckeler-continuous-feedback.png" alt="上路检查代码库的持续偏移，下路读延迟、错误率和可用性，两路信号都返回编码 Agent。" /><figcaption><span>上路检查代码库的持续偏移。<br>下路把延迟、错误率和可用性<br>反馈给 Agent。</span><a href="https://martinfowler.com/articles/harness-engineering.html#TimingKeepQualityLeft" target="_blank" rel="noopener">原图 · Birgitta Böckeler</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>

<!--
先介绍信号和指标口径，再按版本比较，并把观察结果送回下一轮工作。图中反馈路径是作者提出的设计，实际效果还要查运行数据。
-->

---
layout: explain
class: lesson-page folio
title: "用运行信号定位受阻步骤"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 用运行信号<br>定位受阻步骤

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/opentelemetry-waterfall-trace.svg" alt="从 client 和 API 逐层展开调用。横条标出各次操作的起止，下一层可见子调用与重复轮询。" /><figcaption>原图 · <a href="https://opentelemetry.io/docs/concepts/observability-primer/" target="_blank" rel="noopener">OpenTelemetry · 追踪瀑布图</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先用指标和日志定位</b>用指标找出变化窗口，从日志提取时间、版本和请求标识。</p><p><b>再沿瀑布图追踪</b>纵向看调用层级，横向看起止时间。右下 3 次 /poll 的耗时相互重叠。</p></aside>
</div>

<!--
指标观察总体变化，日志保存离散事件，追踪关联一次请求中的多个步骤。用时间、版本和共同标识缩小范围，再核对相应原始记录。

只有总体指标时可以发现变化，难以解释哪次操作受阻。追踪覆盖和采样条件影响定位深度。
-->

---
layout: explain
class: lesson-page folio
title: "指标、目标与观察窗口"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 指标、目标与<br>观察窗口

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/google-sre-slo-window.png" alt="四周滚动窗口内，API 请求中非 5XX 的请求数除以全部 API 请求数。表格右侧列出 97% 的可用性目标。" /><figcaption><a href="https://sre.google/workbook/slo-document/#slis-and-slos" target="_blank" rel="noopener">原文截图 · Google SRE Workbook · 附录 A 的可用性条目</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>中列 · 指标 SLI</b>按四周滚动统计。图中用非 5XX 请求数除以全部 API 请求数。</p><p><b>右列 · 目标 SLO</b>97% 是这项服务的目标。错误预算为 3%。服务协议 SLA 另列承诺和未达后果。</p></aside>
</div>

<!--
先约定统计窗口、纳入条件与缺数处理。有效事件数大于零才计算达标率。缺少有效观测时，标明无法估计。

原文的 97% 是目标值。错误预算允许窗口内有 3% 的请求不达标。换服务时须重定规则。
-->

---
layout: explain
class: lesson-page folio
title: "按版本比较同一组信号"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 按版本比较<br>同一组信号

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/google-cloud-kayenta.png" alt="流量在负载均衡器后分为生产组、基线组和灰度组。基线与生产同为 v1.0，灰度运行 v1.1，两组指标送往灰度分析。" /><figcaption><a href="https://cloud.google.com/blog/products/gcp/introducing-kayenta-an-open-automated-canary-analysis-tool-from-google-and-netflix?hl=en" target="_blank" rel="noopener">原图 · Google Cloud · Kayenta 分流</a></figcaption></figure>
<aside><p><b>图中 · 找到比较组</b>沿分流看中、下两支。基线用 v1.0，候选用 v1.1。分别采集同一组指标。</p><p><b>课程补充 · 统一口径</b>固定窗口和判据。每组的达标数除以本组有效事件数，核对流量构成后再比较。</p></aside>
</div>

<!--
一组没有有效事件时，该组达标率无法估计，两组差异也无法计算。小流量版本的变化容易被总体指标掩盖。

分别保留每组分子、分母。判断观察到的差异是否可靠，还要考虑样本量、波动和两组流量构成。
-->

---
layout: explain
class: lesson-page folio
title: "错误预算的消耗速率"
---

::header::

<p class="course-topic">第 02 课　/　可观测性与线上反馈</p>

# 错误预算的<br>消耗速率

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/references/sre-error-budget-burn.webp" alt="横轴是按固定速率消耗的天数，纵轴是剩余错误预算。消耗率越高，预算线下降越快、触底越早。" /><figcaption><a href="https://sre.google/workbook/alerting-on-slos/" target="_blank" rel="noopener">原图 · Google SRE Workbook · 图 5-4</a> · <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a></figcaption></figure>
<aside><p><b>计算消耗率</b>目标允许的未达标比例大于零时，用窗口内实测的未达标比例除以该值。零预算按另行约定处理。</p><p><b>读图与告警</b>蓝线 30 天用完，橙线消耗率是蓝线的 10 倍，3 天用完。告警要核对长短窗口、事件量和处置能力。</p></aside>
</div>

<!--
先核对两处分母。没有有效事件时无法估计未达标比例。目标允许的未达标比例为零时，按零预算的告警规则处理。

图中每条线假定消耗速率固定。实际告警要结合观察窗口、业务量和处置能力确定阈值。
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
<aside><p><b>从右上读到底部虚线</b>监控信号经运维人员反馈给开发者。待办记录受影响的行为、版本、时间窗和证据。</p><p><b>用相同口径复查</b>约定预期改善和验收方法，交付后核对结果，将结论写回原记录。</p></aside>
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

# 为 Agent<br>接入工程能力

<p class="course-lead">将团队已有的工程依据、检查<br>与反馈接到 Agent 的运行路径。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/boeckeler-change-lifecycle.png" alt="从左侧的项目指引进入中间的编码 Agent。右侧自检、人工评审和流水线分别返回信号。" /><figcaption><span>左侧指引先进入 Agent。<br>右侧自检、评审和流水线<br>再返回结果。</span><a href="https://martinfowler.com/articles/harness-engineering.html#TimingKeepQualityLeft" target="_blank" rel="noopener">原图 · Birgitta Böckeler · Change lifecycle</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>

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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/claude-bash-permission.png" alt="界面显示 npm test 与执行说明，可单次允许、记住匹配规则、切换到自动模式或拒绝。" /><figcaption><a href="https://code.claude.com/docs/en/permissions#permission-system" target="_blank" rel="noopener">原图 · Anthropic · Claude Code 命令授权</a></figcaption></figure>
<aside><p><b>先读命令和授权范围</b>第 1 项只允许这次执行，第 2 项会记住匹配规则。第 4 项拒绝执行。</p><p><b>课程补充 · 暂停条件</b>范围未定时只在授权内查证。获准后修改并自检，高影响或越界时暂停。</p></aside>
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
<figure><ProjectionImage src="/figures/references/boeckeler-harness-layers.png" alt="灰色模型与紫色运行层组成编码工具或 SDK。最外层由项目团队提供规则和反馈。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/harness-engineering.html" target="_blank" rel="noopener">Birgitta Böckeler · Harness 分层</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>由内向外</b>灰色是模型，紫色是工具提供的运行层。最外层由项目团队提供规则和反馈。</p><p><b>接入交付流程</b>让执行者读到现行规则，在隔离环境运行检查，回传带版本的结果。</p></aside>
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
沿 Guides 和 Sensors 两条路径看信息何时抵达。事后才收到的检查结果，只能影响接下来的判断。

两条路径上都有星形和齿轮。下一页把信息抵达的时机与判断采用的方法分开。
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
class: lesson-page folio vertical
title: "固定触发与有限返修"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 固定触发与有限返修

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/stripe-checks.png" alt="实现后运行静态检查，发现问题可修正并复检。推送后等待持续集成结果，失败时转入修复分支。" /><figcaption>原图 · <a href="https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2" target="_blank" rel="noopener">Stripe · Minions 检查与返修</a></figcaption></figure>
<aside><p><b>图中 · 两个检查点</b>上方是本地静态检查与修正回路，下方是推送后的持续集成检查。</p><p><b>课程要求 · 有限返修</b>缺证先补查，环境受阻先解除阻塞。确认偏差、获准且有额度才返修，复检新候选。</p></aside>
</div>

<!--
先约定哪些偏差允许自动返修、每次复检针对哪一版、最多返修几次。标准有争议时交规则责任人裁定。达到上限仍未通过，就停止自动返修，交还最后版本、失败位置和已尝试的修正。
-->

---
layout: explain
class: lesson-page folio
title: "可复跑的失败报告"
---

::header::

<p class="course-topic">第 02 课　/<br>为 Agent 接入工程能力</p>

# 可复跑的<br>失败报告

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/playwright-report-assertion.png" alt="上方指出测试文件和 Chromium。错误明细显示等待 5000 毫秒后第 63 行断言超时，预期剩余 2 项，实测剩余 3 项。" /><figcaption><a href="https://playwright.dev/docs/running-tests#test-reports" target="_blank" rel="noopener">原图 · Playwright · HTML 测试报告</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先看 Errors</b>第 63 行断言等待 5 秒后超时。预期还剩 2 项，实际显示 3 项。</p><ProjectionDetail source="/figures/lesson-02-sources/playwright-report-assertion.png" :region="[625, 1299, 842, 101]" alt="预期还剩 2 项，实际显示 3 项" /><p><b>复跑还需哪些记录</b>关联候选版本、输入、检查入口和原始输出。执行未确认、依赖阻塞与断言失败分开处理。</p></aside>
</div>

<!--
必需检查未满足时暂停放行。执行未确认，检查维护者查触发和运行记录。环境、依赖或权限受阻，由对应负责人解除阻塞后复跑。

目标断言确实失败时，核对有效预期。行为偏差由实施方返修，标准冲突交规则责任人裁决。
-->

---
layout: explain
class: lesson-page folio
title: "将检查结果接回运行路径"
---

::header::

<p class="course-topic">第 02 课　/　为 Agent 接入工程能力</p>

# 将检查结果接回运行路径

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/jain-harness-sequence.png" alt="左侧 Agent 经插件发起测试。中间准备依赖、执行请求并核对结果，底部虚线将结果经插件送回 Agent。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheInnerLoopBehavioralHarness" target="_blank" rel="noopener">Naresh Jain · 检查结果回传</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>上方触发，中间执行</b>插件启动 API 测试。先设置模拟依赖，再发请求，最后核对调用和消息。</p><ProjectionDetail source="/figures/lesson-02-sources/jain-harness-sequence.png" :region="[415, 1034, 308, 64]" alt="测试向插件返回结果和覆盖率" /><p><b>底部虚线回传</b>结果和覆盖率返回插件，插件把结果交给 Agent。候选有效时可原版补证。</p></aside>
</div>

<!--
固定输入和预期，在约定边界观察效果。用受检版本把原始输出、判定和回传报告关联到触发请求。

维护者先查缺失的记录，必要时确认可安全补跑。若返修产生新候选，就在新版本上重跑必需检查和相关回归。
-->

---
layout: explain
class: course-section long-heading
title: "团队工作方式的调整"
---

::header::

<p class="course-topic">第 06 节</p>

# 团队工作方式的调整

<p class="course-lead">持续维护规则、环境和评价标准，<br>让后续工作能复用这些入口。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/boeckeler-sensors-scope.png" alt="从左至右是编码会话、持续集成流水线和重复检查，右下角标明生产运行反馈未纳入这次实验。" /><figcaption><span>三列分别是编码会话、持续集成<br>和重复检查。右下角的线上反馈<br>未纳入这次实验。</span><a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#OverviewOfAllSensorsUsed" target="_blank" rel="noopener">原图 · Birgitta Böckeler</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>

<!--
先明确维护职责，再看实测中的质量、时长和开销。原文的检查范围没有覆盖生产反馈。团队仍需指定线上监测与维护责任。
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
<aside><p><b>从左侧括号读起</b>团队能力水平不同，AI 采用与交付结果的关联也可能不同。</p><p><b>看中列第二行</b>版本控制连到右侧第一行的团队表现和第三行的个人效能。调查中的关联不能单独证明因果。</p></aside>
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
<figure><ProjectionImage :labels="['橙色 Luna · 紫色 Sol', '向右　估算开销增加', '向上　平均用时增加']" src="/figures/lesson-02-sources/jain-study.png" alt="横轴为单次平均估算开销（美元），纵轴为平均用时（分钟）。紫色 Sol 和橙色 Luna 各有两组。" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheEconomicsOfConsistentOutcomes" target="_blank" rel="noopener">Naresh Jain · 图 6　Cost vs Time</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>每种模型分两组</b>有无 Harness 各跑 10 次。启动成功且通过全部 178 项外部检查才算通过。</p><p><b>接入后看同色两点</b>横轴按美元计，纵轴按分钟计。两组都向右上移。Sol 保持 10/10，Luna 从 3/10 升至 10/10。</p></aside>
</div>

<!--
两组隔离运行，收到相同要求和基线说明，使用同一外部评价器。整套开发期 Harness 同时改变工具、规范与反馈。结果限于该研究条件。

每个点汇总十次运行。横轴是平均 API 等价估算开销，单位为美元。纵轴是平均用时，单位为分钟。通过数另据作者的研究记录。
-->

---
layout: explain
class: course-section
title: "项目机制配置"
---

::header::

<p class="course-topic">第 07 节</p>

# 项目机制配置

<p class="course-lead">从资料入口到服务器端门禁，<br>核对各项机制在哪里生效。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/boeckeler-sidecar.png" alt="右侧代码库的配置列出检查命令，左侧编码 Agent 通过辅助进程启动检查、读取结果。" /><figcaption><span>右侧配置列出检查命令。<br>左侧辅助进程调用工具，<br>读取检查结果。</span><a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#AppendixAboutTooling" target="_blank" rel="noopener">原图 · Birgitta Böckeler · Sensors sidecar</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>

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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/openai-instruction-tree.png" alt="从 payments 目录启动时，绿色标出根目录的 AGENTS.md 和 payments 下的 AGENTS.override.md。同目录的 AGENTS.md 被跳过。" /><figcaption><a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md#layer-project-instructions" target="_blank" rel="noopener">原文截图 · OpenAI · 项目说明的加载顺序</a></figcaption></figure>
<aside><p><b>沿绿色两行读</b>从 payments 目录启动时，Codex 先读根目录说明，再读子目录的覆盖文件。</p><p><b>同一目录只取一份</b>有有效的覆盖文件时，跳过同目录的 AGENTS.md。旁支目录不参与加载。</p></aside>
</div>

<!--
第一课讲项目说明写什么。这里核对实际启动位置。图中只展示项目内的查找路径。更换工作目录或宿主后，要重新核验加载顺序和生效版本。

在干净工作区先查读到了哪份说明，再查能否运行其中的检查命令。加载成功和检查执行成功分别留证。
-->

---
layout: explain
class: lesson-page folio
title: "项目 Skill 的适用条件与生效验证"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 项目 Skill 的<br>适用条件与<br>生效验证

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/anthropic-skill-bundle.webp" alt="左侧主说明引用右侧的参考资料和操作文档，操作文档还可指向脚本。" /><figcaption>原图 · <a href="https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills#the-anatomy-of-a-skill" target="_blank" rel="noopener">Anthropic · Skill 中的资源引用</a></figcaption></figure>
<aside><p><b>沿引用找入口</b>左侧 SKILL.md 引用右侧两份资料。先查适用范围和检查要求。</p><ProjectionDetail source="/figures/lesson-02-sources/anthropic-skill-bundle.webp" :region="[901, 160, 288, 52]" alt="右上方 pdf/reference.md" /><ProjectionDetail source="/figures/lesson-02-sources/anthropic-skill-bundle.webp" :region="[901, 563, 288, 52]" alt="右下方 pdf/forms.md" /><p><b>沿记录查执行</b>再查技能是否选中、检查是否执行、报告对应哪一版候选。</p></aside>
</div>

<!--
第一课讲了技能的发现与按需加载。图中主说明可指向多份资料。用于项目检查时，要能从这些资料找到实际检查入口。

读到主说明只能确认加载。把调用记录与返回报告对上，核实受检标识，才能确认检查覆盖了当前候选。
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/microsoft-language-servers.png" alt="VS Code 扩展宿主内两种语言客户端分别通过 LSP 与对应的语言服务器交换 JSON-RPC 消息。" /><figcaption><a href="https://code.visualstudio.com/api/language-extensions/language-server-extension-guide" target="_blank" rel="noopener">原图 · Microsoft · VS Code 语言服务器</a> · <a href="https://creativecommons.org/licenses/by/3.0/us/" target="_blank" rel="noopener">CC BY 3.0 US</a></figcaption></figure>
<aside><p><b>上下两条 LSP 连接</b>HTML 和 PHP 客户端各连自己的语言服务器。按服务器能力查询定义、引用和诊断。</p><p><b>回看第一课的 MCP</b>宿主经 MCP 客户端发现工具、资源与提示模板。实际可用范围还取决于服务端和执行身份。</p></aside>
</div>

<!--
图中两条连接都使用语言服务器协议 LSP。每个客户端负责一种语言服务。第一课第 30 页的 MCP 客户端也各自连接服务端。

两种协议都可以采用 JSON-RPC。核对实际支持的操作和执行身份，避免混用职责。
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
<figure><ProjectionImage src="/figures/lesson-02-sources/github-actions-event-runners.png" alt="事件触发工作流，第一个运行器执行作业一，随后第二个运行器执行作业二。作业各含多个步骤。" /><figcaption><a href="https://docs.github.com/en/actions/get-started/understand-github-actions#the-components-of-github-actions" target="_blank" rel="noopener">原图 · GitHub Actions · 事件与作业</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>从事件读到步骤</b>图中事件触发工作流，两个作业依次执行。展开步骤，核实目标断言是否运行。</p><p><b>再查合入门禁</b>GitHub 跳过的作业也可能报告成功。服务器按配置判定，必需断言缺证时评审人应暂停放行。</p></aside>
</div>

<!--
宿主 Hook 和工作流事件都能触发检查。触发记录只能说明事件发生，原始报告才说明断言是否执行。

跳过作业时先核对条件。缺证先补查，阻塞先解除，确认行为偏差后再返修。
-->

---
layout: explain
class: lesson-page folio vertical
title: "授权覆盖实际操作"
---

::header::

<p class="course-topic">第 02 课　/　项目机制配置</p>

# 授权覆盖实际操作

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/openai-harness-sandbox.png" alt="右上沙箱内的 Harness 运行 Agent 循环。右下网关持有凭证，代理请求访问左下方的数据与服务。" /><figcaption>原图 · <a href="https://openai.github.io/openai-agents-python/sandbox/guide/" target="_blank" rel="noopener">OpenAI Agents SDK · Harness in compute</a> · <a href="./figures/OPENAI-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>沙箱内的写入</b>核对执行者可以写入的工作区和路径。</p><p><b>经网关的外部访问</b>分别核对远端读写和发布所用的身份、对象、范围与期限。权限变更后重新核验。</p></aside>
</div>

<!--
沿用第一课沙箱外网关持有凭证的部署方式。工作区里的执行者和网关发起外部请求时所用的身份可能不同。

按每项操作比对授权记录和目标服务的实际访问记录。读取与写入分别查验，并保留审查人。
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/github-status-by-commit.png" alt="同一提交列表右侧有两个红叉和一个绿勾，分别对应不同的提交标识。" /><figcaption><a href="https://docs.github.com/en/pull-requests/reference/status-checks" target="_blank" rel="noopener">原图 · GitHub · 提交与检查状态</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>右侧按提交读状态</b>红叉和绿勾分别对应不同提交。先定位正在接手的版本，再打开它的检查报告。</p><p><b>课程补充 · 核对差异</b>对齐目标、现行规则、提交和基线。候选组合变动时，复验受影响项，记明可沿用证据和确认人。</p></aside>
</div>

<!--
第二课第 13 页讲如何选择受检提交。这里从工作交接出发，逐条确认原结论能否沿用。对照当前候选和受检组合，核实目标分支版本、环境和制品是否一致。旧报告只对当时受检条件负责。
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
<figure><ProjectionImage :labels="['有开发期 Harness', '无开发期 Harness']" src="/figures/lesson-02-sources/jain-setup.png" alt="相同要求分别进入有无开发期 Harness 的工作区。下方外部评价器向上检查两个候选服务，再汇总各次结果。" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#ExperimentSetup" target="_blank" rel="noopener">原图 · Naresh Jain · 图 1</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>从上方的共同要求出发</b>复核者取得已确认的验收条件、实际候选版本和可重复运行的检查入口。</p><p><b>沿下方绿色区域向上看</b>同一外部评价器用 178 项验收测试分别检查两组服务。复核者记录偏差、未覆盖范围和决定依据。</p></aside>
</div>

<!--
复核者要能独立读取实际结果。只看实现者的完成说明，可能漏掉原始要求中的条件。

图中两组可用的开发期反馈不同。下方的评价器从外部按同一标准检查两组服务。178 项检查仅适用于该研究。
-->

---
layout: explain
class: course-section
title: "搭建和改进 Harness"
---

::header::

<p class="course-topic">第 08 节</p>

# 搭建和改进<br>Harness

<p class="course-lead">先证明检查能发现偏差，<br>再评估反馈能否改善整项交付。</p>

<figure class="chapter-art"><ProjectionImage src="/figures/chapters/anthropic-eval-roadmap.webp" alt="从左向右，建设评测集、搭建评测环境，再核对执行轨迹、监视饱和度并长期维护。" /><figcaption><span>从左到右，先建评测集，再搭建<br>运行环境，最后持续维护评测。</span><a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents#maintain-and-use-the-eval-long-term" target="_blank" rel="noopener">原图 · Anthropic</a></figcaption></figure>

<!--
从干净环境建立基线，沿缺失证据定位问题，并由维护者版本化改进。
-->

---
layout: explain
class: lesson-page folio
title: "从干净工作区建立基线"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 从干净工作区<br>建立基线

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/swe-bench-table-9.png" alt="表中 base_commit 固定代码起点，FAIL_TO_PASS 和 PASS_TO_PASS 列出两类测试，env_install_commit 指定安装依赖所用的提交。" /><figcaption><a href="https://arxiv.org/pdf/2310.06770v3#page=17" target="_blank" rel="noopener">原表截图 · Jimenez 等 · SWE-bench 表 9</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>首尾两行 · 固定环境</b>base_commit 固定代码起点。末行固定安装依赖用的提交。两者都要记录。</p><p><b>表尾 · 两组测试</b>FAIL_TO_PASS 从失败转为通过，PASS_TO_PASS 始终通过。检查受阻时先恢复环境。</p></aside>
</div>

<!--
这张表定义 SWE-bench 单项任务的字段。对目标测试核实失败来自相应断言，另查原有正常行为。

课程要求从干净工作区开始，固定依赖、授权和检查入口。不能运行的检查单独登记，防止把环境异常判为缺陷。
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
<figure><ProjectionImage src="/figures/lesson-02-sources/github-failed-setup.png" alt="triage 作业标记为失败，红叉位于 Set up job，橙框选中日志行号 6。" /><figcaption><a href="https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs#viewing-logs-to-diagnose-failures" target="_blank" rel="noopener">原图 · GitHub Actions · 作业日志</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>先定位失败步骤</b>红叉落在 Set up job。橙框只是日志行号，不能据此判断业务断言失败。</p><p><b>课程补充 · 找证据缺口</b>依次查触发、调用、断言和回传。记录齐全仍漏检时，再查断言覆盖的行为。</p></aside>
</div>

<!--
图中作业准备阶段失败，需查原始日志和环境。逐段核对触发规则、检查入口和依赖、预期与实测值、报告投递和接收时间。定位最早缺失的证据，区分检查未运行、回传延迟和断言覆盖不足。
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

<div class="atlas wide">
<figure><ProjectionImage src="/figures/lesson-02-sources/boeckeler-dependencies.png" alt="路由依赖服务，服务可以依赖客户端与领域代码，客户端也依赖领域代码。箭头标明依赖方向。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#StaticCodeAnalysisDependencyRules" target="_blank" rel="noopener">Birgitta Böckeler · 依赖规则</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>沿箭头读依赖</b>架构责任人先确认允许的方向与例外，再将可判定的部分转为自动检查。</p><p><b>核对检查结果</b>误拦允许的依赖时复核规则，漏掉禁止的依赖时补查覆盖。其余交人工评审。</p></aside>
</div>

<!--
确认允许的依赖方向与例外，再将可判定部分转为自动检查。用允许与禁止的依赖关系验证误报和漏报，保留人工判断入口。

检查只能约束已表达的架构关系。规则与代码边界调整后应重验检测效果。
-->

---
layout: explain
class: lesson-page folio process
title: "第一层复验断言能否检出缺陷"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 第一层复验<br>断言能否检出缺陷

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/boeckeler-mutation.png" alt="图中绿色区域列出已有断言，右侧红框标出未核对的输出。下方代码标出相应的字段。" /><figcaption>原图 · <a href="https://martinfowler.com/articles/sensors-for-coding-agents.html#MutationTesting" target="_blank" rel="noopener">Birgitta Böckeler · 变异测试</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>从上方调用看输出</b>绿框有断言。右侧红框两项已算出结果，却没有断言。</p><ProjectionDetail source="/figures/lesson-02-sources/boeckeler-mutation.png" :region="[1334, 559, 368, 165]" alt="未设断言的两项输出 postingOverTime 和 joinActivity" /><p><b>再复验敏感性</b>核对断言能否在缺陷版失败、修复版通过，再复查正常行为。</p></aside>
</div>

<!--
变异测试主动改变代码，观察已有测试能否发现行为变化。对未被发现的改动，先核实它是否真的改变了要求的行为。补充断言并复验后，仍要单独比较整项交付效果。
-->

---
layout: explain
class: lesson-page
title: "第二层复验如何比较交付结果"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 第二层复验如何比较交付结果

::default::

<div class="atlas wide">
<figure><ProjectionImage :labels="['每组运行 10 次', '词元、用时与开销均值', '整次验收通过数']" src="/figures/lesson-02-sources/jain-luna-table.png" alt="Luna 每组各运行十次。有开发期 Harness 的组平均用时 35 分钟，估算每次约 0.273 美元，10 次通过。无 Harness 的组平均用时 15 分 56 秒，估算每次约 0.086 美元，3 次通过。" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TestingACost-optimizedModel" target="_blank" rel="noopener">原文截图 · Naresh Jain · GPT-6 Luna 两组验收结果</a> · <a href="https://martinfowler.com/faq.html" target="_blank" rel="noopener">转载说明</a></figcaption></figure>
<aside><p><b>先看整次验收</b>未接入组的功能检查通过率为 94.8%，整次通过仅 3/10。接入组整次通过 10/10。</p><p><b>再看投入</b>接入组平均用时和估算开销都增加。比较前先约定目标、不可退化项和投入上限。</p></aside>
</div>

<!--
两组各运行十次。成功启动并通过全部 178 项检查才算整次通过。94.8% 是作者正文报告的功能检查通过率。

同一模型和任务下，工具、规范与反馈一起改变。逐次记录结果与投入，结论只适用于受检任务和整套配置。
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
<figure><ProjectionImage src="/figures/lesson-02-sources/61-cost-scope.svg" alt="已可合并、仍在推进和已中止的工作都计入分母和成本，只有已可合并项计入完成数与完整用时。" /><figcaption><a href="https://martinfowler.com/articles/are-harnesses-worth-the-cost.html#TheEconomicsOfConsistentOutcomes" target="_blank" rel="noopener">AI4SE 教案图 · 成本口径参照 Naresh Jain</a></figcaption></figure>
<aside><p><b>交付结果</b>同组纳入项以同一截止点判定。先报完成比例，再看已完成项从开工到可合并的用时。</p><p><b>全部投入</b>分开记录人工和计算开销，计入返工及失败尝试。共享维护费用按统一规则分摊。</p></aside>
</div>

<!--
Jain 原文图 6 对比自主运行时间和估算费用，明确未计入维护和后续修复。本图补上课程的整项口径。

先统一完成条件和观察窗口。纳入项为零时，完成比例无定义。对照完成比例、完整用时和质量，各类支出只计一次。
-->

---
layout: explain
class: lesson-page folio
title: "将改进纳入版本与复测"
---

::header::

<p class="course-topic">第 02 课　/　搭建和改进 Harness</p>

# 将改进纳入<br>版本与复测

::default::

<div class="atlas">
<figure><ProjectionImage src="/figures/lesson-02-sources/langsmith-experiment-regressions.png" alt="上方对比实验得分和延迟，下方按同一条输入逐项显示反馈键的改善和退化。" /><figcaption><a href="https://docs.langchain.com/langsmith/compare-experiment-results#view-regressions-and-improvements" target="_blank" rel="noopener">原图 · LangSmith · 实验对比</a> · <a href="./figures/LANGCHAIN-MIT.txt" target="_blank" rel="noopener">MIT</a></figcaption></figure>
<aside><p><b>先看上方，再查明细</b>上方汇总得分与延迟。特写左列是基准 B，右列是 A。绿色表示改善，红色表示退化。</p><ProjectionDetail source="/figures/lesson-02-sources/langsmith-experiment-regressions.png" :region="[762, 492, 264, 82]" alt="前两项在基准列与 A 列的比较，A 列依次标为绿色和红色" /><p><b>课程补充 · 采用条件</b>目标达成且约束满足，才交负责人批准。触及红线就停止扩用或撤回。</p></aside>
</div>

<!--
关联变更版本、维护人和适用范围，复跑基线与代表任务。先确定参照版本与指标方向，检查回归和投入上限。

目标未达时不扩大采用。条件不可比、信息不足或取舍未定时，分别报告并补证。留存批准或撤回依据。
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
<figure><ProjectionImage src="/figures/lesson-02-sources/github-review-blocked.png" alt="评审者要求修改。合入区显示 Merging is blocked，合入按钮不可用。" /><figcaption><a href="https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/dismissing-a-pull-request-review" target="_blank" rel="noopener">原图 · GitHub · 评审与合入状态</a> · <a href="./figures/spec/GITHUB-CC-BY.txt" target="_blank" rel="noopener">CC BY 4.0</a></figcaption></figure>
<aside><p><b>从评审读到决定</b>上方评审要求修改，下方显示合入受阻。检查报告与责任人的决定要分别核对。</p><p><b>课程补充 · 交付证据</b>把现行规格、候选版本、实测结果与授权决定关联到同一交付项。下一课从规格确定要验证的行为。</p></aside>
</div>

<!--
项目应提供可查的规则、能运行的检查和可追溯的反馈。图中因评审意见阻塞，不能据此推断测试失败。

保留规则、检查与决定的版本。下一课说明每次变更如何选择检查，以及规格或候选变化后应复核哪些证据。
-->
