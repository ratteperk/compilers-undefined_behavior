<script setup lang="ts">
import SlideHeader from '../components/SlideHeader.vue'

withDefaults(
  defineProps<{
    heading?: string
    eyebrow?: string
    stage?: string
    fig?: string
    tag?: string
    asideLabel?: string
  }>(),
  { heading: '', eyebrow: '', stage: 'none', fig: '', tag: '', asideLabel: 'NOTES' },
)
</script>

<template>
  <div class="slidev-layout marginalia">
    <SlideHeader
      v-if="heading"
      :eyebrow="eyebrow"
      :title="heading"
      :stage="stage"
      :fig="fig"
      :tag="tag"
    />
    <div class="mt-3 grid grid-cols-[1fr_270px] gap-6 flex-1 min-h-0">
      <div class="min-w-0 flex flex-col">
        <slot />
      </div>
      <aside class="pl-5 border-l border-[var(--border-hairline)] flex flex-col justify-between text-[13px] text-[var(--text-secondary)]">
        <div>
          <div class="spec-label">{{ asideLabel }}</div>
          <slot name="aside" />
        </div>
        <div v-if="$slots.meta" class="pt-3 border-t border-[var(--border-hairline)] font-mono text-[11px] text-[var(--text-muted)]">
          <slot name="meta" />
        </div>
      </aside>
    </div>
  </div>
</template>