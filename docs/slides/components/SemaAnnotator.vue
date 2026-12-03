<script setup lang="ts">
import { useSlideSteps } from '../composables/useSlideSteps'

const SPECIAL = new Set(['quote', 'setq', 'func', 'lambda', 'prog', 'cond', 'while', 'return', 'break'])
const BUILTIN = new Set([
  'plus', 'minus', 'times', 'divide', 'equal', 'nonequal', 'less', 'lesseq',
  'greater', 'greatereq', 'and', 'or', 'xor', 'not', 'head', 'tail', 'cons',
  'isint', 'isreal', 'isbool', 'isnull', 'isatom', 'islist', 'eval',
])

const rows = [
  {
    code: '(func isEven (n) ... (isOdd (minus n 1)))\n(func isOdd  (n) ... (isEven (minus n 1)))',
    title: 'Hoisting · SymbolTable',
    detail: '<code>registerFunctionsInBlock</code> hoists <code>func</code> per block',
    badge: 'ALLOWED',
    kind: 'ok',
    spots: [] as const,
  },
  {
    code: '(while true (lambda (x) (break)))',
    title: 'loopDepth resets per fn',
    detail: '<code>break</code> cannot cross <code>func</code> / <code>lambda</code> boundary',
    badge: 'REJECTED',
    kind: 'err',
    spots: ['(break)'] as const,
  },
  {
    code: '(return 42)            // top-level',
    title: 'contextDepth == 0',
    detail: '<code>return</code> allowed inside <code>prog</code> / <code>func</code> / <code>lambda</code>',
    badge: 'REJECTED',
    kind: 'err',
    spots: ['return'] as const,
  },
  {
    code: '(divide 10 0)',
    title: 'Literal zero guard',
    detail: 'Static div-by-zero caught in <code>checkBuiltinCall</code>',
    badge: 'REJECTED',
    kind: 'err',
    spots: ['0'] as const,
  },
  {
    code: "(cond 42 1 0)\n(head '())",
    title: 'staticValueKind & arity',
    detail: "Rejects non-bool <code>cond</code> and empty list <code>'()</code>",
    badge: 'REJECTED',
    kind: 'err',
    spots: ['42', "'()"] as const,
  },
] as const

const { step, setStep, isPrintMode } = useSlideSteps(() => rows.length - 1, {
  printStep: () => rows.length,
})

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderF(src: string, spots: readonly string[] = []): string {
  let depth = 0
  return src
    .split('\n')
    .map((line) => {
      const cIdx = line.indexOf('//')
      const code = cIdx === -1 ? line : line.slice(0, cIdx)
      const comment = cIdx === -1 ? '' : line.slice(cIdx)

      let html = code.replace(
        /('|[()]|[+-]?\d+(?:\.\d+)?|[A-Za-z][A-Za-z0-9]*)/g,
        (tok) => {
          if (tok === '(') {
            const cls = `var(--paren-${depth % 4})`
            depth++
            return `<span style="color: ${cls}">(</span>`
          }
          if (tok === ')') {
            depth = Math.max(0, depth - 1)
            const cls = `var(--paren-${depth % 4})`
            return `<span style="color: ${cls}">)</span>`
          }
          if (tok === "'") return `<span class="text-[var(--accent)]">'</span>`
          if (/^[+-]?\d/.test(tok) || tok === 'true' || tok === 'false' || tok === 'null') {
            return `<span class="text-[var(--f-lit)]">${tok}</span>`
          }
          if (SPECIAL.has(tok)) return `<span class="text-[var(--accent)]">${tok}</span>`
          if (BUILTIN.has(tok)) return `<span class="text-[var(--f-builtin)]">${tok}</span>`
          return esc(tok)
        },
      )

      for (const spot of spots) {
        if (!code.includes(spot)) continue
        const spotHtml = `<span class="rounded-[1px] px-0.5 text-[var(--err)]" style="background: color-mix(in srgb, var(--err) 18%, transparent)">${esc(spot)}</span>`
        if (spot === '0') {
          html = html.replace(
            /<span class="text-\[var\(--f-lit\)\]">0<\/span>(?=<span style="color: var\(--paren-\d\)">\)<\/span>)/,
            spotHtml,
          )
        } else if (spot === '42') {
          html = html.replace(/<span class="text-\[var\(--f-lit\)\]">42<\/span>/, spotHtml)
        } else if (spot === 'return') {
          html = html.replace(/<span class="text-\[var\(--accent\)\]">return<\/span>/, spotHtml)
        } else if (spot === '(break)') {
          html = html.replace(
            /<span style="color: var\(--paren-\d\)">\(<\/span><span class="text-\[var\(--accent\)\]">break<\/span><span style="color: var\(--paren-\d\)">\)<\/span>/,
            spotHtml,
          )
        } else if (spot === "'()") {
          html = html.replace(
            /<span class="text-\[var\(--accent\)\]">'<\/span><span style="color: var\(--paren-\d\)">\(<\/span><span style="color: var\(--paren-\d\)">\)<\/span>/,
            spotHtml,
          )
        }
      }

      return comment
        ? `${html}<span class="text-[var(--text-muted)]">${esc(comment)}</span>`
        : html
    })
    .join('\n')
}
</script>

