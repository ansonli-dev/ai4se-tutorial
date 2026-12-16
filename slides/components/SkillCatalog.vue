<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import inventory from '../public/lesson-03-skills.csv?raw'

// The downloadable CSV uses one record per line and no embedded commas.
const entries = inventory.trim().split(/\r?\n/).slice(1).map(line => {
  const [stage, task, origin, tool, kind, name, use, caveat, url] = line.split(',')
  return { stage, task, origin, tool, kind, name, use, caveat, url }
})
const short: Record<string, string> = {
  'Claude Code': 'Claude', 'Codex CLI': 'Codex', 'Oh My Pi': 'omp',
  'BMad Method': 'BMad', 'Matt Pocock': 'Matt',
}
// Each line selects a few representative entries for projection. The full
// list and the task drill-down both read from the same underlying records.
const highlights: Record<string, [string[], string]> = {
  查找与安装: [['Claude /skills', 'Codex $skill-installer', 'pstack /setup-pstack', 'BMad bmad setup'], '来源、安装范围'],
  核对项目约束: [['Claude /memory', 'Codex /init', 'BMad bmad-project-context'], '生效规则与权限'],
  查现状与影响: [['OpenCode Explore', 'pstack /how', 'pstack /why', 'pstack /blast-radius'], '依赖与决策依据'],
  澄清目标: [['Claude /plan', 'OpenCode /agents', 'Matt grill-with-docs', 'Superpowers brainstorming'], '待决项和确认人'],
  起草规格: [['Codex /fork', 'Matt to-spec', 'Spec Kit /speckit-specify'], '行为与验收条件'],
  审查方案: [['omp /plan-review', 'pstack /architect', 'Spec Kit /speckit-plan'], '接口与技术约束'],
  拆任务与查漏: [['Matt to-tickets', 'Spec Kit /speckit-analyze'], '条款覆盖和依赖'],
  控制执行: [['Codex /goal', 'omp /loop', 'Superpowers executing-plans', 'BMad bmad-build'], '停止条件与预算'],
  实施与测试: [['Claude /run', 'Matt tdd', 'OpenSpec /openspec-apply-change'], '失败与通过证据'],
  并行与隔离: [['Claude /batch', 'omp /jobs', 'Matt implement-spec', 'pstack /swarm'], '写入范围和合并权'],
  圈定差异: [['Codex /diff', 'omp /git', 'Superpowers requesting-code-review'], '基线、未跟踪文件'],
  独立找错: [['Claude /code-review', 'Codex /review', 'Matt code-review', 'BMad bmad-code-review'], '同名来源与写权限'],
  复现与复验: [['Claude /verify', 'pstack /interrogate', 'Superpowers receiving-code-review'], '预期、实测与反证'],
  交付分支: [['omp /commit', 'Superpowers finishing-a-development-branch'], '批准范围与版本'],
  跟进检查: [['Claude /loop', 'omp /green', 'pstack babysit'], '只读或推送权限'],
  复现故障: [['Claude /doctor', 'Claude /debug', 'Matt diagnosing-bugs', 'pstack bug-fix'], '宿主或产品异常'],
  交接与恢复: [['Codex /resume', 'omp /handoff'], '用原始记录复核'],
  更新规格: [['OpenSpec /openspec-archive-change'], '增量是否已同步'],
  复盘与改进: [['Codex $skill-creator', 'Matt retro', 'pstack /reflect', 'BMad bmad-retrospective'], '改动归属与复测'],
}
const stages = [...new Set(entries.map(e => e.stage))]
const tools = [...new Set(entries.map(e => e.tool))]
const kinds = [...new Set(entries.map(e => e.kind))]
const tasks = [...new Set(entries.map(e => e.task))]
const label = (tool: string) => short[tool] || tool
const groups = tasks.map(task => {
  const rows = entries.filter(e => e.task === task)
  const [keys, check] = highlights[task]
  const cells = ['内置', '外装'].map(origin => rows.filter(e =>
    origin === e.origin && keys.includes(label(e.tool) + ' ' + e.name)))
  return { task, stage: rows[0].stage, count: rows.length, cells, check }
})
const detailed = ref(false)
const task = ref('')
const query = ref('')
const stage = ref('')
const origin = ref('')
const tool = ref('')
const kind = ref('')
const panel = ref<HTMLElement>()
const visible = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/)
  return entries.filter(e => {
    if (task.value && task.value !== e.task || stage.value && stage.value !== e.stage) return false
    if (origin.value && origin.value !== e.origin || tool.value && tool.value !== e.tool) return false
    if (kind.value && kind.value !== e.kind) return false
    const text = [e.name, e.stage, e.task, e.use, e.tool, label(e.tool), e.kind, e.origin, e.caveat]
      .join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })
})
function view(all: boolean, selected = '') {
  task.value = selected
  stage.value = origin.value = tool.value = kind.value = query.value = ''
  detailed.value = all
}
// Slidev suspends navigation while a button or link has focus. Preserve
// keyboard focus for Tab users, but return arrow keys after a pointer click.
function releasePointerFocus(event: MouseEvent) {
  if (event.detail && event.target instanceof Element)
    event.target.closest<HTMLElement>('button, a')?.blur()
}
function releaseField(event: Event) {
  if (event.target instanceof HTMLElement) event.target.blur()
}
watch([detailed, visible], () => { if (panel.value) panel.value.scrollTop = 0 })
</script>

