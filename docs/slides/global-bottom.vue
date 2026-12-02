<template>
  <footer
    v-if="$slidev.nav.currentPage > 1"
    class="absolute bottom-[14px] left-[40px] right-[40px] pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] pointer-events-none z-10"
  >
    <span>Team Undefined Behavior &middot; Language F</span>
    <span class="tabular-nums">{{ String($slidev.nav.currentPage).padStart(2, '0') }} / {{ $slidev.nav.total }}</span>
  </footer>
</template>