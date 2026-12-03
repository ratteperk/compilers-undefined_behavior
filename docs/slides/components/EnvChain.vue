<script setup lang="ts">
import { useSlideSteps } from '../composables/useSlideSteps'

const { step, next } = useSlideSteps(2)
</script>

<template>
  <div class="flex items-stretch select-none cursor-pointer" @click="next">
    <div class="w-[210px] shrink-0 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[2px] px-3.5 py-2.5 flex flex-col justify-between">
      <div>
        <div class="font-mono text-[10.5px] text-[var(--text-secondary)]">globalEnv <span class="text-[var(--text-muted)]">(boundary=true)</span></div>
        <div class="font-mono text-[12px] text-[var(--text-primary)] mt-1">24 builtins</div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="spec-tag">root</span>
        <span class="font-mono text-[11px] text-[var(--ok)]">EnvClearGuard</span>
      </div>
    </div>

    <div class="w-[58px] shrink-0 flex flex-col items-center justify-center">
      <svg viewBox="0 0 46 12" class="w-[46px] h-[12px]">
        <circle cx="43" cy="6" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35" />
        <path d="M 40.5 6 H 3 M 7 2.5 L 2.5 6 L 7 9.5" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-linecap="square" />
      </svg>
      <span class="font-mono text-[11px] text-[var(--text-muted)] mt-1">parent</span>
    </div>

    <div
      class="w-[232px] shrink-0 bg-[var(--bg-surface)] border rounded-[2px] px-3.5 py-2.5 flex flex-col justify-between transition-colors duration-200"
      :class="step === 0 ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]'"
    >
      <div>
        <div class="font-mono text-[10.5px] text-[var(--text-primary)]">prog frame <span class="text-[var(--text-muted)]">(boundary=false)</span></div>
        <div class="font-mono text-[12px] text-[var(--text-secondary)] mt-1">a = 1 &middot; test = &lt;func&gt;</div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="spec-tag">mutates up</span>
        <span class="font-mono text-[11px]" :class="step >= 2 ? 'text-[var(--ok)]' : 'text-[var(--accent)]'">
          prog returns 1
        </span>
      </div>
    </div>

    <div
      class="w-[116px] shrink-0 flex flex-col items-center justify-center px-1.5 transition-opacity duration-300"
      :class="step >= 1 ? 'opacity-100' : 'opacity-20'"
    >
      <span class="font-mono text-[11px] text-[var(--text-secondary)] mb-1">capturedEnv</span>
      <svg viewBox="0 0 96 22" class="w-[96px] h-[22px]">
        <circle cx="84" cy="11" r="2.2" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35" />
        <path
          pathLength="100"
          d="M 81.5 11 H 4 M 9 7.5 L 3.5 11 L 9 14.5"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          stroke-linecap="square"
          class="transition-all duration-350 ease-out"
          :style="{ strokeDashoffset: step >= 1 ? 0 : 100 }"
        />
        <line
          x1="91" y1="1" x2="91" y2="21"
          stroke="var(--err)"
          stroke-width="2.5"
          class="transition-opacity duration-250"
          :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
        />
      </svg>
      <span
        class="font-mono text-[11px] mt-1 transition-colors duration-200"
        :class="step >= 2 ? 'text-[var(--err)] font-medium' : 'text-[var(--text-muted)]'"
      >
        {{ step >= 2 ? 'stops setq' : 'reads OK' }}
      </span>
    </div>

    <div
      class="flex-1 bg-[var(--bg-surface)] border rounded-[2px] px-4 py-2.5 flex flex-col justify-between transition-all duration-300"
      :class="[
        step >= 1 ? 'opacity-100 translate-x-0' : 'opacity-20 translate-x-1',
        step >= 2 ? 'border-[var(--err)] border-l-2' : step === 1 ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]',
      ]"
    >
      <div>
        <div class="font-mono text-[10.5px] text-[var(--accent)]">test() frame <span class="text-[var(--text-muted)]">(boundary=true)</span></div>
        <div
          class="font-mono text-[12px] mt-1 transition-colors duration-200"
          :class="step >= 2 ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'"
        >
          (setq a 2) &rarr; shadow a = 2
        </div>
      </div>
      <div class="pt-2 mt-2 border-t border-[var(--border-hairline)] flex items-center justify-between">
        <span class="spec-tag" :class="step >= 2 ? 'accent' : ''">local only</span>
        <span class="font-mono text-[11px]" :class="step >= 2 ? 'text-[var(--ok)]' : 'text-[var(--text-muted)]'">no leak</span>
      </div>
    </div>
  </div>
</template>