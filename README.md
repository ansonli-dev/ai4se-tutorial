# AI4SE · AI 与软件工程

五节中文课程，从大语言模型与单个 Agent 的工作原理，讲到如何把 Agent 接入软件工程流程。课件使用 [Slidev](https://sli.dev/) 制作，共 **238 页，建议授课时间 5 小时 30 分钟**。每页都附有讲者备注。

## 在线放映

打开 **[五课在线目录](https://ansonli-dev.github.io/ai4se-tutorial/)**，或点击下方课名直接放映。使用方向键翻页，点击课内目录可跳转章节。

| 课次 | 在线放映 | 页数 | 建议时长 | 课件源码 | 本机启动 |
| --- | --- | ---: | ---: | --- | --- |
| 01 | [LLM 与单个 Agent 的运行原理](https://ansonli-dev.github.io/ai4se-tutorial/lesson-01/) | 48 | 60 分钟 | [源码](slides/lesson-01.md) | `npm run dev:lesson-01` |
| 02 | [Agent 与项目 Harness](https://ansonli-dev.github.io/ai4se-tutorial/lesson-02/) | 63 | 60 分钟 | [源码](slides/lesson-02.md) | `npm run dev:lesson-02` |
| 03 | [用 Agent 做规格驱动开发](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/) | 40 | 100 分钟 | [源码](slides/lesson-03.md) | `npm run dev:lesson-03` |
| 04 | [Agent 编排与运行](https://ansonli-dev.github.io/ai4se-tutorial/lesson-04/) | 43 | 55 分钟 | [源码](slides/lesson-04.md) | `npm run dev:lesson-04` |
| 05 | [Agent 的演进与选型](https://ansonli-dev.github.io/ai4se-tutorial/lesson-05/) | 44 | 55 分钟 | [源码](slides/lesson-05.md) | `npm run dev:lesson-05` |

第三课从[规格与验收](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/3)讲到[开发 Skill](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/13)、[四套工作流](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/17)、[评审](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/22)和[上线反馈](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/29)。[第 10 页总表](https://ansonli-dev.github.io/ai4se-tutorial/lesson-03/#/10)按用途对照内置和外装入口，支持搜索和筛选。也可直接查看[完整表格（CSV）](slides/public/lesson-03-skills.csv)、[安装与操作说明](slides/public/lesson-03-quickref.md)和[课纲](docs/lesson-03-outline.md)。

第四课结合[BMad Loop](https://ansonli-dev.github.io/ai4se-tutorial/lesson-04/#/31)讲解工单如何跨会话实施、验证、评审和提交，以及何时暂停并交人决定。参见[工单编排速查表](slides/public/lesson-04-bmad-loop.md)。

第五课从 [ADE 工作台](https://ansonli-dev.github.io/ai4se-tutorial/lesson-05/#/9) 讲到[八项能力对照](https://ansonli-dev.github.io/ai4se-tutorial/lesson-05/#/12)。[接手任务](https://ansonli-dev.github.io/ai4se-tutorial/lesson-05/#/14)可回查前四课的会话、检查、规格和推进权。[选型方法](https://ansonli-dev.github.io/ai4se-tutorial/lesson-05/#/29)说明准入条件与评分依据。

## 本机放映

使用 Node.js 24 和 npm，在终端运行以下命令。

```sh
git clone https://github.com/ansonli-dev/ai4se-tutorial.git
cd ai4se-tutorial
npm ci
npm run build
npm run preview
```

打开 [本机课程目录](http://127.0.0.1:8138/)，选择课次。放映时可直接对照原图、局部特写和中文提示。课后查阅细节时，点击主图可查看本地完整图件。完成安装和构建后，放映所需的图片、字体均由本地提供，访问外部参考资料需要联网。

- **讲者备注**可在演讲者视图中阅读。打开[第一课演讲者视图](http://127.0.0.1:8138/lesson-01/#/presenter/1)，或将当前课件地址的 `#/页码` 改成 `#/presenter/页码`。
- **单课预览**可在安装依赖后直接运行目录中的启动命令。五课分别使用本机端口 3031 至 3035，`npm run dev` 默认打开第一课。
- **静态放映**使用 `dist/` 作为 HTTP 服务根目录。保留各课子目录和其中的资源路径。

## 项目结构

| 路径 | 内容 |
| --- | --- |
| [slides/](slides/) | 五份课件源码、逐页备注和课程导航 |
| [slides/components/](slides/components/) | 原图阅读、对照表与课程跳转组件 |
| [slides/theme/](slides/theme/) | 共用主题、页面布局和字体设置 |
| [slides/public/figures/](slides/public/figures/) | 课件引用的图件与相关许可文本 |
| [逐页配图核查](docs/figure-review.md) | 76 页的原文、完整图件与选图理由 |
| [scripts/](scripts/) | 课件构建和资源路径检查 |
| [GitHub Actions](.github/workflows/ci.yml) | 主分支构建和检查通过后自动发布到 GitHub Pages |

## 反馈与使用

欢迎通过 [Issues](https://github.com/ansonli-dev/ai4se-tutorial/issues) 反馈问题。提交修改前请阅读[贡献说明](CONTRIBUTING.md)。

本项目暂未为原创课件、讲者备注和项目代码指定许可证。第三方图片、字体及其他材料保留各自的署名与许可，详见[第三方材料与来源](NOTICE.md)。
