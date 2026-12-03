<script setup lang="ts">
withDefaults(
  defineProps<{
    num?: string
    heading: string
    eyebrow?: string
  }>(),
  { num: '01', eyebrow: '' },
)
</script>

<template>
  <div class="slidev-layout chapter justify-between">
    <div class="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)] pb-2.5 border-b border-[var(--border-hairline)]">
      {{ eyebrow || 'SECTION' }}
    </div>

    <div class="my-auto grid grid-cols-[180px_1fr] gap-8 items-baseline">
      <div class="font-mono text-[76px] font-semibold leading-none tracking-[-0.04em] text-[var(--accent)] tabular-nums">
        {{ num }}
      </div>
      <div>
        <div class="w-12 h-[3px] bg-[var(--accent)] mb-5" />
        <h1 class="text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--text-primary)] mb-4">
          {{ heading }}
        </h1>
        <div class="text-[16px] text-[var(--text-secondary)] max-w-[540px] leading-relaxed">
          <slot />
        </div>
      </div>
    </div>

    <div />
  </div>
</template>