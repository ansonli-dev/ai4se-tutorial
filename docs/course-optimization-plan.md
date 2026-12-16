# AI4SE 五课优化方案

**2026 年 12 月 16 日 · 25 项均已实施。** 本次验收时共 223 页，建议课时 260 分钟。随后第五课扩充 ADE 内容，全课更新为 229 页、270 分钟。2026 年 12 月 17 日，第三课按[六节课纲](lesson-03-outline.md)分别介绍终端、开发 Skill 与工作流，将各阶段的入口合入一张[可筛选总表](../slides/public/lesson-03-skills.csv)，第四课加入 BMad Loop 工单编排。现共 238 页，建议授课 330 分钟。下表链接指向当前稿，课次与页码用间隔号分隔。另见[课程目录](../slides/navigation.html)和[来源清单](../NOTICE.md)。

## 实施结果

| 编号 | 优先级 | 已完成的修改 | 课次与页码 |
| --- | --- | --- | --- |
| 01 | P2 | 在裁剪和摘要前讲清词元、窗口与实际输入。 | [01·4](../slides/lesson-01.md#L72)、[01·10](../slides/lesson-01.md#L217)、[01·12](../slides/lesson-01.md#L267) |
| 02 | P1 | 分别查模型提请、授权执行和宿主选入的记录。 | [01·22](../slides/lesson-01.md#L498)、[01·31](../slides/lesson-01.md#L724)、[04·03](../slides/lesson-04.md#L54)、[04·04](../slides/lesson-04.md#L77) |
| 03 | P1 | 两课共用沙箱部署图，图中明确网关在外部持有凭证。 | [01·37](../slides/lesson-01.md#L866)、[02·52](../slides/lesson-02.md#L1231) |
| 04 | P2 | 明确直接允许、另行审批与拒绝的边界。 | [01·39](../slides/lesson-01.md#L915)、[02·37](../slides/lesson-02.md#L868) |
| 05 | P2 | 提交标识追源码，制品摘要追部署内容。 | [02·13](../slides/lesson-02.md#L292)、[02·15](../slides/lesson-02.md#L342)、[03·32](../slides/lesson-03.md#L891)、[04·36](../slides/lesson-04.md#L826) |
| 06 | P2 | 先说明 C4 四层包含关系，再按问题选择视图。 | [02·21](../slides/lesson-02.md#L485)、[02·22](../slides/lesson-02.md#L510) |
| 07 | P2 | 补齐有效分母、零预算、观察窗口与可比性条件。 | [02·32](../slides/lesson-02.md#L748)、[02·33](../slides/lesson-02.md#L773)、[02·34](../slides/lesson-02.md#L798)、[03·33](../slides/lesson-03.md#L927) |
| 08 | P2 | 先讲两组设计、计数与验收，再解释成本和归因。 | [02·46](../slides/lesson-02.md#L1086)、[02·54](../slides/lesson-02.md#L1279)、[02·60](../slides/lesson-02.md#L1420) |
| 09 | P2 | 事前约定目标与约束，未交付尝试保留在分母与成本中。 | [02·60](../slides/lesson-02.md#L1420)、[02·61](../slides/lesson-02.md#L1445)、[02·62](../slides/lesson-02.md#L1470)、[05·42](../slides/lesson-05.md#L1012) |
| 10 | P1 | 先排查迟到生效，分开判断事件去重、目标端防重与授权。 | [01·35](../slides/lesson-01.md#L815)、[03·07](../slides/lesson-03.md#L144)、[04·25](../slides/lesson-04.md#L567)、[04·28](../slides/lesson-04.md#L636)、[05·34](../slides/lesson-05.md#L822) |
| 11 | P1 | 缺证先查、阻塞先解除，确认偏差再返修。 | [02·41](../slides/lesson-02.md#L968)、[02·42](../slides/lesson-02.md#L991)、[02·43](../slides/lesson-02.md#L1016)、[02·51](../slides/lesson-02.md#L1206)、[03·31](../slides/lesson-03.md#L866)、[04·08](../slides/lesson-04.md#L169)、[04·10](../slides/lesson-04.md#L215)、[05·39](../slides/lesson-05.md#L943)、[05·41](../slides/lesson-05.md#L989) |
| 12 | P2 | 先核制品身份，冒烟检查只确认基本可用性。 | [03·32](../slides/lesson-03.md#L891) |
| 13 | P1 | 先核已能判定的停止条件，再核扩大流量的证据。 | [03·33](../slides/lesson-03.md#L927) |
| 14 | P1 | 改由规格责任人确认规则并更新版本，复查受影响证据。 | [03·36](../slides/lesson-03.md#L1012) |
| 15 | P2 | 先讲工作项和尝试，再分开校验回执归属和写入权限。 | [04·15](../slides/lesson-04.md#L331)、[04·16](../slides/lesson-04.md#L354) |
| 16 | P1 | 先匹配工作项，再判断能否恢复会话或另行派工。 | [04·24](../slides/lesson-04.md#L544)、[05·34](../slides/lesson-05.md#L822) |
| 17 | P2 | 分别核算积压、窗口吞吐和逐项等待。 | [04·41](../slides/lesson-04.md#L942) |
| 18 | P2 | 按配置横向核对推进方、等待位置和交还条件。 | [05·10](../slides/lesson-05.md#L213)、[05·16](../slides/lesson-05.md#L366)、[05·19](../slides/lesson-05.md#L439) |
| 19 | P2 | 按政策、可达性和资源条件比较托管与自管。 | [05·31](../slides/lesson-05.md#L744) |
| 20 | P3 | 替代文本保留不同分支的评审回路与共同合入点。 | [05·40](../slides/lesson-05.md#L966) |
| 21 | P3 | 按周说明合入占比、统计窗口和证据限制。 | [05·42](../slides/lesson-05.md#L1012) |
| 22 | P3 | 单项委托的条件文字与页码均回指第 38 页。 | [05·43](../slides/lesson-05.md#L1035)、[05·38](../slides/lesson-05.md#L920) |
| 23 | P1 | 优先使用原文配图，完整保留图中示例，把中文读图提示和课程补充放在图外。 | [01·12](../slides/lesson-01.md#L267)、[01·19](../slides/lesson-01.md#L430)、[01·20](../slides/lesson-01.md#L453)、[02·57](../slides/lesson-02.md#L1349)、[02·60](../slides/lesson-02.md#L1420)、[03·37](../slides/lesson-03.md#L1035)、[04·11](../slides/lesson-04.md#L238)、[04·24](../slides/lesson-04.md#L544)、[04·25](../slides/lesson-04.md#L567)、[04·26](../slides/lesson-04.md#L590)、[04·27](../slides/lesson-04.md#L613)、[05·13](../slides/lesson-05.md#L298)、[05·27](../slides/lesson-05.md#L634)、[05·39](../slides/lesson-05.md#L943) |
| 24 | P2 | 合并重复讲解，核心判断和限定条件都在备注首屏。 | [01·12](../slides/lesson-01.md#L267)、[02·60](../slides/lesson-02.md#L1420)、[03·14](../slides/lesson-03.md#L343)、[04·23](../slides/lesson-04.md#L521)、[04·38](../slides/lesson-04.md#L872)、[05·19](../slides/lesson-05.md#L439)、[05·44](../slides/lesson-05.md#L1055) |
| 25 | P3 | 六张对照表的 23 处引文均可按页回查，涉及 13 个网址。 | [05·19](../slides/lesson-05.md#L439)、[05·23](../slides/lesson-05.md#L534)、[05·25](../slides/lesson-05.md#L589)、[05·32](../slides/lesson-05.md#L767)、[05·35](../slides/lesson-05.md#L845)、[05·44](../slides/lesson-05.md#L1055) |

## 原图与读图提示复核

### 剩余自绘图逐页核查

五课 229 页中，逐张核对了 52 页正文和 24 页封面及章节页的自绘图。57 页使用发布方原图，13 页使用原文截图，1 页按官方 Mermaid 图源排版。3 页改成单页对照表或交互表。余下两页重新设计，分别展示[成本核算的截止点与分母](../slides/public/figures/lesson-02-sources/61-cost-scope.svg)和[换 Agent 时的会话交接](../slides/public/figures/lesson-05-sources/portable-history.svg)。每页的图件、原文和取舍见[逐页核查记录](figure-review.md)。

第二课第 57 页改用 GitHub 的[作业准备失败记录](../slides/public/figures/lesson-02-sources/github-failed-setup.png)，第三课第 37 页改用 Azure DevOps 的[工作项关联图](../slides/public/figures/spec/azure-work-item-links.png)。六组原图因观察角度不同而跨课复用。第四课第 25 页沿收件箱各列核对领取与处理状态，第五课第 34 页回到同一张图，区分重复投递和同一会话的新事件。

**放映核验**　在 1024 × 576 和 1440 × 810 两种尺寸逐页检查放映与讲者备注，未发现破图、正文越界或讲解段落超出备注首屏。逐个点开 210 个主图链接，确认完整图加载成功且与投影使用同一文件。带图外标签的 12 处主图均未检出标签遮挡。两张交互表的 10 个回查链接均到达对应页面。外部资料链接需要联网。图件及许可见[来源清单](../NOTICE.md)。

### 此前的原图替换与读图提示修订

第五课扩充 ADE 后，共 229 页。前一轮调整 35 页，包含第一课第 19、20 页的两张 [Amazon Bedrock 原图](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html)。先读[运行时检索图](../slides/public/figures/references/aws-rag-runtime.png)，跟随问题向量查到相关资料，再从[入库图](../slides/public/figures/references/aws-rag-preprocess.png)追溯文档如何切分、向量化。两张图由同一向量库串联。

上一轮以当时的 229 页版本为基准。六个方向分别查论文和技术文章原图、产品界面原图、自绘图的信息量、跨课复用、投影可读性、图文一致性。每个方向先定标准再核查。共修订 70 页，其中 59 页更换主图。替换材料包括原始图件、原文截图及按官方 Mermaid 图源排版的架构图。下表的修订页码也计入只调整读图提示、备注和版式的页面。

| 课次 | 核对页数 | 当轮修订页码 | 主要处理 |
| --- | ---: | --- | --- |
| 01 | 48 | 11、12、18、25、27、28、30、36、42–44 | 并排读 OpenAI 的裁剪与摘要图。保留项目指令、工具参数和 Anthropic 的两条通过率曲线。 |
| 02 | 63 | 11、13、20–22、31、38、41、43、48、49、57–61 | 恢复契约、架构、调用轨迹和变异测试原图。原文数据表区分功能检查通过率与整次通过数。 |
| 03 | 34 | 10、17、21、25、26、29、30、34 | 保留 arc42 全图和灰度曲线。重用测试驱动开发图时，追查断言对应的规格条款。 |
| 04 | 40 | 5–7、11–13、17、19、21、23–27、29–34 | 根据原始记录讲交接、事件与审批。分开读 Vercel 的实现报告和评审意见，用 Google SRE 同刻度曲线比较暴露范围。 |
| 05 | 44 | 1、6、7、9、10、13、15、19、22、25、27、28、33、37–39 | 保留工作台、终端、工作树和评审画面。去掉误导观众的页码，用高亮命令和失败字段讲清证据追溯。 |

**第四课第 24–27 页**　[定时器](../slides/public/figures/references/anthropic-timers.png)写入到期事件。[收件箱](../slides/public/figures/references/anthropic-event-inbox.png)保留了 [Anthropic 文章](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives)中的时间、重复投递、会话和状态列。按橙色编号读六步处理过程。课程补充说明，中断后还要向目标端核实业务效果。接着用 AWS 图解释事务发件箱，再看 Anthropic 的[审批请求与投递状态](../slides/public/figures/references/anthropic-outbox.png)，区分消息送达和审批通过。

第四课第 12、17 页改用对照表，分别比较协调条件和接续依据。

## 改后验收（扩充 ADE 之前）

四批依次处理输入与授权、交付与恢复、架构与选型、放映与资料。首轮复核后补齐了重试、返工、例外交接与工作树定义，统一了完整图和放映图的讲解范围。第二轮进一步校正第二课第 41 页的返修条件、第五课第 35 页的审批标记和第 36 页的统计区间。

知识顺序、实践判断、图文与来源一致性三个方向在最终稿上分别正序和倒序通读五课及讲者备注，连续两轮无新增实质问题。

- 构建与项目检查通过，五课共 200 项引用资源与源码一致。
- 在 1024×576、1440×810 两种尺寸逐页核对放映与演讲者视图。未检出正文越界或侵入页脚。默认备注区内，末段讲解超出首屏的页数从 54 降至 0，独立资料段落可滚动查看。
- 第五课的 31 个组件跳转已逐一点击，另核实第 37 页的条件文字与数字均到第 32 页。资料核查覆盖仓内引用和关键外部依据。未逐条审定第三方许可，未实测现场课时。

## 原始方案与验收依据

以下保留修订前的诊断和验收标准，第 23 项已按现行配图规则校正。原文与图件链接固定在评审基线 `73a858c`，便于辨认本次改动。旧页码与行号均以该版本为准。

## 修订前的判断与优先级

保留五课顺序和现有课时。第一课讲一次运行，第二课接入项目检查，第三课按规格交付，第四课把工作延续到多次运行，第五课依据这些条件选型。这条主线成立。优先修订的是**同一项工程决定在不同页面上出现了不同的判断依据**。

最集中的一处是必需检查。第二课已经把行为偏差、环境阻塞和执行未确认分开。第三课第 20 页却统一要求恢复环境，第五课第 33 页又要求提交新版本。把第二课的分类沿用到后面三课，就能说明由谁接手、补什么证据、何时才需要改代码。其余跨课问题也按这一原则处理，首处讲清条件，后课只讲新增职责。

| 优先级 | 项数 | 判定依据 | 修订范围 |
| --- | ---: | --- | --- |
| P1 | 8 | 会改变执行、授权、验收或发布决定，误认关键架构，或违反课程明确约束 | 02、03、10、11、13、14、16、23 |
| P2 | 13 | 缺少推理前提、比较口径或关键条件，影响后续选型和讲解 | 01、04–09、12、15、17–19、24 |
| P3 | 4 | 局部图文、跳转或索引不准确，主要结论仍可复核 | 20–22、25 |

共 **25 项**。同一根因只计一次，关联页在同一项中列明。编号按课程顺序排列。每条末尾给出修订后的验收条件。

## 第一课 · 从模型输入到获准执行

### 01　P2　先讲词元和窗口，再讲压缩

[第 4 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L87) 从当前序列直接讲到预测下一词元。[第 12 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L277) 已开始裁剪和摘要，直到[第 26 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L612) 才明说本轮上下文有限。读者还缺少从生成单位到输入取舍的依据。

第 4 页说明文本经分词编码形成词元（Token）序列，解码时逐个追加词元。[第 10 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L231) 说明一次请求的上下文容量有限，选入历史时要给生成留出空间。第 12 页只讲保留什么、可能丢失什么、如何回查。[词元与上下文窗口的定义](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens)

**验收**　在出现压缩策略前，已有依据区分会话存量、单轮容量和模型实收内容。

### 02　P1　跨课保留工具请求、执行和选入三个环节

[第四课第 3 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L70) 写“模型调用工具，结果写回下一轮输入”。这会让人把模型请求当成已执行的动作，又把已有返回当成模型已读到的资料。[第一课第 22 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L512)、[第 31 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L740) 和[第四课第 4 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L99) 已分别交代责任。

保留概览图，将中心回路拆成三个动作。模型提出请求，执行层核验授权后调度工具，宿主按需将返回内容选入后续输入。

**验收**　两课都能分别指出提请方、执行方、选入方，以及请求记录、执行结果和下一轮输入各自能证明的事实。

### 03　P1　纠正两课共用的沙箱架构图归属

[第 37 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L880) 和[第二课第 52 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1248) 引用[同一张图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/openai-harness-sandbox.png)。图内运行层位于沙箱中，网关在外部持有凭证。现有链接指向 [SDK 会话配置与恢复](https://openai.github.io/openai-agents-python/sandbox/guide/#how-the-pieces-fit-together)，该段没有给出这张网关图。[OpenAI 的架构对照](https://developers.openai.com/cookbook/examples/agents_sdk/migrate-from-claude-agent-sdk/readme) 将图中部署方式与运行层独立于计算环境的方式分开说明。

两页都按部署关系命名。第一课明确图示条件是运行层与计算环境同处沙箱，受控对外请求经网关代理。第二课沿用此条件，只讲如何查实际身份、目标和授权。将图注、替代文本与 [NOTICE 第 52 行](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/NOTICE.md#L52)、[第 102 行](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/NOTICE.md#L102) 一并校准。核对[原始图件](https://developers.openai.com/cookbook/assets/examples/agents_sdk/migrate-from-claude-agent-sdk/assets/claude-agent-sdk-pattern.png)和许可，未能确认同一文件时改用自绘关系图，原文作为架构依据。

**验收**　由两页的图、文和出处能独立定位运行层、执行环境、网关及凭证持有者。任何一种部署方式都不被表述为 SDK 的必然行为。

### 04　P2　区分已有授权和单独审批

[第 39 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L931) 把“会改变状态”直接写成暂停条件，容易覆盖[第 32 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L765) 和[第二课第 37 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L886) 允许的范围内修改。每次执行均核验授权。已获准且满足策略的动作可以继续，需另审的动作停在生效前，越权或被拒的动作不得执行。恢复时复核批准对象、版本、范围和时效。

**验收**　正文和备注均区分直接允许、等待裁决和拒绝。审批决定和实际效果分别留证。

## 第二课 · 从工程依据到项目 Harness

### 05　P2　把源码版本和制品身份分开

[第 13 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L316) 已要求关联制品摘要，[第 15 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L366) 才讲打包。先交代提交标识定位源码，构建产生制品，摘要按制品内容计算。记录把候选提交、构建、制品摘要和受检结果关联起来。重建后先比对摘要，再确定可沿用的证据。[GitHub 制品摘要核验](https://docs.github.com/en/actions/tutorials/store-and-share-data#validating-artifacts)

**验收**　到[第三课第 25 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L609) 和[第四课第 33 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L815)，能够分别追查哪份代码受检、哪个制品部署、目标环境实际运行什么。

### 06　P2　让 C4 图名与图能回答的问题一致

[第 21 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L496) 题为“C4 容器图与内部运行职责”，[图中](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/lesson-02-sources/c4-abstraction-hierarchy.svg) 只有四层包含关系。将页标题与元数据统一为“C4 的四层抽象”。先讲代码元素实现组件，再讲应用或数据存储形成的运行边界，最后讲多个容器如何组成系统。[C4 对容器的定义](https://c4model.com/abstractions/container)

[第 22 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L538) 接着区分容器间的接口与方向、系统与外部参与者的关系。保留[第三课第 10 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L241) 按决策选择视图的讲法。

**验收**　层级图只用于定位包含关系。组件职责、容器通信、系统外部依赖分别有合适的视图承接。

### 07　P2　为比率和错误预算补足计算条件

[第 32–34 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L768) 已讲窗口和缺数，仍有“样本量决定差异是否足以支持进一步判断”的过强表述。错误预算消耗率也直接使用除法，未说明分母为零如何处理。

限定本节使用按事件计数的达标率。先确认有效事件总数大于零，按组报告分母、观察到的差异和不确定性，并核对流量构成。计算消耗率还要求目标允许的未达标比例大于零。缺数据时标明不可估计，零错误预算另按约定处理。[Google SRE 的指标定义](https://sre.google/workbook/implementing-slos/)与[预算消耗率](https://sre.google/workbook/alerting-on-slos/)

**验收**　没有有效观测时不填达标率，不对零预算作除法。[第三课第 26 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L634) 的两组比较同时检查可比性和信息量。

### 08　P2　把比较设计移到首次公布结果之前

[第 46 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1105) 先报通过数、用时和开销，[第 54 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1297) 和[第 60 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1442) 才交代共同条件。缺少这一前提，读者容易把整套配置的效果归给单个工具。

在数字前说明每种模型分别比较两组隔离运行，两组收到同一要求和基线说明，开发期的一组机制共同改变，最终用同一外部标准验收。每组十次运行是统计分母，每次成功启动且通过全部 178 项检查才计一次通过。保留[原研究](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html)的数据和适用范围。第 54 页专讲评价独立性，第 60 页再讲归因限制。

**验收**　单看第 46 页就能确定比较双方、变化因素、计数单位和结论边界，后两页各增加一个判断。

### 09　P2　让质量、用时和成本的比较支持采用决定

[第 1 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L25) 承诺判断配置是否改善交付。[第 60–62 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1446) 已列比较指标、成本和批准人，指标变化方向不同时还缺取舍依据。

在比较前由负责人明确主要目标、不可退化项和可接受的总投入。保留未交付尝试及其耗费，分开报告完成比例、已完成工作的时长、返工和分摊后的成本。主目标达到且约束满足才支持采用。触及不可接受条件则停止扩用或撤回。目标未达时暂不扩大采用。两组条件不可比、信息不足或取舍未定时，只报告各组结果并补证。[第五课第 36 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L944) 沿用这一口径。

**验收**　采用、撤回和补证都能回指事先确定的标准与责任人，未交付的工作不会从成本或分母中消失。

## 第三课 · 从有效规格到发布决定

### 10　P1　把外部操作的安全重试条件讲完整

[第 11 页备注](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L268)、[第四课第 25 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L625) 和[第 28 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L698) 逐字重复恢复规则，却没有交代如何排除原请求迟到生效。[第五课第 28 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L740) 则直接把未知状态交给人。把三层判断分给各课。

| 讲解位置 | 应讲清的判断 | 可以据此决定什么 |
| --- | --- | --- |
| 第三课第 11 页 | 从目标侧确认此前未生效且原请求不会再生效，才可认定未生效。仅暂时查不到结果时仍属未知 | 已生效则沿用并补记。已确认未生效，或效果未知但目标端保证同一操作不会重复生效，才可核对可恢复性、授权和重试额度。保障不明且效果未知则暂停查证 |
| 第四课第 25、28 页 | 收件箱识别同一事件。目标端须能识别同一业务操作，核对原标识、参数、作用范围和防重有效期 | 结果未知时，仅在防重保证仍覆盖本次操作、错误可恢复且授权与额度有效时有限重试。否则暂停查证或交有权者处理 |
| 第五课第 28 页 | 持续委托沿用上述条件。若团队要求未知状态一律转人工，明示这是更严格的接管策略 | 说明哪些恢复动作能自动执行，哪些必须等人决定 |

同步修订[恢复分支图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/recovery-evidence-fork.svg)中“未生效或未知且可防重”的合并标签，分开写出两条准入条件。关于迟到请求、标识寿命与意图一致性，参见 [AWS 的幂等请求说明](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)。

**验收**　事件去重、操作防重与进度登记分别取证。旧请求可能迟到且目标端保障未知时，所有相关页面均不会引导直接重做。

### 11　P1　统一必需检查未满足后的处理

[第 20 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L484) 对失败和缺失一律要求环境恢复后复跑。[第五课第 33 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L863) 对缺证要求产生新版本，[第 35 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L913) 对失败一律退回修订。三者都会把工作交给错误的处理方。[第二课第 42–43 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1011) 先区分证据状态，第三课据此决定补证、解除阻塞还是返修，[第四课第 10 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L247) 把决定接到工作流，第五课再用于委托验收。

| 当前证据 | 暂停放行后交给谁 | 从哪个版本继续 |
| --- | --- | --- |
| 触发、执行或回传未确认 | 由检查维护者查触发记录、原始报告和回传链路，必要时安全补跑 | 对照受检标识，在仍有效的原候选上补证 |
| 环境、依赖或权限阻塞 | 由相应负责人解除阻塞，记录恢复条件 | 重核基线与依赖，复跑仍适用的检查 |
| 目标断言确实失败 | 确认有效预期与偏差，实施方返修。若标准冲突，交规则责任人裁决 | 修改后在新候选上重跑必需检查及相关回归 |

把上述区别写入正文和备注。用[第二课第 51 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1225) 补明平台状态与教学上的验收要求。GitHub 中跳过的作业可能报告成功，仍要查目标断言是否执行及跳过依据。[GitHub 状态检查说明](https://docs.github.com/en/pull-requests/reference/status-checks)

**验收**　同一状态在四课中得到相容的处理。工作项身份保留，是否更换候选由实际改动决定，必需证据未齐时没有放行路径。

### 12　P2　补上冒烟检查能证明的范围

[第 25 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L609) 从制品摘要直接跳到冒烟结果和分批开放。先用制品摘要核对目标环境实际部署的制品，再讲冒烟检查只验证刚部署的制品在目标环境是否具备最低限度的可用性。失败时停止开放并调查，通过后才进入获准的分批观察。

**验收**　制品身份、基本可用、分组效果分别有证据。单凭冒烟通过不能扩大流量。

### 13　P1　区分立即停止的条件和允许放量的条件

[第 25 页备注](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L613) 已要求事前约定停止线。[第 26 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L635) 把暂停也放在达到信息量之后，备注又笼统要求信息不足时维持观察。若存在可独立判定的停止条件，等待会延长暴露。

建议把本课的决策次序写清。先按各自的证据要求核对已经可以判定的停止条件，触发后按授权暂停并记录处置。未触发时，再查分组可比性、最低信息量与放量标准。信息不足时不扩大暴露，只有仍满足观察条件才继续观察。停止新增暴露、回退制品和处置已生效数据分别授权。分组观察依据见 [Google SRE 灰度发布](https://sre.google/workbook/canarying-releases/)。

**验收**　已触发的独立停止条件不会被放量所需的信息量挡住。需要统计支持的停止条件仍按自己的门槛判定。放量记录保留窗口、分母和批准人。

### 14　P1　统一规格有误时的确认权

[第 31 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L754) 的[分流图第 17 行](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/spec/triage.svg#L17) 写“由设计责任人确认规则”。[第 12 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L288)、[第 14 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L332) 和[第 34 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L832) 将行为边界交给规格责任人。退回设计阶段本身不能证明谁获准改变规则。

图中统一为“由规格责任人确认规则”，同步更新替代文本。[备注](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L760) 补明退回设计阶段、由规格责任人确认有效行为并更新版本，再追查受影响的方案、实现、检查和放行决定。

**验收**　图、替代文本和备注能区分返回阶段、规则确认人和受影响的证据。四页使用同一职权定义。

## 第四课 · 从一次派工到持续编排

### 15　P2　在租约之前说明新旧执行尝试

[第 16 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L392) 同时使用尝试号和递增授权序号，到[第 17 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L419) 和[第 29 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L717) 才讲重派和记录归属。先在第 15 页末说明工作项保留目标，重新派工产生新尝试，恢复会话时要核对当前有效尝试。

第 16 页讲两个校验点。协调方把迟到回执归档到原尝试，实际写入端为同一资源记录已接受的最新序号，拒绝序号更小的写入。租约过期本身不能撤销已经发生的效果。[写入端校验原理](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)

**验收**　回执归属、当前推进权、写入校验和既有效果可分别说明。尝试号不会被当作写入授权。

### 16　P1　按工作项匹配事件，再决定是否恢复会话

[第 24 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L594) 将“没有对应工作项”和“已有会话”放在两个分支。[原图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/references/anthropic-event-inbox.png) 描述收件箱和会话，工作项匹配是课程扩展。若把会话查空解释为工作不存在，就可能重复开工。

先按来源和事件标识去重，再按工作项标识或稳定业务关联查找。唯一匹配时核对象、版本、等待条件和有效尝试。确认无匹配且满足订阅条件时才新建。关联不清时保留事件待查。会话标识仅在映射可靠时参与查找，最后才选择恢复会话或另行派工。图注区分[原文的事件处理](https://claude.com/resources/articles/building-always-on-agents#the-core-primitives)与课程的工作项规则。

**验收**　会话缺失不会单独触发新建。重复事件沿用原记录，同一工作项的新事件仍能推进，迟到回执归原尝试。与[第五课第 28 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L738) 一致。

### 17　P2　把积压、吞吐和等待分开测量

[第 38 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L933) 的[累计图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/acceptance-capacity-feedback.svg) 标出同一时点的垂直差，标题还要求按吞吐和等待调整并行度。直接把垂直差读成等待时长会误判评审瓶颈。

| 量 | 读取依据 | 单位与限制 |
| --- | --- | --- |
| 期末待验收量 | 期初待验收量 ＋ 本期进入量 − 本期验收量 − 本期其他退出量 | 件。图中期初积压为零，且没有撤回或取消，此时可直接读取垂直差 |
| 平均验收吞吐 | 固定窗口内新增验收量除以窗口时长 | 件／单位时间。明确哪些状态计入验收 |
| 验收前等待 | 同一工作项开始验收时刻减进入待验收时刻 | 时长。仍在等待的工作另列当前等待时长 |

**验收**　先区分三种数据来源，再在任务构成、到达负载和质量口径可比时调整并行度。仅凭累计图无法得出单项等待时长。[DORA 在制工作限制](https://dora.dev/capabilities/wip-limits/)

## 第五课 · 从产品职责到委托范围

### 18　P2　让产品表的“任务编排”列回答同一个问题

[第 5 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L120) 把编排定义为谁保存进度、决定下一步。[第 15 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L376) 的[产品表](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/components/AgentForms.vue#L25) 却在 Codex 一行填入“人逐项发起或按计划启动”。由此无法判断跨运行的接续责任。

把启动方式留在[第 19 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L496)。第 15 页按所列配置说明由谁推进、在哪里等待和交还。Codex 行若只能证实触发方式，就标明跨运行接续责任需另核。Orca 限定为实验性编排下由协调者按依赖派发，保留启用条件。Multica 说明派发与领取，OpenHands 区分会话执行和自动化服务调度。核对[本地定时任务](https://learn.chatgpt.com/docs/automations?surface=app)、[Orca 编排模型](https://orca.dev/docs/cli/orchestration#core-model)、[Multica 架构](https://multica.ai/docs/developers/architecture)、[OpenHands 组件职责](https://docs.openhands.dev/openhands/usage/agent-canvas/architecture)。

**验收**　沿同一列可比较推进职责或明确的证据缺口。定时运行、云端执行、多会话都不能单独推出持续委托能力。

### 19　P2　按实际限制判断是否需要自管

[第 25 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L650) 将“依赖内部服务”列为需要自管的条件。[决策图第二问](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/lesson-05-sources/cursor-hosting-decision.png) 限定为获准连接仍无法到达，省略这一条件会过早排除托管方案。

先查代码检出、工具执行和数据回传政策，再查获准路径能否连接依赖、平台能否提供所需系统和资源。政策要求内部执行或托管方案无法满足必要条件时，核实自管能否满足。两者都可行时，比较维护成本、容量与恢复责任。两者都不满足时暂不迁移。沿用[第 8 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L194) 的数据流判断和第 25 页的环境重建、检查及产物回收要求。[Cursor 部署说明](https://cursor.com/blog/self-hosted-machines)

**验收**　仅凭内部依赖不能排除托管。工作区在内网也不能单独证明工具返回和推理数据留在内网。

### 20　P3　让流程图的替代文本保留分支差异

[第 34 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L887) 的替代文本把分类后的多条路径概括为分别经过实现、验证和返修。[原图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/lesson-05-sources/vercel-ai-sdk-factory.png) 只有部分路径绘有评审回路。替代文本应点明图中缺陷修复和功能开发画有评审返修回路，文档变更直接连到人工合入。各路径在人工合入处汇合。[原作者的流程说明](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)

**验收**　只读替代文本也能分清哪些节点共用、哪些回路仅部分路径具备。

### 21　P3　按周柱状图讲解参与比例

[第 36 页备注](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L944) 将[按周柱状图](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/public/figures/lesson-05-sources/vercel-factory-pull-requests.png) 称为“曲线”。改为“图中只覆盖有限周次，后续占比有所回落”。保留当前分母和解释范围。

**验收**　35% 指该周合入主分支的全部 PR 中由工厂创建的占比。图、文、备注均不据此推断提交接受率、节省工时或行业趋势。

### 22　P3　修正选型表的条件回指

[第 37 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L961) 的“目标明确，结果可验收”实际跳转到[第 19 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L481) 的启动方式表。修改 [AgentForms.vue 第 38 行](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/components/AgentForms.vue#L38)，让该单元格指向[第 32 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L838) 的目标、基线、完成条件和暂停条件。

**验收**　点击条件文字与旁边的数字均到达第 32 页。复查该组件的 31 个跳转，逐轮协作的方向判断仍指[第 17 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L435)。

## 全课共用的修订

### 23　P1　优先使用原文配图，保留图中信息

课程不编造示例或案例串讲。原作者放进图里的示例、对话、任务、代码、界面和数据完整保留。依据 [AGENTS.md](../AGENTS.md)，选图时先回到所引文章、论文或官方文档，找出直接表达本页关键关系的原图。

| 核对对象 | 判断标准 |
| --- | --- |
| 原图和截图 | 能指出原文出处与作者。保留原图中的图例、分支、编号、单位和比较条件。原文片段、官网截图与课程自绘分别标明。 |
| 读图提示 | 在图外用简短中文点明起点、方向和关键字段。小字影响投影时，摘出必要的数值或状态，不用标签盖住原图。 |
| 证据范围 | 区分图中可见事实与课程补充。单次运行的结果只说明当时的条件，产品能力须查文档、版本与配置。 |
| 课程自绘 | 原图无法说明关键关系时，按问题选择时间轴、对照、分支或因果关系。读者应能从图中判断先后、责任、条件或证据缺口。只有并列差异时可直接用表。 |
| 跨课复用 | 重用同一张图时，后课明确新增的观察角度。讲解问题相同时合并内容或回指前课。 |

**验收**　同时查看放映画面、点击后的完整图、替代文本、讲者备注和来源登记。读图提示能在图上找到对应位置，推论和工程要求明确标为课程补充。

### 24　P2　用重复段落的位置承载关键判断

演讲者视图默认备注可滚动。排除独立资料段落后，仍有 **54 页**的最后一个讲解段落超出首屏。按课依次为 3、8、5、8、30 页。滚动本身不构成错误，优先处理重复说明挤占关键结论的位置。

| 优先编辑位置 | 直接调整 |
| --- | --- |
| [第一课第 12 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-01.md#L280) | 首尾都讲保留项与回查。承接第 10 页的窗口限制，合并保留项与回查，保留摘要可能丢失限定条件的提醒 |
| [第二课第 60 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1446) | 合并两次原流程与新流程比较，腾出位置讲取舍标准，保留整套机制的归因边界 |
| [第三课第 17 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-03.md#L413) | 合并重复的差异审查和同入口复跑，保留人工复验与环境缺口 |
| 第四课 [23](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L569)、[35](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-04.md#L863) 页 | 前者保留长期角色与临时会话的不同寿命，后者把三次迁移判断收成一处，首段说清采用量的证据边界 |
| 第五课 [15](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L379)、[38](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L996) 页 | 首段先说编排责任或扩大委托的必要条件，细节和资料放后面，保留缩小委托范围的依据 |

**验收**　按默认字号复查，两种尺寸下首屏均能读到本页核心判断和必要限制。保留来源与补充信息，避免通过缩小字号或删去限定条件来减少滚动。

### 25　P3　为无图对照表补齐按页查证入口

第五课第 [15](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L385)、[19](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L498)、[21](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L559)、[26](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L690)、[29](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L774)、[38](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-05.md#L1004) 页的备注共含 23 处资料链接，去重后为 13 个网址，但[来源清单第五课](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/NOTICE.md#L173) 没有这六个页码。讲者能访问来源，仅查表或按页检索的人缺少同样入口。

在清单中为这些页补充表格依据，按列或结论标明来源。优先补当前整份清单未收录的[本地定时任务](https://learn.chatgpt.com/docs/automations?surface=app)、[云端触发](https://code.claude.com/docs/en/routines)、[Agent Canvas 架构](https://docs.openhands.dev/openhands/usage/agent-canvas/architecture)。对受版本影响的能力标注核对日期、实验状态与使用条件。

**验收**　从页码能定位依据，从资料能反查关联页。重复引用允许复用同一条来源，保留全部页面关联。对照表的课程建议与厂商已经提供的能力分开标识。

## 实施顺序与复验

先在原页内替换含混表述、合并重复讲解，预计无需增加页数。以下批次按依赖安排，低优先级条目可随同一处改动一起完成。

| 批次 | 编号 | 完成条件 |
| --- | --- | --- |
| 一　输入、执行和授权 | 01–04、23 | 从模型到执行端能追查请求、授权、返回和实收内容。共用图及其完整图已同步，课程只讲机制与依据 |
| 二　受检对象、交付与恢复 | 05、07、10–16 | 先确定版本和指标口径，再核对重试、放行、规格变更、重派与接续。每个分支都有继续或暂停的依据和接手方 |
| 三　架构、评价与选型 | 06、08、09、17–19 | 从组件职责到架构，从比较条件到采用决定，能追到同一套证据。现有能力、启用条件和未来判断分别表述 |
| 四　放映与资料核对 | 20–22、24、25 | 讲者首屏可读到关键判断，图文与跳转目标相符，按页能找到来源 |

每批先对照本项的验收条件复核受影响页面，再回看前置页、后续决策页和共用图。全部实施后，按[贡献说明](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/CONTRIBUTING.md) 重新构建并运行项目检查，在两种尺寸下复核放映与演讲者视图。若页码变更，同步核对目录、页数、备注回指及 `AgentForms.vue` 中手工维护的页码。

## 修订前的判定标准与收敛依据

评审开始前分设三个独立方向。每个子代理只按一个标准通读五课。汇总时另查课程规范、出处及放映效果。只收录能定位原文或图件、说明影响并给出可验收改法的问题。导览、讲者对正文的正常补充和有新增信息的回顾均予保留。

| 方向 | 立项条件 | 各轮新增数 | 最终对应编号 |
| --- | --- | --- | --- |
| 知识顺序 | 知识首次用于推理时尚缺必要前提，或后续复述遗漏了本阶段新增的判断 | 7、1、0、0 | 01、05、06、08、10、12、15、17 |
| 实践判断 | 相同证据仍可能导向错误的继续、暂停、重做或转交决定 | 4、2、1、0、0 | 04、09、10、11、13、16、19 |
| 信息一致性 | 同一条件下，正文、备注、图表或回指不能同时成立 | 7、4、0、0，第二轮撤回 1 项 | 02、04、06、10、11、14、16、18、21、22 |

**合并口径**　三位子代理分别保留 8、7、10 项。跨方向重复出现在 04、06、10、11、16，其中 10 同时被三个方向发现，合并后为 19 项。补查原始资料、计算条件、图件及放映又确认 03、07、20、23、24、25 六项，合计 25 项。

**分歧处理**　[第二课第 56 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1344) 的简述只写到达目标断言，同页图已标明失败，[第 59 页](https://github.com/ansonli-dev/ai4se-tutorial/blob/73a858cfe709ecd82f5996fbbd3955c1d748cabe/slides/lesson-02.md#L1419) 再次要求在缺陷版失败，撤回独立问题。第五课第 37 页逐轮协作的回指有第 17 页备注支撑，保留。第五课第 28 页允许采用更严格的接管策略，限定条件并入第 10 项。

**核验范围**　五课依次为 48、63、34、40、38 页，合计 260 分钟。逐页核对正文与备注，反查 15 组复用图件。以 Node.js 24 构建，`npm test` 通过，校验了 200 项引用资源。Chrome 159 以 1024×576 和 1440×810 分别核对 223 页放映及对应演讲者视图。两次测量一致，未发现所检元素越出画布或正文侵入页脚。第 24 项测量的是默认布局中 360×241 像素备注滚动区内最后一个讲解段落的位置，不把独立资料段落计入。

**结束条件**　三个方向各自连续两轮没有新增独立问题。合并后按原标准复核，再核对图文、证据入口和构建结果，未增加新的独立项。当时的收敛仅指评审清单稳定。实施结果见文首。外部资料按关键判断抽查，未逐条审定所有外链和图件许可。建议课时沿用项目标注，未作现场授课计时。
