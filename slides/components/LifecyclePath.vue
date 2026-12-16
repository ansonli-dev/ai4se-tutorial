<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ path: 'spec' | 'proof' | 'release' }>()

type Step = {
  action: string
  icon: string
  kind: 'cli' | 'bundled' | 'external' | 'system'
  source: string
  entry: string
  outcome: string
}
type Route = { steps: Step[], retry: string, proceed: string }

const paths: Record<typeof props.path, Route> = {
  spec: {
    steps: [
      { action: '查项目约束', icon: 'i-ph-books', kind: 'cli', source: 'Claude Code · 命令', entry: '/memory', outcome: '确认现行规则和检查入口' },
      { action: '写行为规格', icon: 'i-ph-file-text', kind: 'external', source: 'Spec Kit · 外部', entry: '/speckit.specify', outcome: '有歧义就用 clarify 追问' },
      { action: '拆实施计划', icon: 'i-ph-list-numbers', kind: 'external', source: 'Spec Kit · 外部', entry: '/speckit.plan', outcome: '计划确认后用 tasks 拆分' },
      { action: '核对覆盖', icon: 'i-ph-list-checks', kind: 'external', source: 'Spec Kit · 外部', entry: '/speckit.analyze', outcome: '逐条对照规格、计划和任务' },
    ],
    retry: '条款有歧义，回到规格澄清后重排任务',
    proceed: '条款都有对应任务和验收方式，确认授权后开始实现。',
  },
  proof: {
    steps: [
      { action: '实现一条行为', icon: 'i-ph-test-tube', kind: 'external', source: 'Matt Pocock · 外部', entry: 'tdd', outcome: '先看失败，再实现并重跑' },
      { action: '圈定改动', icon: 'i-ph-git-diff', kind: 'cli', source: 'Claude Code · 命令', entry: '/diff', outcome: '记录基线和待审差异' },
      { action: '运行应用', icon: 'i-ph-play-circle', kind: 'bundled', source: 'Claude Code · 内置技能', entry: '/verify', outcome: '按验收条件观察实际行为' },
      { action: '独立找反例', icon: 'i-ph-magnifying-glass', kind: 'external', source: 'Cursor · pstack', entry: 'interrogate', outcome: '复跑命令，核对预期与实测' },
    ],
    retry: '反例成立，先补失败测试，再修复并重审新差异',
    proceed: '必需检查通过且阻塞项已关闭，交出这版候选和复测证据。',
  },
  release: {
    steps: [
      { action: '复核候选', icon: 'i-ph-git-pull-request', kind: 'cli', source: 'Oh My Pi · 命令', entry: '/review', outcome: '确认评审针对最新提交' },
      { action: '查合入条件', icon: 'i-ph-checks', kind: 'external', source: 'Cursor · pstack', entry: 'poteto-mode', outcome: '用 babysit 查讨论和 CI' },
      { action: '按授权部署', icon: 'i-ph-cloud-arrow-up', kind: 'system', source: '目标环境 · 发布系统', entry: '分批发布', outcome: '合入后验制品，跑冒烟检查' },
      { action: '对照观察', icon: 'i-ph-chart-line-up', kind: 'system', source: '生产环境 · 监控系统', entry: '灰度与对照', outcome: '按同一窗口比较异常比例' },
    ],
    retry: '先暂停或回退，用 diagnosing-bugs 定位，修复后重新评审',
    proceed: '观察期满足放量条件，再扩大范围。保留版本、指标和决策记录。',
  },
}
const route = computed(() => paths[props.path])
</script>

<template>
  <figure class="pathway">
    <ol>
      <li v-for="(step, i) in route.steps" :key="step.action" :class="step.kind">
        <h2><small>0{{ i + 1 }}</small>{{ step.action }}</h2>
        <div class="station">
          <i :class="step.icon" aria-hidden="true" />
        </div>
        <div class="source">{{ step.source }}</div>
        <div class="entry">{{ step.entry }}</div>
        <div class="outcome">{{ step.outcome }}</div>
      </li>
    </ol>
    <div class="retry" :class="{ clarify: path === 'spec' }">
      <svg viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true">
        <path d="M999 0 V14 Q999 55 953 55 H47 Q1 55 1 14 V5" />
        <path d="M-9 16 L1 4 L11 16" />
      </svg>
      <span>{{ route.retry }}</span>
    </div>
    <figcaption><i class="i-ph-arrow-circle-right-fill" aria-hidden="true" />{{ route.proceed }}</figcaption>
  </figure>
</template>

<style scoped>
.pathway { margin: 0; color: var(--ink); }
.pathway ol { display: grid; grid-template-columns: repeat(4, 1fr); list-style: none; padding: 0; margin: 0; }
.pathway li { margin: 0; padding: 0; text-align: center; line-height: 1.45; }
.cli { --route: #1d4ed8; }
.bundled { --route: #7e22ce; }
.external { --route: #087866; }
.system { --route: #334155; }
.pathway h2 { display: flex; gap: 12px; align-items: baseline; justify-content: center; font-size: 34px; font-weight: 640; margin: 0; }
.pathway small { color: var(--route); font-size: 25px; font-variant-numeric: tabular-nums; }
.station { display: grid; place-items: center; position: relative; margin: 22px 0; }
.station i { width: 49px; height: 49px; color: var(--route); }
.station::before { content: ''; position: absolute; width: 88px; height: 88px; background: color-mix(in srgb, var(--route) 9%, white); border-radius: 50%; }
.station i { position: relative; }
li:not(:last-child) .station::after {
  content: ''; position: absolute; left: calc(50% + 57px); width: calc(100% - 114px); height: 22px;
  background: #8696b2; clip-path: polygon(0 42%, 92% 42%, 92% 0, 100% 50%, 92% 100%, 92% 58%, 0 58%);
}
.source { color: var(--route); font-size: 24px; font-weight: 600; padding-top: 13px; }
.entry { font: 620 28px/1.55 ui-monospace, monospace; margin: 5px 0; }
.outcome { font-size: 24px; }
.retry { margin: 16px 12.5% 0; position: relative; height: 86px; text-align: center; color: #7e22ce; }
.retry.clarify { margin-left: 37.5%; }
.retry svg { position: absolute; inset: 0; width: 100%; height: 76px; stroke: #9333ea; fill: none; stroke-width: 3; overflow: visible; }
.retry span { display: inline-block; position: relative; background: white; padding: 0 15px; font-size: 25px; line-height: 40px; margin-top: 35px; }
.pathway figcaption { display: flex; justify-content: center; align-items: center; gap: 12px; font-size: 28px; color: var(--ink); font-weight: 560; margin-top: 18px; }
.pathway figcaption i { width: 36px; height: 36px; color: var(--accent); }
</style>
