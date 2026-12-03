<script setup lang="ts">
import { computed } from 'vue'
import { useSlideSteps } from '../composables/useSlideSteps'

interface PassSegment {
  text: string
  role?: 'focus' | 'folded' | 'final'
}

interface PassStep {
  label: string
  rule: string
  isFinal?: boolean
  segments: PassSegment[]
}

const passes: PassStep[] = [
  {
    label: 'Input',
    rule: 'initial AST',
    segments: [
      { text: '(plus 1 (cond ' },
      { text: '(equal 1 1)', role: 'focus' },
      { text: ' 2 3))' },
    ],
  },
  {
    label: 'Pass 1',
    rule: 'foldBuiltin',
    segments: [
      { text: '(plus 1 ' },
      { text: '(cond ', role: 'focus' },
      { text: 'true', role: 'folded' },
      { text: ' 2 3)', role: 'focus' },
      { text: ')' },
    ],
  },
  {
    label: 'Pass 2',
    rule: 'cond(true)',
    segments: [
      { text: '(plus 1 ', role: 'focus' },
      { text: '2', role: 'folded' },
      { text: ')', role: 'focus' },
    ],
  },
  {
    label: 'Pass 3',
    rule: 'foldBuiltin · Fixed point',
    isFinal: true,
    segments: [{ text: '3', role: 'final' }],
  },
]

const maxPasses = 10
const { step, max, next } = useSlideSteps(() => passes.length - 1)
const isDone = computed(() => step.value >= max.value)
</script>

<template>
  <div class="flex flex-col gap-3 select-none cursor-pointer" @click="next">
    <div class="spec-ticks bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[2px] divide-y divide-[var(--border-hairline)] overflow-hidden">
      <div
        v-for="(p, idx) in passes"
        :key="p.label"
        class="px-4 py-2.5 grid grid-cols-[96px_1fr_210px] items-center transition-all duration-200 border-l-2"
        :class="[
          step === idx && !p.isFinal
            ? 'border-l-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_5%,transparent)] opacity-100'
            : p.isFinal && step >= idx
              ? 'border-l-[var(--ok)] bg-[color-mix(in_srgb,var(--ok)_6%,transparent)] opacity-100'
              : step > idx
                ? 'border-l-transparent opacity-65'
                : 'border-l-transparent opacity-100',
        ]"
      >
        <span
          class="font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-200"
          :class="p.isFinal && step >= idx
            ? 'text-[var(--ok)] font-semibold'
            : step === idx
              ? 'text-[var(--accent)] font-semibold'
              : 'text-[var(--text-muted)]'"
        >
          {{ p.label }}
        </span>

        <pre v-if="step >= idx" class="pd-line-pre" :class="p.isFinal ? 'text-[13px]! font-semibold' : 'text-[12.5px]!'"><template v-for="(seg, sIdx) in p.segments" :key="sIdx"><span
          v-if="seg.role === 'final'"
          class="rounded-[2px] px-1.5 py-0.5 inline-block text-[var(--ok)] border border-[var(--ok)] bg-[color-mix(in_srgb,var(--ok)_16%,transparent)]"
        >{{ seg.text }}</span><span
          v-else-if="seg.role === 'focus' || seg.role === 'folded'"
          class="px-0.5 transition-colors duration-200"
          :class="[
            seg.role === 'folded' ? 'text-[var(--text-primary)] font-semibold' : 'text-[var(--accent)]',
            step === idx ? 'bg-[color-mix(in_srgb,var(--accent)_16%,transparent)]' : 'bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]',
          ]"
        >{{ seg.text }}</span><template v-else>{{ seg.text }}</template></template></pre>
        <span v-else class="font-mono text-[12px] text-[var(--text-muted)]">&middot;&middot;&middot;</span>

        <span
          v-if="step >= idx"
          class="font-mono text-[11.5px] text-right"
          :class="p.isFinal
            ? 'text-[var(--ok)]'
            : idx === 0
              ? 'text-[var(--text-muted)]'
              : step === idx
                ? 'text-[var(--accent)]'
                : 'text-[var(--text-secondary)]'"
        >
          {{ p.rule }}
        </span>
        <span v-else />
      </div>
    </div>

    <div class="pt-1 flex items-center justify-between text-[12px] text-[var(--text-secondary)]">
      <span>Also drops <code>while false</code>, unreachable code after <code>return</code> (keeps <code>func</code>), and folds <code>head/tail/cons</code>.</span>
      <span
        class="font-mono text-[11px] shrink-0 ml-3 transition-colors duration-200"
        :class="isDone ? 'text-[var(--ok)]' : 'text-[var(--text-muted)]'"
      >
        {{ isDone ? 'Fixed point reached (Δ = 0)' : step === 0 ? `≤${maxPasses} passes` : `Pass ${step} / ≤${maxPasses} passes` }}
      </span>
    </div>
  </div>
</template>