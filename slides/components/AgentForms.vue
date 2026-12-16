<script setup lang="ts">
type Entry = [label: string, page: number]
type Cell = Entry | string
type TableKey = 'architecture' | 'products' | 'delegation'
defineProps<{ table?: TableKey, section?: 'system' | 'change' | 'adoption' | 'workflow' }>()

const sections: Record<string, Entry[]> = {
  system: [['一次运行', 4], ['三个架构问题', 5], ['ADE 工作台', 9], ['产品组合对照', 19]],
  change: [['委托的范围', 21], ['并行与异步', 22], ['从触发到交付', 25]],
  adoption: [['仓库与工作区', 27], ['ADE 选型', 29], ['运行位置与连接', 31], ['接入与自建', 35]],
  workflow: [['逐轮协作', 37], ['单项委托', 38], ['持续委托', 40]],
}

const tables: Record<TableKey, { heads: string[], rows: Cell[][], conclusion: string }> = {
  architecture: {
    heads: ['维度', '要回答的问题', '可选方式', '改变了什么'],
    rows: [
      [['交互入口', 6], '人在哪里下指令、看结果', 'CLI、IDE、App、消息窗口', '人能直接看到的上下文'],
      [['执行环境', 8], '代码在哪里读写和测试', '开发机、自管主机、托管云', '能用哪些资源、能运行多久'],
      [['任务编排', 10], '谁记进度、决定下一步', '人、Agent 或工作流引擎', '人需要在哪些节点介入'],
    ],
    conclusion: '同一产品可以兼管几项职责。换了操作入口，代码仍可留在原来的主机上，下一步也仍可由人决定。',
  },
  products: {
    heads: ['产品与配置', '交互入口', '执行环境', '任务编排'],
    rows: [
      [['Codex', 23], 'CLI、IDE、App', '已连接的电脑或云端环境', '跨运行由谁接续，需按配置核实'],
      [['Orca', 10], '桌面工作区与终端', '所选主机上的工作树', '协调者按依赖派发，实验开关暂不可用'],
      [['Multica', 16], '网页、桌面、手机或命令行', '执行机上的开发工具', '服务端派发，守护进程领取任务'],
      ['OpenHands', '浏览器里的 Agent Canvas', '所选后端的工作区或沙箱', '自动化服务调度，执行端运行会话'],
    ],
    conclusion: '入口、执行环境和编排方式决定系统能做什么。人允许系统自行推进到哪一步，取决于委托范围。',
  },
  delegation: {
    heads: ['委托范围', '适用条件', '先建什么', '人在何处接手'],
    rows: [
      [['逐轮协作', 37], ['方向会随中间结果变化', 21], ['仓库指引与快速检查', 27], ['看差异，决定下一轮', 37]],
      [['单项委托', 38], ['目标明确，结果可验收', 38], ['可重建环境与任务记录', 31], ['核对版本，退回或验收', 39]],
      [['持续委托', 40], ['同类工作可按规则分流', 25], ['去重、恢复和转人工规则', 34], ['处理例外，决定是否放行', 41]],
    ],
    conclusion: '先定委托范围和人的接手点，再据此选工作台和执行环境。并行多少项还取决于工作区隔离和集成能力。',
  },
}
</script>

<template>
  <nav v-if="section" class="chapter-path" aria-label="本节内容">
    <Link v-for="[label, page] in sections[section]" :key="page" :to="page">
      <span>{{ label }}</span><small>{{ page }}</small>
    </Link>
  </nav>
  <div v-else-if="table" class="delivery-page forms-index">
    <table :class="table">
      <thead><tr><th v-for="head in tables[table].heads" :key="head" scope="col">{{ head }}</th></tr></thead>
      <tbody>
        <tr v-for="row in tables[table].rows" :key="typeof row[0] === 'string' ? row[0] : row[0][0]">
          <td v-for="(cell, i) in row" :key="i">
            <template v-if="typeof cell === 'string'">{{ cell }}</template>
            <Link v-else :to="cell[1]"><span>{{ cell[0] }}</span><small>{{ cell[1] }}</small></Link>
          </td>
        </tr>
      </tbody>
    </table>
    <p class="delivery-take">{{ tables[table].conclusion }}</p>
  </div>
</template>

<style scoped>
.chapter-path { grid-area: 1 / 2 / 4 / 3; margin: 0 18px 0 40px; }
.chapter-path a, .forms-index td a { display:flex; align-items:center; justify-content:space-between; gap:14px; border:0; text-decoration:none; }
.chapter-path a { color:#fff; border-bottom:1px solid #475569; font-size:30px; padding:26px 0; }
.chapter-path small { font-size:24px; color:#93c5fd; font-variant-numeric:tabular-nums; }
.chapter-path a:is(:hover,:focus-visible) { color:#93c5fd; }
.forms-index table { width:100%; table-layout:fixed; border-collapse:collapse; font-size:26px; line-height:1.45; }
.forms-index tr { background:transparent; }
.forms-index :is(th,td) { vertical-align:middle; text-align:left; text-wrap:balance; padding:14px 30px 14px 0; border-bottom:1px solid #d1d5db; }
.forms-index :is(th,td):last-child { padding-right:0; }
.forms-index th { color:#2563eb; font-size:23px; font-weight:600; border-bottom:2px solid #2563eb; }
.forms-index th:first-child { width:17%; }
.forms-index th:nth-child(2) { width:26%; }
.forms-index th:nth-child(3) { width:29%; }
.forms-index td:first-child { font-weight:600; }
.forms-index td:first-child a { color:#1d4ed8; }
.forms-index tbody tr { height:120px; }
.forms-index .products tbody tr { height:98px; }
.forms-index td a { color:#111827; }
.forms-index a:is(:hover,:focus-visible) { color:#1d4ed8; text-decoration:underline; text-underline-offset:5px; }
.forms-index small { font-size:18px; font-variant-numeric:tabular-nums; font-weight:500; color:#2563eb; }
</style>
