<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()

export interface StageItem {
  id: string
  label: string
}

const props = withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    stage?: string
    fig?: string
    tag?: string
  }>(),
  { eyebrow: '', stage: 'none', fig: '', tag: '' },
)

const stages = computed<StageItem[]>(() => {
  const raw = ($slidev.themeConfigs as any)?.stages ?? ($slidev.configs as any)?.themeConfig?.stages
  return Array.isArray(raw) ? raw : []
})

const activeIndex = computed(() =>
  stages.value.findIndex((s) => s.id === props.stage),
)
</script>

<template>
  <header class="flex items-end justify-between pb-2.5 mb-2 shrink-0 border-b-2 border-[var(--border-rule)]">
    <div>
      <div
        v-if="eyebrow || fig"
        class="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] mb-1 flex items-center gap-2"
      >
        <span v-if="fig" class="text-[var(--accent)] font-medium">{{ fig }}</span>
        <span v-if="fig && eyebrow" class="text-[var(--text-muted)]">/</span>
        <span v-if="eyebrow">{{ eyebrow }}</span>
      </div>
      <h2 class="text-[26px] font-semibold tracking-[-0.035em] leading-[1.12] text-[var(--text-primary)]">
        {{ title }}
      </h2>
    </div>

    <div v-if="(stage !== 'none' && stages.length > 0) || tag" class="flex items-center gap-2.5 pb-0.5 shrink-0">
      <template v-if="stage !== 'none' && stages.length > 0">
        <div
          v-for="(s, idx) in stages"
          :key="s.id"
          class="flex items-center gap-2.5"
        >
          <span v-if="idx > 0" class="font-mono text-[10.5px] text-[var(--text-muted)]">&middot;</span>
          <span
            class="font-mono text-[11px] tracking-[0.06em] pb-[3px] border-b-2 transition-colors"
            :class="[
              s.id === stage
                ? 'text-[var(--text-primary)] border-[var(--accent)] font-medium'
                : idx < activeIndex
                  ? 'text-[var(--text-secondary)] border-transparent'
                  : 'text-[var(--text-muted)] border-transparent',
            ]"
          >
            <span v-if="s.id === stage" class="text-[var(--accent)] mr-1">[{{ String(idx + 1).padStart(2, '0') }}]</span>{{ s.label }}
          </span>
        </div>
      </template>

      <span
        v-else-if="tag"
        class="font-mono text-[11px] uppercase tracking-[0.08em] px-2 py-0.5 border border-[var(--border-strong)] text-[var(--text-secondary)] rounded-[2px]"
      >
        {{ tag }}
      </span>
    </div>
  </header>
</template>