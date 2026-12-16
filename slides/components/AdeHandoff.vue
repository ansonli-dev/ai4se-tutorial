<script setup lang="ts">
// Single-lesson previews have no sibling routes. Use the published course in that mode.
const courseRoot = import.meta.env.DEV ? 'https://ansonli-dev.github.io/ai4se-tutorial/' : '../'
const records = [
  { course: 1, page: 15, label: '会话历史', check: '新 Agent 实际收到了什么？', action: '回查原消息，补齐目标与约束', icon: 'i-ph-chats' },
  { course: 2, page: 13, label: '检查报告', check: '受检提交与当前候选一致吗？', action: '核对基线，复跑受影响的检查', icon: 'i-ph-git-commit' },
  { course: 3, page: 15, label: '验收条件', check: '条款标识和规格版本仍有效吗？', action: '由规格责任人确认，再复核证据', icon: 'i-ph-list-checks' },
  { course: 4, page: 20, label: '工作项', check: '谁有权继续，当前由谁接手？', action: '暂停推进，交责任人确认授权', icon: 'i-ph-user-switch' },
]
</script>

<template>
  <div class="delivery-page concise">
    <table class="delivery-table handoff" aria-label="回查前四课的交接依据">
      <thead>
        <tr><th scope="col">记录与出处</th><th scope="col">接手前核对</th><th scope="col">依据缺失或不匹配时</th></tr>
      </thead>
      <tbody>
        <tr v-for="item in records" :key="item.course">
          <th scope="row">
            <a :href="`${courseRoot}lesson-0${item.course}/#/${item.page}`" target="_blank" rel="noopener">
              <i :class="item.icon" aria-hidden="true" />
              <span>{{ item.label }}</span>
              <small>第 {{ item.course }} 课 · {{ item.page }} 页 ↗</small>
            </a>
          </th>
          <td>{{ item.check }}</td>
          <td>{{ item.action }}</td>
        </tr>
      </tbody>
    </table>
    <p class="delivery-take">核对通过后，从已确认的进度继续。需要离开对话后持续跟进时，另行指定接手人和回报对象。</p>
  </div>
</template>

<style scoped>
.handoff thead th { color:#1d4ed8; border-color:#2563eb; }
.handoff thead th:first-child { width:32%; }
.handoff tbody :is(th,td) { height:98px; vertical-align:middle; border-bottom:1px solid #d1d5db; }
.handoff tbody a { display:flex; align-items:center; gap:14px; padding-right:32px; text-decoration:none; font-size:27px; color:#111827; }
.handoff i { color:#2563eb; font-size:32px; }
.handoff small { margin-left:auto; font-size:21px; font-weight:500; color:#1d4ed8; }
.handoff a:is(:hover,:focus-visible) small { text-decoration:underline; }
</style>
