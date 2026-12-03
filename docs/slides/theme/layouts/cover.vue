<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()

const props = withDefaults(
  defineProps<{
    kicker?: string
    heading?: string
    subtitle?: string
    metaLeft?: string
    metaRight?: string
  }>(),
  { kicker: '', heading: '', subtitle: '', metaLeft: '', metaRight: '' },
)

const tc = computed<Record<string, any>>(
  () => ($slidev.themeConfigs as any) ?? ($slidev.configs as any)?.themeConfig ?? {},
)
const topLeft = computed(() => props.metaLeft || tc.value.venue || '')
const topRight = computed(() => props.metaRight || tc.value.stack || '')
</script>

<template>
  <div class="slidev-layout cover justify-between">
    <div class="flex items-center justify-between pb-2.5 border-b-2 border-[var(--border-rule)] font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--text-muted)]">
      <span>{{ topLeft }}</span>
      <span>{{ topRight }}</span>
    </div>

    <div class="flex-1 grid grid-cols-[1.32fr_1fr] items-stretch min-h-0">
      <div class="pr-8 flex flex-col justify-center">
        <div
          v-if="kicker"
          class="font-mono text-[11.5px] tracking-[0.12em] uppercase text-[var(--accent)] font-medium mb-3"
        >
          {{ kicker }}
        </div>
        <slot />
        <p
          v-if="subtitle"
          class="text-[15px] text-[var(--text-secondary)] max-w-[490px] leading-relaxed mt-4"
        >
          {{ subtitle }}
        </p>
      </div>

      <div
        v-if="$slots.right"
        class="pl-8 border-l border-[var(--border-hairline)] flex flex-col justify-center"
      >
        <slot name="right" />
      </div>
    </div>

    <div
      v-if="$slots.bottom"
      class="grid grid-cols-12 gap-4 pt-3.5 border-t border-[var(--border-strong)] text-[13px]"
    >
      <slot name="bottom" />
    </div>
  </div>
</template>