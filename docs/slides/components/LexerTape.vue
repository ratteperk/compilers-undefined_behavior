<script setup lang="ts">
import { computed } from 'vue'
import { useSlideSteps } from '../composables/useSlideSteps'

interface TapeToken {
  id: string
  start: number
  end: number
  label: string
  row: 1 | 2
  isComment?: boolean
}

const CELL_W = 42
const source = "'(+42 -3.14) // hi"
const chars = Array.from(source, (c) => (c === ' ' ? '·' : c))

const tokens: TapeToken[] = [
  { id: 'quote', start: 0, end: 0, label: 'QUOTE', row: 1 },
  { id: 'lparen', start: 1, end: 1, label: 'LEFT_PAREN', row: 2 },
  { id: 'int', start: 2, end: 4, label: 'INTEGER(42)', row: 1 },
  { id: 'real', start: 6, end: 10, label: 'REAL(-3.14)', row: 1 },
  { id: 'rparen', start: 11, end: 11, label: 'RIGHT_PAREN', row: 2 },
  { id: 'comment', start: 13, end: 17, label: '// comment skipped', row: 1, isComment: true },
]

const codeTokenCount = computed(() => tokens.filter((t) => !t.isComment).length)
const { step, next } = useSlideSteps(() => tokens.length)

const tapeWidth = chars.length * CELL_W

const bracketGeom = computed(() =>
  tokens.map((t, idx) => {
    const stepNo = idx + 1
    const center = ((t.start + t.end + 1) * CELL_W) / 2
    const isSingle = t.start === t.end
    const leftX = t.start * CELL_W + 9
    const rightX = (t.end + 1) * CELL_W - 9
    const yEnd = t.row === 1 ? 12 : 33
    const path = isSingle
      ? `M ${center} 2 V ${yEnd}`
      : `M ${leftX} 2 V 7 H ${rightX} V 2 M ${center} 7 V ${yEnd}`

    return { ...t, stepNo, center, isSingle, path }
  }),
)

const activeToken = computed(() => (step.value >= 1 ? tokens[step.value - 1] : null))

const headRect = computed(() => {
  const t = activeToken.value
  if (!t) return { left: 3, width: CELL_W - 6, dim: true }
  return {
    left: t.start * CELL_W + 3,
    width: (t.end - t.start + 1) * CELL_W - 6,
    dim: Boolean(t.isComment),
  }
})

const streamChunks = computed(() => {
  const chunks: { text: string; stepNo: number | null; isComment: boolean }[] = []
  let cursor = 0
  tokens.forEach((t, idx) => {
    if (t.start > cursor) {
      chunks.push({ text: source.slice(cursor, t.start), stepNo: null, isComment: false })
    }
    chunks.push({
      text: source.slice(t.start, t.end + 1),
      stepNo: idx + 1,
      isComment: Boolean(t.isComment),
    })
    cursor = t.end + 1
  })
  if (cursor < source.length) {
    chunks.push({ text: source.slice(cursor), stepNo: null, isComment: false })
  }
  return chunks
})

const isCellActive = (i: number) => {
  const t = activeToken.value
  return Boolean(t && i >= t.start && i <= t.end)
}

const isCellScanned = (i: number) => {
  if (step.value === 0) return false
  const limit = Math.min(step.value, tokens.length)
  return tokens.slice(0, limit).some((t) => !t.isComment && i >= t.start && i <= t.end)
}

const isCommentCell = (i: number) => {
  const commentTok = tokens.find((t) => t.isComment)
  return Boolean(commentTok && i >= commentTok.start && i <= commentTok.end)
}

const isWhitespaceCell = (i: number) => chars[i] === '·'

const statusLabel = computed(() => {
  if (step.value === 0) return `${chars.length} UTF-8 cols · ready`
  if (step.value <= codeTokenCount.value) return `Token ${step.value} / ${codeTokenCount.value}`
  return `${codeTokenCount.value} tokens · comment skipped`
})
</script>

