<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ path: 'spec' | 'proof' | 'release' }>()

type Step = {
  action: string
  icon: string
  evidence: string
  check: string
}
type Route = { steps: Step[], retry: string, proceed: string }

const paths: Record<typeof props.path, Route> = {
  spec: {
    steps: [
      { action: '确认范围', icon: 'i-ph-books', evidence: '目标与待决问题', check: '谁确认了哪些行为？' },
      { action: '写明验收条件', icon: 'i-ph-file-text', evidence: '条款标识与规格版本', check: '触发后应看到什么结果？' },
      { action: '拆分任务', icon: 'i-ph-list-numbers', evidence: '实施计划与任务依赖', check: '哪些任务能独立验收？' },
      { action: '逐条查漏', icon: 'i-ph-list-checks', evidence: '条款与任务的对应关系', check: '每条都有任务和检查吗？' },
    ],
    retry: '预期不明确，先澄清条款，再调整任务',
    proceed: '交接时，实施者能从任务找到对应的规格版本、验收条件和检查方法。',
  },
  proof: {
    steps: [
      { action: '按规格实现', icon: 'i-ph-test-tube', evidence: '验收条件与实测结果', check: '从约定入口看到了什么？' },
      { action: '圈定改动', icon: 'i-ph-git-diff', evidence: '基线与受审提交', check: '有没有遗漏待审的改动？' },
      { action: '独立验证', icon: 'i-ph-magnifying-glass', evidence: '触发条件与运行记录', check: '能独立复现偏差吗？' },
      { action: '修复后复验', icon: 'i-ph-play-circle', evidence: '新提交与复测结果', check: '原反例还成立吗？有回归吗？' },
    ],
    retry: '偏差仍能复现，带着失败记录退回实现，修复后重审改动',
    proceed: '当前提交通过必需检查、阻塞项逐一关闭后，把提交标识和复测结果交给审批人。',
  },
  release: {
    steps: [
      { action: '核对合入条件', icon: 'i-ph-git-pull-request', evidence: '审批记录与组合检查结果', check: '新组合通过必需检查了吗？' },
      { action: '按授权部署', icon: 'i-ph-cloud-arrow-up', evidence: '制品摘要与运行版本', check: '实际运行的是获批制品吗？' },
      { action: '核验线上行为', icon: 'i-ph-checks', evidence: '验收条件与线上记录', check: '实际结果符合预期吗？' },
      { action: '决定放量范围', icon: 'i-ph-chart-line-up', evidence: '灰度组与对照组的指标', check: '两组可比吗？样本够吗？' },
    ],
    retry: '触发停止条件，按授权暂停或回退。修复后重新核验候选版本',
    proceed: '线上行为符合规格且指标达标，才扩大范围。把版本、观测结果和决定写回工单。',
  },
}
const route = computed(() => paths[props.path])
</script>

<template>
  <figure class="pathway">
    <ol>
      <li v-for="(step, i) in route.steps" :key="step.action">
        <h2><small>0{{ i + 1 }}</small>{{ step.action }}</h2>
        <div class="station">
          <i :class="step.icon" aria-hidden="true" />
        </div>
        <div class="evidence">{{ step.evidence }}</div>
        <div class="check">{{ step.check }}</div>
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
.pathway ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); list-style: none; padding: 0; margin: 0; }
.pathway li { margin: 0; padding: 0; text-align: center; line-height: 1.45; }
.pathway h2 { display: flex; gap: 12px; align-items: baseline; justify-content: center; font-size: 34px; font-weight: 640; margin: 0; }
.pathway small { color: var(--accent); font-size: 25px; font-variant-numeric: tabular-nums; }
.station { display: grid; place-items: center; position: relative; margin: 22px 0; }
.station i { width: 49px; height: 49px; color: var(--accent); }
.station::before { content: ''; position: absolute; width: 88px; height: 88px; background: color-mix(in srgb, var(--accent) 9%, white); border-radius: 50%; }
.station i { position: relative; }
li:not(:last-child) .station::after {
  content: ''; position: absolute; left: calc(50% + 57px); width: calc(100% - 114px); height: 22px;
  background: #8696b2; clip-path: polygon(0 42%, 92% 42%, 92% 0, 100% 50%, 92% 100%, 92% 58%, 0 58%);
}
.evidence { color: var(--accent); font-size: 27px; font-weight: 600; padding: 17px 0 8px; }
.check { font-size: 24px; }
.retry { margin: 16px 12.5% 0; position: relative; height: 86px; text-align: center; color: #7e22ce; }
.retry.clarify { margin-left: 37.5%; }
.retry svg { position: absolute; inset: 0; width: 100%; height: 76px; stroke: #9333ea; fill: none; stroke-width: 3; overflow: visible; }
.retry span { display: inline-block; position: relative; background: white; padding: 0 15px; font-size: 25px; line-height: 40px; margin-top: 35px; }
.pathway figcaption { display: flex; justify-content: center; align-items: center; gap: 12px; font-size: 28px; color: var(--ink); font-weight: 560; margin-top: 18px; }
.pathway figcaption i { width: 36px; height: 36px; color: var(--accent); }
</style>
