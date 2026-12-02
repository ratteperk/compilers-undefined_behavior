<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    stage?: 'none' | 'lex' | 'parse' | 'sema' | 'opt' | 'run'
  }>(),
  { eyebrow: '', stage: 'none' },
)

const stages = [
  { id: 'lex', label: 'LEX' },
  { id: 'parse', label: 'PARSE' },
  { id: 'sema', label: 'SEMA' },
  { id: 'opt', label: 'OPT' },
  { id: 'run', label: 'RUN' },
] as const

const activeIndex = stages.findIndex((s) => s.id === props.stage)
</script>

<template>
  <header class="flex items-end justify-between pb-3 mb-2 shrink-0 border-b border-[var(--border-hairline)]">
    <div>
      <div v-if="eyebrow" class="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--text-muted)] mb-1">
        {{ eyebrow }}
      </div>
      <h2 class="text-[24px] font-medium tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)]">
        {{ title }}
      </h2>
    </div>

    <div v-if="stage !== 'none'" class="flex items-center gap-2 pb-0.5">
      <template v-for="(s, idx) in stages" :key="s.id">
        <span v-if="idx > 0" class="font-mono text-[11px] text-[var(--text-muted)]">/</span>
        <span
          class="font-mono text-[11px] tracking-[0.06em] pb-0.5 transition-colors"
          :class="[
            s.id === stage
              ? 'text-[var(--accent)] font-medium border-b border-[var(--accent)]'
              : idx < activeIndex
                ? 'text-[var(--text-secondary)]'
                : 'text-[var(--text-muted)]',
          ]"
        >
          {{ s.label }}
        </span>
      </template>
    </div>
  </header>
</template>