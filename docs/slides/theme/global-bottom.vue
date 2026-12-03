<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $slidev } = useSlideContext()

const tc = computed<Record<string, any>>(
  () => ($slidev.themeConfigs as any) ?? ($slidev.configs as any)?.themeConfig ?? {},
)
const footerLeft = computed(
  () => tc.value.footer || ($slidev.configs as any)?.title || '',
)
const footerMeta = computed(() => tc.value.venue || '')
const showFooter = computed(() => $slidev.nav.currentLayout !== 'cover')
</script>

<template>
  <footer
    v-if="showFooter"
    class="absolute bottom-[12px] left-[40px] right-[40px] pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] pointer-events-none z-10"
  >
    <div class="flex items-center gap-3">
      <span v-if="footerMeta" class="text-[var(--text-secondary)]">{{ footerMeta }}</span>
      <span v-if="footerMeta && footerLeft" class="text-[var(--text-muted)]">/</span>
      <span v-if="footerLeft">{{ footerLeft }}</span>
    </div>

    <div class="flex items-center gap-3 tabular-nums">
      <span class="tracking-[0.06em]">
        {{ String($slidev.nav.currentPage).padStart(2, '0') }} / {{ String($slidev.nav.total).padStart(2, '0') }}
      </span>
    </div>
  </footer>
</template>