<template>
  <div class="catalog" @click.stop @click.capture="releasePointerFocus" @keydown.esc.capture="releaseField">
    <div class="bar">
      <div class="switch">
        <button :aria-pressed="!detailed" @click="view(false)">用途总览</button>
        <button :aria-pressed="detailed" @click="view(true)">逐项查阅 · {{ entries.length }}</button>
      </div>
      <template v-if="detailed">
        <select v-model="stage" aria-label="开发阶段" @keydown.stop @change="task = ''; releaseField($event)">
          <option value="">全部阶段</option><option v-for="s in stages" :key="s">{{ s }}</option>
        </select>
        <select v-model="origin" aria-label="来源" @keydown.stop @change="releaseField">
          <option value="">全部来源</option><option>内置</option><option>外装</option>
        </select>
        <select v-model="kind" aria-label="类型" @keydown.stop @change="releaseField">
          <option value="">全部类型</option><option v-for="k in kinds" :key="k">{{ k }}</option>
        </select>
        <select v-model="tool" aria-label="宿主或工具包" @keydown.stop @change="releaseField">
          <option value="">全部工具</option><option v-for="t in tools" :key="t">{{ t }}</option>
        </select>
        <button v-if="task" :aria-label="'取消用途筛选 ' + task" @click="task = ''">{{ task }} ×</button>
        <strong aria-live="polite">{{ visible.length }} 项</strong>
        <button class="clear" @click="view(true)">清除筛选</button>
      </template>
      <span v-else>点用途展开明细，数字表示该用途的入口数</span>
      <input v-model="query" type="search" aria-label="搜索入口或用途" placeholder="搜索名称、用途或工具" @keydown.stop @input="detailed = true">
      <a href="./lesson-03-skills.csv" download>下载全表 ↓</a>
    </div>
    <div ref="panel" :class="{ scroll: detailed }" @wheel.stop @touchmove.stop>
      <table v-if="!detailed" class="overview" aria-label="按用途对照内置和外装入口">
        <colgroup><col style="width:6%"><col style="width:13%"><col style="width:29%"><col style="width:37%"><col style="width:15%"></colgroup>
        <thead><tr><th>阶段</th><th>用途</th><th>内置 · 命令与随附 Skill</th><th>外装 · Skill 与工作流</th><th>核对重点</th></tr></thead>
        <tbody v-for="s in stages" :key="s">
          <tr v-for="(g, i) in groups.filter(x => x.stage === s)" :key="g.task" @click="view(true, g.task)">
            <th v-if="!i" scope="rowgroup" :rowspan="groups.filter(x => x.stage === s).length">{{ s }}</th>
            <th scope="row"><button @click.stop="view(true, g.task)">{{ g.task }}<small>{{ g.count }} ›</small></button></th>
            <td v-for="(items, column) in g.cells" :key="column">
              <span v-if="!items.length" class="dash">—</span>
              <span v-for="(e, j) in items" :key="e.tool+e.name" class="entry">
                <b v-if="!j || items[j-1].tool !== e.tool">{{ label(e.tool) }}</b><span v-else> · </span>{{ e.name }}<em v-if="!column && e.kind === 'Skill'">Skill</em>
              </span>
            </td>
            <td>{{ g.check }}</td>
          </tr>
        </tbody>
      </table>
      <table v-else class="detail" aria-label="命令和 Skill 逐项明细">
        <colgroup><col style="width:12%"><col style="width:12%"><col style="width:13%"><col style="width:22%"><col style="width:18%"><col style="width:23%"></colgroup>
        <thead><tr><th>阶段与用途</th><th>来源与类型</th><th>宿主或工具包</th><th>名称或入口 ↗</th><th>具体作用</th><th>前提与注意事项</th></tr></thead>
        <tbody>
          <tr v-for="e in visible" :key="e.tool+e.name">
            <td><small>{{ e.stage }}</small> {{ e.task }}</td>
            <td><b :class="{ external: e.origin === '外装' }">{{ e.origin }}</b>{{ e.kind }}</td>
            <td>{{ e.tool }}</td>
            <td><a :href="e.url" target="_blank" rel="noopener">{{ e.name }}</a></td>
            <td>{{ e.use }}</td><td>{{ e.caveat }}</td>
          </tr>
          <tr v-if="!visible.length"><td colspan="6">没有匹配的入口。<button @click="view(true)">清除筛选</button></td></tr>
        </tbody>
      </table>
    </div>
    <div class="foot">
      <span v-if="detailed">名称链接到原文。pstack 按 Cursor 记法，Spec Kit、OpenSpec 按 Claude Code 记法。</span>
      <span v-else>Claude 指 Claude Code，omp 指 Oh My Pi，Matt 指 Matt Pocock。pstack 的手册由 poteto-mode 调用。— 表示本表未列。</span>
      <a download href="./lesson-03-quickref.md">安装与操作说明 ↓</a>
    </div>
  </div>
