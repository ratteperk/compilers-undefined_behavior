<script setup lang="ts">
withDefaults(
  defineProps<{
    fig?: string
    label: string
    meta?: string
    grid?: boolean
  }>(),
  { fig: '', meta: '', grid: false },
)
</script>

<template>
  <div class="relative pt-2.5">
    <div class="flex items-center justify-between mb-1.5">
      <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em]">
        <span
          v-if="fig"
          class="px-1.5 py-[1px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--accent)] font-medium rounded-[2px]"
        >
          {{ fig }}
        </span>
        <span class="text-[var(--text-muted)]">{{ label }}</span>
      </div>
      <span v-if="meta" class="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
        {{ meta }}
      </span>
    </div>

    <div
      class="spec-ticks border border-[var(--border-hairline)] rounded-[2px]"
      :class="grid ? 'spec-grid' : 'bg-[var(--bg-surface)]'"
    >
      <slot />
    </div>
  </div>
</template>