<template>
  <div
    class="spec-ticks bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-[2px] px-4 py-2 select-none cursor-pointer"
    @click="next"
  >
    <div class="mx-auto" :style="{ width: `${tapeWidth}px` }">
      <div class="flex items-center justify-between font-mono text-[11px] leading-none border-b border-[var(--border-hairline)] pb-1.5 mb-2">
        <div class="flex items-center gap-3">
          <span class="text-[var(--text-muted)] text-[10.5px] uppercase tracking-wider">Source stream:</span>
          <code class="text-[var(--text-primary)] tracking-wide">
            <span
              v-for="(c, idx) in streamChunks"
              :key="idx"
              :class="[
                c.stepNo === step && !c.isComment ? 'text-[var(--accent)] font-semibold' : '',
                c.isComment && c.stepNo !== null && step >= c.stepNo ? 'text-[var(--text-muted)] line-through opacity-60' : '',
              ]"
            >{{ c.text }}</span>
          </code>
        </div>
        <span class="font-mono text-[10.5px]" :class="step === tokens.length ? 'text-[var(--ok)]' : 'text-[var(--text-muted)]'">
          {{ statusLabel }}
        </span>
      </div>

      <!-- Read-head cursor -->
      <div class="relative h-[4px] mb-1">
        <div
          class="absolute top-0 h-[2px] rounded-[1px] transition-all duration-300 ease-out pointer-events-none"
          :class="headRect.dim ? 'bg-[var(--text-muted)] opacity-55' : 'bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]'"
          :style="{ left: `${headRect.left}px`, width: `${headRect.width}px` }"
        />
      </div>

      <!-- Tape Cells -->
      <div class="flex">
        <div
          v-for="(ch, i) in chars"
          :key="i"
          class="shrink-0 flex flex-col items-center gap-1"
          :style="{ width: `${CELL_W}px` }"
        >
          <span
            class="font-mono text-[10.5px] leading-none tabular-nums transition-colors duration-200"
            :class="isCellActive(i) ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text-muted)]'"
          >
            {{ String(i + 1).padStart(2, '0') }}
          </span>

          <div
            class="w-[36px] h-[26px] flex items-center justify-center rounded-[2px] border font-mono text-[13px] transition-all duration-200"
            :class="[
              isCommentCell(i) ? 'bg-transparent border-dashed border-[var(--border-strong)]' : 'bg-[var(--bg-elevated)]',
              isCellActive(i) && !isCommentCell(i)
                ? 'border-[var(--accent)]! text-[var(--accent)]! shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_25%,transparent)]'
                : isCommentCell(i)
                  ? 'text-[var(--text-muted)]'
                  : isCellScanned(i)
                    ? 'border-[var(--border-strong)] text-[var(--text-primary)]'
                    : step === 0
                      ? 'border-[var(--border-hairline)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] text-[var(--text-muted)]',
              isWhitespaceCell(i) ? 'text-[var(--text-muted)]!' : '',
            ]"
          >
            <span
              class="transition-opacity duration-200"
              :class="step > 0 && !isCellScanned(i) && !isCellActive(i) && !isCommentCell(i) ? 'opacity-45' : 'opacity-100'"
            >
              {{ ch }}
            </span>
          </div>
        </div>
      </div>

      <!-- SVG Brackets & Labels -->
      <div class="relative h-[56px] pt-[14px]" :style="{ width: `${tapeWidth}px` }">
        <svg :viewBox="`0 0 ${tapeWidth} 56`" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
          <template v-for="b in bracketGeom" :key="b.id">
            <path
              pathLength="100"
              :d="b.path"
              :stroke="b.isComment ? 'var(--border-strong)' : step === b.stepNo ? 'var(--accent)' : 'var(--border-strong)'"
              :stroke-width="b.isComment ? 1.3 : 1.5"
              stroke-dasharray="100"
              fill="none"
              class="transition-all duration-300 ease-out"
              :style="{ strokeDashoffset: step >= b.stepNo ? 0 : 100 }"
            />
            <circle
              v-if="b.isSingle"
              :cx="b.center"
              cy="2"
              r="2.2"
              fill="var(--bg-surface)"
              :stroke="step === b.stepNo ? 'var(--accent)' : 'var(--border-strong)'"
              stroke-width="1.35"
              class="transition-opacity duration-200"
              :class="step >= b.stepNo ? 'opacity-100' : 'opacity-0'"
            />
          </template>
        </svg>

        <!-- Labels Row 1 -->
        <div class="relative h-[16px] font-mono text-[11px] leading-none">
          <div
            v-for="b in bracketGeom.filter((x) => x.row === 1)"
            :key="b.id"
            class="absolute -translate-x-1/2 whitespace-nowrap transition-opacity duration-200"
            :style="{ left: `${b.center}px` }"
            :class="step >= b.stepNo ? 'opacity-100' : 'opacity-0'"
          >
            <span
              :class="b.isComment
                ? 'text-[var(--text-muted)]'
                : step === b.stepNo
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[var(--text-primary)]'"
            >
              {{ b.label }}
            </span>
          </div>
        </div>

        <!-- Labels Row 2 -->
        <div class="relative h-[16px] mt-[5px] font-mono text-[11px] leading-none">
          <div
            v-for="b in bracketGeom.filter((x) => x.row === 2)"
            :key="b.id"
            class="absolute -translate-x-1/2 whitespace-nowrap transition-opacity duration-200"
            :style="{ left: `${b.center}px` }"
            :class="step >= b.stepNo ? 'opacity-100' : 'opacity-0'"
          >
            <span :class="step === b.stepNo ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text-secondary)]'">
              {{ b.label }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>