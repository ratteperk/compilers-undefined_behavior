<script setup lang="ts">
import { computed, unref } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const { $page } = useSlideContext()
const { currentPage, isPrintMode } = useNav()

const isEntered = computed(() => isPrintMode.value || currentPage.value === unref($page))

const suites = [
  {
    cmd: 'task test:runtime',
    scope: 'tests/runtime/*.f — closures, eval, errors, stack limit',
    count: '33 / 33',
  },
  {
    cmd: 'task test (sema)',
    scope: 'tests/sema/fail/*.f — static rejections',
    count: '17 / 17',
  },
  {
    cmd: 'task test (opt)',
    scope: 'tests/opt/*.f — fixed-point AST diffs',
    count: '12 / 12',
  },
]
</script>

<template>
  <div class="border-t-2 border-[var(--border-rule)] border-b border-b-[var(--border-strong)] divide-y divide-[var(--border-hairline)]">
    <div
      v-for="(s, idx) in suites"
      :key="s.cmd"
      class="py-2.5 grid grid-cols-[190px_1fr_90px_64px] items-center gap-3"
    >
      <span class="font-mono text-[12.5px] font-medium text-[var(--text-primary)]">{{ s.cmd }}</span>
      <span class="font-mono text-[12px] text-[var(--text-secondary)]">{{ s.scope }}</span>
      <span class="font-mono text-[13px] font-medium text-[var(--text-primary)] text-right tabular-nums">{{ s.count }}</span>
      <span
        class="font-mono text-[11px] font-medium text-right tracking-[0.06em] transition-all duration-300 ease-out"
        :class="isEntered ? 'text-[var(--ok)] translate-x-0' : 'text-[var(--text-muted)] -translate-x-1.5'"
        :style="{ transitionDelay: isEntered ? `${idx * 90}ms` : '0ms' }"
      >
        [PASS]
      </span>
    </div>
  </div>
</template>