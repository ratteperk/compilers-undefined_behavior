<script setup lang="ts">
import { computed } from 'vue'
import { useSlideSteps } from '../composables/useSlideSteps'

const { step, next, isPrintMode } = useSlideSteps(3, { printStep: 4 })
const isSettled = computed(() => step.value >= 4 || isPrintMode.value)
</script>

<template>
  <div class="spec-grid py-7 px-3 select-none cursor-pointer" @click="next">
    <div class="relative w-[444px] h-[204px] mx-auto font-mono text-[11.5px]">
      <svg viewBox="0 0 444 204" class="absolute inset-0 w-full h-full pointer-events-none">
        <path
          pathLength="100"
          d="M 175 32 V 46 H 74 V 60"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-350 ease-out"
          :style="{ strokeDashoffset: step >= 1 ? 0 : 100 }"
        />

        <path
          pathLength="100"
          d="M 175 32 V 46 H 278 V 60"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-350 ease-out"
          :style="{ strokeDashoffset: step >= 2 ? 0 : 100 }"
        />

        <path
          pathLength="100"
          d="M 278 86 V 100 H 192 V 114"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-350 ease-out delay-100"
          :style="{ strokeDashoffset: step >= 2 ? 0 : 100 }"
        />
        <path
          pathLength="100"
          d="M 278 86 V 100 H 346 V 114"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-350 ease-out delay-100"
          :style="{ strokeDashoffset: step >= 2 ? 0 : 100 }"
        />

        <path
          pathLength="100"
          d="M 346 140 V 154 H 296 V 168"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-300 ease-out"
          :style="{ strokeDashoffset: step >= 3 ? 0 : 100 }"
        />
        <path
          pathLength="100"
          d="M 346 140 V 154 H 392 V 168"
          fill="none"
          stroke="var(--border-strong)"
          stroke-width="1.5"
          stroke-dasharray="100"
          class="transition-all duration-300 ease-out"
          :style="{ strokeDashoffset: step >= 3 ? 0 : 100 }"
        />

        <circle
          cx="175" cy="32" r="2.5" fill="var(--bg-canvas)"
          :stroke="step === 0 ? 'var(--accent)' : 'var(--border-strong)'"
          stroke-width="1.4"
        />

        <circle
          cx="74" cy="60" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-150"
          :class="step >= 1 ? 'opacity-100' : 'opacity-0'"
        />

        <circle
          cx="278" cy="60" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-150"
          :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
        />
        <circle
          cx="278" cy="86" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-150"
          :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
        />
        <circle
          cx="192" cy="114" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-250"
          :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
        />
        <circle
          cx="346" cy="114" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-250"
          :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
        />

        <circle
          cx="346" cy="140" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200"
          :class="step >= 3 ? 'opacity-100' : 'opacity-0'"
        />
        <circle
          cx="296" cy="168" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-150"
          :class="step >= 3 ? 'opacity-100' : 'opacity-0'"
        />
        <circle
          cx="392" cy="168" r="2.3" fill="var(--bg-canvas)" stroke="var(--border-strong)" stroke-width="1.35"
          class="transition-opacity duration-200 delay-150"
          :class="step >= 3 ? 'opacity-100' : 'opacity-0'"
        />
      </svg>

      <!-- ROOT -->
      <div
        class="absolute left-[175px] -translate-x-1/2 top-[6px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border text-[var(--text-primary)] whitespace-nowrap transition-all duration-300"
        :class="step === 0 ? 'border-[var(--accent)] shadow-[0_0_12px_color-mix(in_srgb,var(--accent)_25%,transparent)]' : 'border-[var(--border-strong)]'"
      >
        <span>List (2)</span>
      </div>

      <!-- STEP 1 -->
      <div
        class="pointer-events-none absolute left-[124px] -translate-x-1/2 top-[40px] px-1 bg-[var(--bg-surface)] text-[10.5px] leading-none transition-all duration-300"
        :class="step >= 1 ? 'opacity-100' : 'opacity-0'"
      >
        <span :class="step === 1 ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'">items[0]</span>
      </div>
      <div
        class="absolute left-[74px] -translate-x-1/2 top-[60px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border text-[var(--accent)] whitespace-nowrap transition-all duration-300 ease-out"
        :class="[
          step >= 1 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 1 ? 'border-[var(--accent)] shadow-[0_0_10px_color-mix(in_srgb,var(--accent)_30%,transparent)]' : 'border-[var(--border-strong)]',
        ]"
      >
        <span>Atom "quote"</span>
      </div>

      <!-- STEP 2 -->
      <div
        class="pointer-events-none absolute left-[227px] -translate-x-1/2 top-[40px] px-1 bg-[var(--bg-surface)] text-[10.5px] leading-none transition-all duration-300"
        :class="step >= 2 ? 'opacity-100' : 'opacity-0'"
      >
        <span class="text-[var(--text-muted)]">items[1]</span>
      </div>
      <div
        class="absolute left-[278px] -translate-x-1/2 top-[60px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border text-[var(--text-primary)] whitespace-nowrap transition-all duration-300 ease-out"
        :class="[
          step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 2 ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]',
        ]"
      >
        <span>List (2)</span>
      </div>

      <div
        class="absolute left-[192px] -translate-x-1/2 top-[114px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border whitespace-nowrap transition-all duration-300 ease-out delay-100"
        :class="[
          step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 2 ? 'border-[var(--accent)] text-[var(--text-primary)] shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_25%,transparent)]' : 'border-[var(--border-hairline)] text-[var(--f-lit)]',
        ]"
      >
        <span>Int 1</span>
      </div>
      <div
        class="absolute left-[346px] -translate-x-1/2 top-[114px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border text-[var(--text-primary)] whitespace-nowrap transition-all duration-300 ease-out delay-100"
        :class="[
          step >= 2 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 2 ? 'border-[var(--accent)]' : 'border-[var(--border-hairline)]',
        ]"
      >
        <span>List (2)</span>
      </div>

      <!-- STEP 3 -->
      <div
        class="absolute left-[296px] -translate-x-1/2 top-[168px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border whitespace-nowrap transition-all duration-300 ease-out"
        :class="[
          step >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 3 && !isSettled ? 'border-[var(--ok)] text-[var(--text-primary)] shadow-[0_0_10px_color-mix(in_srgb,var(--ok)_30%,transparent)]' : 'border-[var(--border-hairline)] text-[var(--f-lit)]',
        ]"
      >
        <span>Int 2</span>
      </div>
      <div
        class="absolute left-[392px] -translate-x-1/2 top-[168px] h-[26px] flex items-center px-3 rounded-[2px] bg-[var(--bg-elevated)] border whitespace-nowrap transition-all duration-300 ease-out delay-75"
        :class="[
          step >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 pointer-events-none',
          step === 3 && !isSettled ? 'border-[var(--ok)] text-[var(--text-primary)] shadow-[0_0_10px_color-mix(in_srgb,var(--ok)_30%,transparent)]' : 'border-[var(--border-hairline)] text-[var(--f-lit)]',
        ]"
      >
        <span>Int 3</span>
      </div>
    </div>
  </div>
</template>