</template>

<style scoped>
.catalog { display:grid; grid-template-rows: 42px minmax(0,1fr) 27px; gap:9px; height:100%; font-size:18px; line-height:1.25; color:#172338; }
.bar,.switch,.foot {display:flex; align-items:center; gap:12px;}
.bar,.foot { color:#475569; }
.foot {font-size:17px;}
.foot a,.bar input {margin-left:auto;}
.bar input,.bar select,.bar button { background:#fff; padding:6px 10px; border:1px solid #cbd5e1; font:inherit; color:#253751; border-radius:5px; height:38px; }
.bar input {width:228px;}
.switch {gap:0;}
.switch button:first-child {border-radius:6px 0 0 6px;}
.switch button:last-child {border-radius:0 6px 6px 0;}
.switch button[aria-pressed=true] {background:#1d4ed8; color:white; border-color:#1d4ed8;}
.catalog a,.bar .clear,.detail button { color:#1d4ed8; font-weight:550; text-decoration:none; border:0; }
.bar .clear {padding-inline:0;}
.bar {white-space:nowrap;}
.catalog button,.catalog select,.overview tr {cursor:pointer;}
.catalog table {width:100%; table-layout:fixed; border-collapse:separate; border-spacing:0; font-size:inherit; line-height:inherit; text-align:left; margin:0;}
.catalog table :is(th,td) {padding:0 10px; border:0; border-bottom:1px solid #e1e7ef; vertical-align:middle; text-align:left;}
.catalog thead th {height:35px; font-weight:600; background:#ecf1fa; color:#354661;}
.overview {height:100%; white-space:nowrap;}
.overview tbody th[scope=rowgroup] {color:#1d4ed8; font-weight:600; background:#f1f6ff; text-align:center;}
.overview tbody:nth-of-type(even) th[scope=rowgroup] {color:#6d28d9; background:#f5f2fc;}
.overview tbody + tbody tr:first-child > * {border-top:1px solid #b6c3d6;}
.overview tbody th[scope=row] {font-weight:560;}
.overview button {width:100%; display:flex; align-items:baseline; justify-content:space-between; text-align:left;}
.overview small {color:#52647f; font-size:16px;}
.catalog b {color:#1d4ed8; font-size:16px; font-weight:600; margin-right:6px;}
.catalog .external,.overview td:nth-last-child(2) b,.overview thead th:nth-last-child(2) {color:#7437b7;}
.entry + .entry b {margin-left:14px;}
.entry em {margin-left:5px; color:#1e40af; border:1px solid #bfd2fe; background:#edf4ff; border-radius:3px; padding:0 3px; font:550 13px/1.1 "Inter Variable",sans-serif;}
.overview td:last-child {color:#445268; font-size:17px;}
.catalog tbody tr:hover,.catalog tbody tr:focus-within {background:#f1f7ff;}
.dash {color:#9baac0;}
.scroll {overflow:auto;overscroll-behavior:contain;}
.detail thead th {position:sticky;top:0;}
.catalog .detail td {padding:9px 10px; overflow-wrap:anywhere; line-height:1.36;}
.detail small {display:block; color:#64748b; font-size:15px;}
.catalog a:hover,.catalog button:hover {text-decoration:underline;}
</style>
