<script setup lang="ts">
const SPECIAL = new Set(['quote', 'setq', 'func', 'lambda', 'prog', 'cond', 'while', 'return', 'break'])
const BUILTIN = new Set([
  'plus', 'minus', 'times', 'divide', 'equal', 'nonequal', 'less', 'lesseq',
  'greater', 'greatereq', 'and', 'or', 'xor', 'not', 'head', 'tail', 'cons',
  'isint', 'isreal', 'isbool', 'isnull', 'isatom', 'islist', 'eval',
])

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderF(src: string, spots: readonly string[] = []): string {
  return src
    .split('\n')
    .map((line) => {
      const cIdx = line.indexOf('//')
      const code = cIdx === -1 ? line : line.slice(0, cIdx)
      const comment = cIdx === -1 ? '' : line.slice(cIdx)

      let html = code.replace(
        /('|[()]|[+-]?\d+(?:\.\d+)?|[A-Za-z][A-Za-z0-9]*)/g,
        (tok) => {
          if (tok === '(' || tok === ')') return `<span class="text-[var(--paren-0)]">${tok}</span>`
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
        const spotHtml = `<span class="px-1 rounded-[3px] text-[var(--err)]" style="background: color-mix(in srgb, var(--err) 16%, transparent)">${esc(spot)}</span>`
        if (spot === '0') {
          html = html.replace(/(<span class="text-\[var\(--f-lit\)\]">)0(<\/span>)$/, spotHtml)
        } else if (spot === '42') {
          html = html.replace(/(<span class="text-\[var\(--f-lit\)\]">)42(<\/span>)/, spotHtml)
        } else if (spot === 'return') {
          html = html.replace(/(<span class="text-\[var\(--accent\)\]">)return(<\/span>)/, spotHtml)
        } else if (spot === '(break)') {
          html = html.replace(
            /<span class="text-\[var\(--paren-0\)\]">\(<\/span><span class="text-\[var\(--accent\)\]">break<\/span><span class="text-\[var\(--paren-0\)\]">\)<\/span>/,
            spotHtml,
          )
        } else if (spot === "'()") {
          html = html.replace(
            /<span class="text-\[var\(--accent\)\]">'<\/span><span class="text-\[var\(--paren-0\)\]">\(<\/span><span class="text-\[var\(--paren-0\)\]">\)<\/span>/,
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

const rows = [
  {
    code: '(func isEven (n) ... (isOdd (minus n 1)))\n(func isOdd  (n) ... (isEven (minus n 1)))',
    title: 'Hoisting · SymbolTable',
    detail: '<code>registerFunctionsInBlock</code> hoists <code>func</code> per block',
    kind: 'accent',
    spots: [] as const,
  },
  {
    code: '(while true (lambda (x) (break)))',
    title: 'loopDepth resets per fn',
    detail: '<code>break</code> cannot cross <code>func</code> / <code>lambda</code> boundary',
    kind: 'err',
    spots: ['(break)'] as const,
  },
  {
    code: '(return 42)            // top-level',
    title: 'contextDepth == 0',
    detail: '<code>return</code> allowed inside <code>prog</code> / <code>func</code> / <code>lambda</code>',
    kind: 'err',
    spots: ['return'] as const,
  },
  {
    code: '(divide 10 0)',
    title: 'Literal zero guard',
    detail: 'Static div-by-zero caught in <code>checkBuiltinCall</code>',
    kind: 'err',
    spots: ['0'] as const,
  },
  {
    code: "(cond 42 1 0)\n(head '())",
    title: 'staticValueKind & arity',
    detail: "Rejects non-bool <code>cond</code> and empty list <code>'()</code>",
    kind: 'err',
    spots: ['42', "'()"] as const,
  },
] as const
</script>

<template>
  <div class="flex flex-col">
    <div
      v-for="(row, idx) in rows"
      :key="idx"
      class="grid grid-cols-[405px_52px_1fr] items-stretch"
    >
      <div
        class="bg-[var(--bg-surface)] border-x border-[var(--border-hairline)] px-4 py-3 flex items-center"
        :class="[
          idx === 0 ? 'border-t rounded-t-[6px]' : 'border-t border-t-[var(--border-hairline)]',
          idx === rows.length - 1 ? 'border-b rounded-b-[6px]' : '',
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
            :stroke="row.kind === 'accent' ? 'var(--accent)' : 'var(--err)'"
            stroke-width="1.4"
          />
          <line
            x1="6.5"
            y1="6"
            x2="51"
            y2="6"
            :stroke="row.kind === 'accent' ? 'var(--accent)' : 'var(--err)'"
            stroke-opacity="0.55"
            stroke-width="1.2"
          />
          <line
            x1="51"
            y1="3"
            x2="51"
            y2="9"
            :stroke="row.kind === 'accent' ? 'var(--accent)' : 'var(--err)'"
            stroke-opacity="0.7"
            stroke-width="1.2"
          />
        </svg>
      </div>

      <div class="pl-2 py-2.5 flex flex-col justify-center">
        <div
          class="font-mono text-[12px] font-medium"
          :class="row.kind === 'accent' ? 'text-[var(--accent)]' : 'text-[var(--err)]'"
        >
          {{ row.title }}
        </div>
        <div class="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-snug">
          <div class="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-snug" v-html="row.detail" />
        </div>
      </div>
    </div>
  </div>
</template>