<template>
  <div class="flex flex-col select-none">
    <div
      v-for="(row, idx) in rows"
      :key="idx"
      class="grid grid-cols-[405px_52px_1fr] items-stretch cursor-pointer transition-opacity duration-200"
      :class="isPrintMode || step === idx ? 'opacity-100' : step > idx ? 'opacity-70' : 'opacity-25'"
      @click="setStep(idx)"
    >
      <div
        class="bg-[var(--bg-surface)] border-x border-[var(--border-hairline)] border-l-2 px-4 py-3 flex items-center transition-colors duration-200"
        :class="[
          row.kind === 'ok' ? 'border-l-[var(--ok)]' : 'border-l-[var(--err)]',
          idx === 0 ? 'border-t rounded-t-[2px]' : 'border-t border-t-[var(--border-hairline)]',
          idx === rows.length - 1 ? 'border-b rounded-b-[2px]' : '',
          !isPrintMode && step === idx
            ? (row.kind === 'ok' ? 'bg-[color-mix(in_srgb,var(--ok)_5%,var(--bg-surface))]' : 'bg-[color-mix(in_srgb,var(--err)_5%,var(--bg-surface))]')
            : '',
        ]"
      >
        <pre class="pd-line-pre" v-html="renderF(row.code, row.spots)" />
      </div>

      <div class="relative flex items-center">
        <svg viewBox="0 0 56 12" class="absolute -left-[4px] w-[56px] h-[12px] pointer-events-none">
          <circle
            cx="4"
            cy="6"
            r="2.5"
            fill="var(--bg-canvas)"
            :stroke="row.kind === 'ok' ? 'var(--ok)' : 'var(--err)'"
            stroke-width="1.5"
          />
          <line
            x1="6.5"
            y1="6"
            x2="51"
            y2="6"
            :stroke="row.kind === 'ok' ? 'var(--ok)' : 'var(--err)'"
            :stroke-opacity="isPrintMode || step === idx ? 0.9 : 0.45"
            stroke-width="1.5"
          />
          <line
            x1="51"
            y1="3"
            x2="51"
            y2="9"
            :stroke="row.kind === 'ok' ? 'var(--ok)' : 'var(--err)'"
            :stroke-opacity="isPrintMode || step === idx ? 0.95 : 0.55"
            stroke-width="1.5"
          />
        </svg>
      </div>

      <div class="pl-2 py-2.5 flex flex-col justify-center">
        <div class="flex items-center justify-between gap-2">
          <span
            class="font-mono text-[12px] font-medium"
            :class="row.kind === 'ok' ? 'text-[var(--ok)]' : 'text-[var(--err)]'"
          >
            {{ row.title }}
          </span>
          <span
            class="font-mono text-[10.5px] tracking-[0.06em]"
            :class="row.kind === 'ok' ? 'text-[var(--ok)]' : 'text-[var(--err)]'"
          >
            [{{ row.badge }}]
          </span>
        </div>
        <div class="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-snug" v-html="row.detail" />
      </div>
    </div>
  </div>
</template>