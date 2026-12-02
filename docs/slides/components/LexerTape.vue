<script setup lang="ts">
const chars = ["'", '(', '+', '4', '2', '·', '-', '3', '.', '1', '4', ')', '·', '/', '/', '·', 'h', 'i']
const isMuted = (idx: number) => idx === 5 || idx >= 12
</script>

<template>
  <div class="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[6px] px-4 py-3.5">
    <div class="w-[756px] mx-auto select-none">
      <div class="flex">
        <div
          v-for="(ch, i) in chars"
          :key="i"
          class="w-[42px] shrink-0 flex flex-col items-center gap-1.5"
        >
          <span class="font-mono text-[11px] leading-none text-[var(--text-muted)] tabular-nums">
            {{ i + 1 }}
          </span>
          <div
            class="w-[36px] h-[28px] flex items-center justify-center rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-hairline)] font-mono text-[13.5px]"
            :class="[
              isMuted(i)
                ? 'text-[var(--text-muted)]'
                : i === 0
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--text-primary)]',
              i >= 13 ? 'opacity-55' : '',
            ]"
          >
            {{ ch }}
          </div>
        </div>
      </div>

      <div class="relative w-[756px] pt-[18px]">
        <svg viewBox="0 0 756 66" class="absolute inset-0 w-full h-full pointer-events-none">
          <path d="M 21 0 V 14" stroke="var(--accent)" stroke-width="1.25" fill="none" />
          <path d="M 63 0 V 42" stroke="var(--border-strong)" stroke-width="1.25" fill="none" />
          <path d="M 88 2 V 8 H 206 V 2 M 147 8 V 14" stroke="var(--border-strong)" stroke-width="1.25" fill="none" />
          <path d="M 256 2 V 8 H 458 V 2 M 357 8 V 14" stroke="var(--border-strong)" stroke-width="1.25" fill="none" />
          <path d="M 483 0 V 42" stroke="var(--border-strong)" stroke-width="1.25" fill="none" />
          <path d="M 550 2 V 8 H 752 V 2 M 651 8 V 14" stroke="var(--border-hairline)" stroke-width="1.25" stroke-dasharray="3 2" fill="none" />
        </svg>

        <div class="relative h-[18px] font-mono text-[11px] leading-none">
          <span class="absolute left-[21px] -translate-x-1/2 text-[var(--accent)] whitespace-nowrap">QUOTE</span>
          <span class="absolute left-[147px] -translate-x-1/2 text-[var(--text-primary)] whitespace-nowrap">INTEGER(42)</span>
          <span class="absolute left-[357px] -translate-x-1/2 text-[var(--text-primary)] whitespace-nowrap">REAL(-3.14)</span>
          <span class="absolute left-[651px] -translate-x-1/2 text-[var(--text-muted)] whitespace-nowrap">// comment skipped</span>
        </div>

        <div class="relative h-[18px] mt-[8px] font-mono text-[11px] leading-none">
          <span class="absolute left-[63px] -translate-x-1/2 text-[var(--text-secondary)] whitespace-nowrap">LEFT_PAREN</span>
          <span class="absolute left-[483px] -translate-x-1/2 text-[var(--text-secondary)] whitespace-nowrap">RIGHT_PAREN</span>
        </div>
      </div>
    </div>
  </div>
</template>