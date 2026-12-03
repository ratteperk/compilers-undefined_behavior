<script setup lang="ts">
import { computed } from 'vue'
import { useSlideSteps } from '../composables/useSlideSteps'

const { step, next } = useSlideSteps(1)
const showUnwind = computed(() => step.value >= 1)
</script>

<template>
  <div class="spec-grid px-3 pt-3 pb-2 flex flex-col select-none cursor-pointer" @click="next">
    <div class="flex items-stretch">
      <div class="w-[186px] shrink-0 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-[2px] py-2 px-2.5 text-center">
        <div class="font-mono text-[12px] text-[var(--text-primary)]">ConsCell list</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">(cons plus '(20 22))</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 12" class="w-[32px] h-[12px]">
          <circle cx="3" cy="6" r="2" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.35" />
          <path d="M 5 6 H 29 M 25 2.5 L 29.5 6 L 25 9.5" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-linecap="square" />
        </svg>
      </div>

      <div
        class="w-[202px] shrink-0 bg-[var(--bg-elevated)] border rounded-[2px] py-2 px-2.5 text-center transition-colors duration-200"
        :class="showUnwind ? 'border-[var(--border-hairline)]' : 'border-[var(--accent)]'"
      >
        <div class="font-mono text-[12px] text-[var(--accent)]">valueToNode()</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">evalAst + evalConstants</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 12" class="w-[32px] h-[12px]">
          <circle cx="3" cy="6" r="2" fill="var(--bg-surface)" :stroke="showUnwind ? 'var(--border-strong)' : 'var(--accent)'" stroke-width="1.35" />
          <path d="M 5 6 H 29 M 25 2.5 L 29.5 6 L 25 9.5" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-linecap="square" />
        </svg>
      </div>

      <div
        class="w-[186px] shrink-0 bg-[var(--bg-elevated)] border rounded-[2px] py-2 px-2.5 text-center transition-colors duration-200"
        :class="showUnwind ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]'"
      >
        <div class="font-mono text-[12px] text-[var(--text-primary)]">eval(node, env)</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">runs in caller scope</div>
      </div>

      <div class="w-[42px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 32 12" class="w-[32px] h-[12px]">
          <circle cx="3" cy="6" r="2" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.35" />
          <path d="M 5 6 H 29 M 25 2.5 L 29.5 6 L 25 9.5" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-linecap="square" />
        </svg>
      </div>

      <div
        class="flex-1 bg-[var(--bg-elevated)] border rounded-[2px] py-2 px-2.5 text-center transition-colors duration-200"
        :class="showUnwind ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]'"
      >
        <div class="font-mono text-[12px] text-[var(--text-primary)]">ExecResult</div>
        <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">Normal | Return | Break</div>
      </div>
    </div>

    <div class="relative h-[36px] mt-0.5">
      <svg viewBox="0 0 874 36" class="absolute inset-0 w-full h-full pointer-events-none">
        <circle
          cx="788" cy="2" r="2.2" fill="var(--bg-surface)"
          :stroke="showUnwind ? 'var(--accent)' : 'var(--border-strong)'"
          stroke-width="1.35"
        />
        <path
          d="M 788 4 V 14 H 565 V 5"
          fill="none"
          :stroke="showUnwind ? 'var(--accent)' : 'var(--border-strong)'"
          stroke-width="1.5"
          stroke-dasharray="6 4"
          class="transition-colors duration-200"
          :class="showUnwind ? 'eval-flow' : ''"
        />
        <path
          d="M 561 9 L 565 3.5 L 569 9"
          fill="none"
          :stroke="showUnwind ? 'var(--accent)' : 'var(--border-strong)'"
          stroke-width="1.5"
          stroke-linecap="square"
          class="transition-colors duration-200"
        />
      </svg>
      <span
        class="pointer-events-none absolute left-[676px] -translate-x-1/2 top-[19px] font-mono text-[11px] whitespace-nowrap transition-colors duration-200"
        :class="showUnwind ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'"
      >
        Return / Break unwinds caller
      </span>
    </div>
  </div>
</template>

<style scoped>
@keyframes eval-dash {
  to {
    stroke-dashoffset: -10;
  }
}

.eval-flow {
  animation: eval-dash 1s linear infinite;
}
</style>