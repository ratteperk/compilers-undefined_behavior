<script setup lang="ts">
import { computed, ref, unref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const stages = [
  { id: '01', name: 'LEXER', title: 'Hand-written', sub: 'UTF-8 · ASCII', edge: 'Token[]' },
  { id: '02', name: 'PARSER', title: 'Bison LALR(1)', sub: 'ASTContext', edge: 'Node*' },
  { id: '03', name: 'SEMA', title: 'Analyzer', sub: 'Scopes · checks', edge: 'AST=IR' },
  { id: '04', name: 'OPT', title: 'Fixed-Point', sub: '<=10 passes', edge: 'folded' },
  { id: '05', name: 'RUNTIME', title: 'Tree-Walker', sub: 'Value · Env', edge: '' },
]

const { $page } = useSlideContext()
const { currentPage, isPrintMode } = useNav()
const isEntered = computed(() => isPrintMode.value || currentPage.value === unref($page))

const runKey = ref(0)
watch(
  isEntered,
  (entered) => {
    if (entered && !isPrintMode.value) runKey.value++
  },
  { immediate: true },
)

const selected = ref<number | null>(null)
const toggle = (idx: number) => {
  selected.value = selected.value === idx ? null : idx
}
</script>

<template>
  <div class="flex flex-col gap-4 select-none">
    <div
      :key="runKey"
      class="w-[900px] grid grid-cols-[140px_50px_140px_50px_140px_50px_140px_50px_140px] items-stretch"
    >
      <template v-for="(s, idx) in stages" :key="s.id">
        <div
          class="spec-ticks bg-[var(--bg-surface)] border px-3 py-2.5 rounded-[2px] flex flex-col justify-between cursor-pointer transition-opacity duration-200"
          :class="[
            selected === idx
              ? 'border-[var(--accent)]'
              : selected === null && isEntered && !isPrintMode
                ? 'border-[var(--border-hairline)] node-trace'
                : 'border-[var(--border-hairline)]',
            selected !== null && selected !== idx ? 'opacity-55' : 'opacity-100',
          ]"
          :style="selected === null && isEntered && !isPrintMode ? { animationDelay: `${idx * 170}ms` } : undefined"
          @click="toggle(idx)"
        >
          <div class="font-mono text-[10.5px] tracking-[0.06em] text-[var(--text-muted)]">
            <span class="text-[var(--accent)]">{{ s.id }}</span> &middot; {{ s.name }}
          </div>
          <div class="mt-2">
            <div class="text-[14px] font-medium text-[var(--text-primary)] leading-tight">
              {{ s.title }}
            </div>
            <div class="font-mono text-[11px] text-[var(--text-secondary)] mt-1">
              {{ s.sub }}
            </div>
          </div>
        </div>

        <div v-if="idx < stages.length - 1" class="flex flex-col items-center justify-center">
          <span
            class="font-mono text-[10.5px] mb-1 leading-none whitespace-nowrap transition-opacity duration-200"
            :class="selected === null || selected === idx ? 'text-[var(--accent)] opacity-100' : 'text-[var(--text-muted)] opacity-55'"
          >
            {{ s.edge }}
          </span>
          <svg viewBox="0 0 50 12" class="w-[50px] h-[12px]">
            <circle
              cx="3" cy="6" r="2.2"
              fill="var(--bg-canvas)"
              stroke="var(--accent)"
              stroke-width="1.35"
              :class="selected === null && isEntered && !isPrintMode ? 'port-in' : ''"
              :style="selected === null && isEntered && !isPrintMode ? { animationDelay: `${idx * 170 + 20}ms` } : undefined"
            />
            <line
              pathLength="100"
              x1="5.5" y1="6" x2="43.5" y2="6"
              :stroke="selected === idx ? 'var(--accent)' : 'var(--border-strong)'"
              stroke-width="1.5"
              stroke-dasharray="100"
              :class="selected === null && isEntered && !isPrintMode ? 'bus-draw' : ''"
              :style="selected === null && isEntered && !isPrintMode ? { animationDelay: `${idx * 170 + 60}ms` } : undefined"
            />
            <path
              d="M 40 2.5 L 44.5 6 L 40 9.5"
              fill="none"
              :stroke="selected === idx ? 'var(--accent)' : 'var(--border-strong)'"
              stroke-width="1.5"
              stroke-linecap="square"
              :class="selected === null && isEntered && !isPrintMode ? 'tip-in' : ''"
              :style="selected === null && isEntered && !isPrintMode ? { animationDelay: `${idx * 170 + 200}ms` } : undefined"
            />
          </svg>
        </div>
      </template>
    </div>

    <div class="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11.5px] text-[var(--text-muted)]">
      <span>IN: <span class="text-[var(--text-primary)]">std::string source</span></span>
      <span>AST is the IR &middot; default prints AST &middot; --run executes</span>
      <span class="text-[var(--ok)]">OUT: ExecResult / stdout</span>
    </div>
  </div>
</template>

<style scoped>
@keyframes node-trace {
  0%, 100% {
    border-color: var(--border-hairline);
  }
  35%, 60% {
    border-color: var(--accent);
  }
}

@keyframes port-in {
  from {
    opacity: 0;
    transform: scale(0.6);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes bus-draw {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes tip-in {
  from {
    opacity: 0;
    transform: translateX(-3px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.node-trace {
  animation: node-trace 380ms ease-out both;
}

.port-in {
  transform-box: fill-box;
  transform-origin: center;
  animation: port-in 140ms ease-out both;
}

.bus-draw {
  animation: bus-draw 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.tip-in {
  animation: tip-in 140ms ease-out both;
}
</style>